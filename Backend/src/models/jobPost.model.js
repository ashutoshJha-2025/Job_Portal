import mongoose from 'mongoose'

const jobPostSchema = new mongoose.Schema({
    recruiterId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'recruiter',
        required: true,
    },
    companyName: {
        type: String,
        trim: true,
        required: true,
    },
    title: {
        type: String,
        trim: true,
        required: true,
    },
    description: {
        type: String,
        trim: true,
    },
    location: {
        type: String,
        trim: true,
        required: true,
    },
    jobRequirements: {
        type: [String],
        trim: true,
        required: true,
    },
    salary: {
        type: Number,
        required: true,
    },
    jobType: {
        type: String,
        enum: ['Full-Time', 'Part-Time', 'Remote', 'Internship'],
        required: true,
    },
    noOfApplicantsApplies: {
        type: Number,
        default: 0,
    },
    status: {
        type: String,
        enum: ['Open', 'Closed'],
        default: 'Open',
    }
}, { timestamps: true })

jobPostSchema.pre('save', async function (next) {
    const recruiter = await mongoose.model('recruiter').findById(this.recruiterId);
    this.companyName = recruiter.companyName;
    next();
});

const jobPost = mongoose.model('jobPost', jobPostSchema)
export { jobPost }