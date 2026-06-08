import { postApplicationStatus } from "../models/postApplicationStatus.model.js";
import { User } from '../models/user.model.js'
import { jobSeeker } from '../models/jobSeeker.model.js'
import { jobPost } from '../models/jobPost.model.js'
import { recruiter } from "../models/recruiter.model.js";

async function applyForJob(req, res) {
    const userId = req.user?._id
    const { jobPostId } = req.body

    try {
        const userRole = await User.findById(userId).select('role')
        const jobSeekerData = await jobSeeker.findOne({ userId: userId })

        if (userRole.role !== 'Job Seeker') {
            return res.status(403).json({
                message: 'Only job seekers can apply for jobs',
            })
        }
        await postApplicationStatus.create({
            jobSeekerId: jobSeekerData._id,
            jobPostId: jobPostId
        })
        await jobSeeker.findByIdAndUpdate(jobSeekerData._id, {
            $push: { appliedJobs: jobPostId }
        })
        await jobPost.findByIdAndUpdate(jobPostId, {
            $inc: { noOfApplicantsApplies: 1 }
        })
        return res.status(201).json({
            message: 'User successfully applied',
        })
    } catch (error) {
        res.status(500).json({
            message: 'Error applying for job',
            error: error.message
        })
    }
}

async function getAppliedJobsForJobSeeker(req, res) {
    const userId = req.user?._id

    try {
        const userRole = await User.findById(userId).select('role')
        const jobSeekerData = await jobSeeker.findOne({ userId: userId })

        if (userRole.role !== 'Job Seeker') {
            return res.status(403).json({
                message: 'Only job seekers can fetch applied jobs',
            })
        }
        const appliedJobs = await postApplicationStatus.find({ jobSeekerId: jobSeekerData._id }).populate({
            path: 'jobPostId',
            populate: {
                path: 'recruiterId',
                select: 'companyName'
            }
        })
        return res.status(200).json({
            message: 'Applied jobs fetched successfully',
            jobs: appliedJobs
        })
    } catch (error) {
        res.status(500).json({
            message: 'Error fetching applied jobs',
            error: error.message
        })
    }
}

async function getApplicantsForJobPostForRecruiter(req, res) {
    const { PostId } = req.body
    const userId = req.user?._id

    try {
        const userRole = await User.findById(userId).select('role')
        if (userRole.role === 'Job Seeker') {
            return res.status(403).json({
                message: 'Only Recruiters can fetch applied jobs',
            })
        }

        const applicantsData = await postApplicationStatus.find({ jobPostId: PostId }).populate({
            path: 'jobSeekerId',
            populate: {
                path: 'userId',
                select: 'username email'
            }
        })

        return res.status(200).json({
            message: 'Applied jobs fetched successfully',
            applicantsData
        })
    } catch (error) {
        res.status(500).json({
            message: 'Error fetching applied jobs',
            error: error.message
        })
    }
}

async function changePostStatus(req, res) {
    const { PostId } = req.body
    const userId = req.user?._id
    const { postStatus } = req.body

    try {
        const userRole = await User.findById(userId).select('role')
        if (userRole.role === 'Job Seeker') {
            return res.status(403).json({
                message: 'Only Recruiters can change the status',
            })
        }

        const recruiterData = await recruiter.find({ userId: userId })
        const postData = await jobPost.findById(PostId)

        if (!recruiterData) {
            return res.status(404).json({
                message: "Recruiter not found"
            })
        }

        if (!postData) {
            return res.status(404).json({
                message: "Post not found"
            })
        }

        if (!recruiterData?.[0]?._id.equals(postData.recruiterId)) {
            return res.status(403).json({
                message: 'Only the recruiter who created the post can change the status',
            })
        }

        const updatedPost = await jobPost.findByIdAndUpdate(
            PostId,
            { status: postStatus },
            { new: true }
        )

        return res.status(200).json({
            message: 'Post status changed successfully',
        })
    } catch (error) {
        res.status(500).json({
            message: 'Error changing post status',
            error: error.message
        })
    }
}

async function changeHiringStatus(req, res) {
    const { PostId, applicantId, applicantStatus } = req.body
    const userId = req.user?._id

    try {
        const userRole = await User.findById(userId).select('role')

        if (!userRole || userRole.role === 'Job Seeker') {
            return res.status(403).json({
                message: 'Only Recruiters can change the status',
            })
        }

        const recruiterData = await recruiter.findOne({ userId })
        if (!recruiterData) {
            return res.status(404).json({
                message: 'Recruiter not found',
            })
        }

        const postData = await jobPost.findById(PostId)
        if (!postData) {
            return res.status(404).json({
                message: 'Post not found',
            })
        }

        if (!recruiterData._id.equals(postData.recruiterId)) {
            return res.status(403).json({
                message:
                    'Only the recruiter who created the post can change hiring status',
            })
        }

        const validStatuses = [
            'Applied',
            'Shortlisted',
            'Hired',
            'Rejected',
        ]

        if (!validStatuses.includes(applicantStatus)) {
            return res.status(400).json({
                message: 'Invalid applicant status',
            })
        }

        const updatedStatus =
            await postApplicationStatus.findOneAndUpdate(
                {
                    jobPostId: PostId,
                    jobSeekerId: applicantId,
                },
                {
                    status: applicantStatus,
                },
                {
                    new: true,
                }
            )

        if (!updatedStatus) {
            return res.status(404).json({
                message: 'Application not found',
            })
        }

        return res.status(200).json({
            message: 'Hiring status changed successfully',
            data: updatedStatus,
        })
    } catch (error) {
        return res.status(500).json({
            message: 'Error changing hiring status',
            error: error.message,
        })
    }
}
export { applyForJob, getAppliedJobsForJobSeeker, getApplicantsForJobPostForRecruiter, changePostStatus, changeHiringStatus }