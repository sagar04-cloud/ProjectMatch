import mongoose from 'mongoose';

const ProjectSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    fullDescription: String,
    techStack: [String],
    creator: { type: String, required: true },
    role: { type: String, default: 'Creator' },
    difficulty: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'], default: 'Beginner' },
    estimatedTime: String,
    image: String,
    category: { type: String, enum: ['Web', 'AI', 'Mobile', 'Blockchain', 'IoT'] },
    aiScore: { type: Number, min: 0, max: 100 },
}, { timestamps: true });

export default mongoose.models.Project || mongoose.model('Project', ProjectSchema);
