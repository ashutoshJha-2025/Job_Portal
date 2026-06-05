import mongoose from "mongoose";

const jobSeekerSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        unique: true,
        ref: 'User',
    },
    description: {
        type: String,
        trim: true,
    },
    skills: {
        type: [String],
        trim: true,
    },
    location: {
        type: String,
        trim: true,
    },
    resumeUrl: {
        type: String
    },
    fieldOfExpertise: {
        type: String,
        trim: true
    },
    appliedJobs: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'jobPost'
    }]
}, { timestamps: true })

const jobSeeker = mongoose.model('JobSeeker', jobSeekerSchema)
export { jobSeeker }