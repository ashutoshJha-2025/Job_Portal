import mongoose from "mongoose";

const postApplicationStatusSchema = new mongoose.Schema({
    jobSeekerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'JobSeeker',
        required: true,
    },
    jobPostId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'JobPost',
        required: true,
    },
    status: {
        type: String,
        enum: ['Applied', 'Shortlisted', 'Hired', 'Rejected'],
        default: 'Applied',
    }
})

const postApplicationStatus = mongoose.model('PostApplicationStatus', postApplicationStatusSchema)
export { postApplicationStatus }