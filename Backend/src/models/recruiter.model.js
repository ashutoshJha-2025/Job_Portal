import mongoose from 'mongoose'

const recruiterSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        unique: true,
        ref: 'User',
    },
    companyName: {
        type: String,
        trim: true,
    },
    businessSector: {
        type: String,
        trim: true,
    },
    description: {
        type: String,
        trim: true,
    },
    location: {
        type: String,
        trim: true,
    },
    jobPosts: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'JobPost',
    }]
}, { timestamps: true })

const recruiter = mongoose.model('Recruiter', recruiterSchema)
export { recruiter }