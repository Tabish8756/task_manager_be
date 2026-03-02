import mongoose from "mongoose";

const projectSchema = new mongoose.Schema({
   projectName: { type: String, required: [true, 'Project name is required'], 
   trim: true, minLength: [3, 'Project name must be at least 3 characters'], 
   maxlength: [100, 'Project name cannot exceed 100 characters'] },
   projectUserId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
   createdAt: { type: Date, default: Date.now },
   updatedAt: { type: Date, default: Date.now },
})

const Project = mongoose.model('Project', projectSchema);

export default Project;