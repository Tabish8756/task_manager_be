import Project from '../models/project-model';
import Task from '../models/task-model';
import User from '../models/user-model';

export const createTask = async (req: any, res: any) => {
    const userId = req.user.id;
    try {
        const existUser = await User.findById(userId);
        if (!existUser) {
            return res.status(404).json({ message: 'User not found' });
        }
        else {
            const { taskTitle, taskDescription, projectId, dueDate } = req.body;
            const projectDetails = await Project.findById(projectId);
            if (!projectDetails) {
                return res.status(404).json({ message: 'Project not found' });
            }
            else {
                const newTask = new Task({ taskTitle, taskDescription, taskProjectId: projectId, dueDate });
                await newTask.save();
                return res.status(201).json({ message: 'Task created successfully', task: newTask });
            }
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

export const getTaskDetails = async (req: any, res: any) => {
    const userId = req.user.id;
    try {
        const existUser = await User.findById(userId);
        if (!existUser) {
            return res.status(404).json({ message: 'User not found' });
        }
        else {
            const tasks = await Task.find({ taskUserId: userId });
            return res.status(200).json({ message: 'Tasks retrieved successfully', tasks });
        }
    }
    catch (error: any) {
        return res.status(500).json({ message: `${error}` });
    }
}