import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
    taskTitle: { type: String, required: [true, 'Task title is required'], minLength: [3, 'Task title must be at least 3 characters'], maxLength: [100, 'Task title cannot exceed 100 characters'] },
    taskDescription: { type: String, required: [true, 'Task description is required'], minLength: [3, 'Task description must be at least 3 characters'], maxLength: [100, 'Task description cannot exceed 100 characters'] },
    taskStatus: { type: String, enum: ['pending', 'inprogress', 'completed'], default: 'pending' },
    taskProjectId: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', required: true },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },
    dueDate: { type: Date, required: [true, 'Due date is required'] }
})


const Task = mongoose.model('Task', taskSchema);

export default Task;