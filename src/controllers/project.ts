import Project from '../models/project-model';
import mongoose from 'mongoose';
import User from '../models/user-model';

export const getProjectDetails = async (req: any, res: any) => {
    try {
        const userId = req.user.id;
        const { status, searchTerm, projectId } = req.query;
        let { page } = req.query;
        const limit = 6;
        page = parseInt(page) || 1;
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        const projectDetails: any = await Project.find({ projectUserId: userId });
        console.log('project-details---', projectDetails);
        if (projectDetails.length === 0) {
            return res.status(404).json({ message: 'No projects found for the user' });
        }
        else {
            // Build lookup pipeline for tasks with optional status and searchTerm filters
            const lookupPipeline: any[] = [
                {
                    $match: {
                        $expr: { $eq: ['$taskProjectId', '$$projectId'] }
                    }
                }
            ];
            if (status && status !== '') {
                lookupPipeline.push({
                    $match: { $expr: { $eq: ['$taskStatus', status] } }
                });
            }
            if (searchTerm && searchTerm !== '') {
                lookupPipeline.push({
                    $match: {
                        $expr: {
                            $regexMatch: {
                                input: '$taskTitle',
                                regex: searchTerm,
                                options: 'i'
                            }
                        }
                    }
                });
            }
            const matchStage: any = { projectUserId: new mongoose.Types.ObjectId(userId) };
            if (projectId && projectId !== '') {
                matchStage._id = new mongoose.Types.ObjectId(projectId);
            }

            const taskLimit = 6;
            const taskPage = parseInt(req.query.page) || 1;
            const ProjectsWithTask = await Project.aggregate([
                { $match: matchStage },
                // Paginated tasks for each project
                {
                    $lookup: {
                        from: 'tasks',
                        let: { projectId: '$_id' },
                        pipeline: [
                            ...lookupPipeline,
                            { $sort: { _id: -1 } },
                            { $skip: (taskPage - 1) * taskLimit },
                            { $limit: taskLimit }
                        ],
                        as: 'tasks'
                    }
                },
                // All tasks for each project (for counting)
                {
                    $lookup: {
                        from: 'tasks',
                        let: { projectId: '$_id' },
                        pipeline: [
                            {
                                $match: {
                                    $expr: { $eq: ['$taskProjectId', '$$projectId'] }
                                }
                            }
                        ],
                        as: 'allTasksForCount'
                    }
                },
                {
                    $addFields: {
                        tasksCount: { $size: '$allTasksForCount' }
                    }
                },
                {
                    $project: {
                        allTasksForCount: 0
                    }
                }
            ]);
            console.log('ProjectsWithTask---', ProjectsWithTask);
            return res.status(200).json({ message: 'Project details retrieved successfully', projects: ProjectsWithTask });
        }
    }
    catch (error: any) {
        return res.status(500).json({ message: `${error}` });
    }

}


export const createProject = async (req: any, res: any) => {
    const userId = req.user.id;
    try {
        const existUser = await User.findById(userId);
        if (!existUser) {
            return res.status(404).json({ message: 'User not found' });
        }
        else {
            const { projectName } = req.body;
            const newProject = new Project({ projectName: projectName, projectUserId: userId });
            await newProject.save();
            return res.status(201).json({ message: 'Project created successfully', project: newProject });
        }
    }
    catch (error: any) {
        if (error.name === 'ValidationError') {
            const errors = Object.values(error.errors).map((err: any) => err.message);
            return res.status(400).json({ message: 'Validation error', errors });
        }
        else {
            return res.status(500).json({ message: `${error}` });
        }
    }
}