import mongoose from "mongoose";

const postApplicationStatusSchema = new mongoose.Schema({
    jobSeekerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'jobSeeker',
        required: true,
    },
    jobPostId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'jobPost',
        required: true,
    },
    status: {
        type: String,
        enum: ['Applied', 'Shortlisted', 'Hired', 'Rejected'],
        default: 'Applied',
    }
})

const postApplicationStatus = mongoose.model('postApplicationStatus', postApplicationStatusSchema)
export { postApplicationStatus }