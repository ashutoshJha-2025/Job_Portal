import { jobPost } from '../models/jobPost.model.js'
import { recruiter } from '../models/recruiter.model.js'

async function createJobPost(req, res) {
    const userId = req.user?._id;
    const { title, description, location, jobRequirements, salary, jobType } = req.body

    let skillsArray = [];
    if (jobRequirements !== undefined) {
        if (Array.isArray(jobRequirements)) {
            skillsArray = jobRequirements;
        } else if (typeof jobRequirements === 'string') {
            try {
                skillsArray = JSON.parse(jobRequirements);
            } catch {
                skillsArray = jobRequirements
                    .split(',')
                    .map((skill) => skill.trim())
                    .filter(Boolean);
            }
        }
    }

    try {
        const recruiterData = await recruiter.findOne({
            userId: userId
        })
        const newJobPost = await jobPost.create({
            recruiterId: recruiterData._id,
            title,
            description,
            location,
            jobRequirements: skillsArray,
            salary,
            jobType,
        })

        recruiterData.jobPosts.push(newJobPost._id)
        await recruiterData.save()

        res.status(201).json({
            message: 'Job Post created successfully',
            newJobPost
        })
    } catch (error) {
        res.status(500).json({
            message: 'Error creating job post',
            error
        })
    }
}

async function getAllJobPost(req, res) {
    try {
        const allJobPost = await jobPost.find().populate({
            path: 'recruiterId',
            select: 'companyName userId',
            populate: {
                path: 'userId',
                select: 'username email'
            }
        })
        res.status(200).json({
            message: 'All Job Post',
            allJobPost
        })
    } catch (error) {
        res.status(500).json({
            message: 'Error fetching job posts',
            error
        })
    }
}

async function getMyJobPost(req, res) {
    const userId = req.user?._id;

    try {
        const recruiterData = await recruiter.findOne({
            userId: userId
        })

        const allMyJobPost = await jobPost
            .find({ recruiterId: recruiterData._id })
            .populate({
                path: 'recruiterId',
                select: 'companyName userId',
                populate: {
                    path: 'userId',
                    select: 'username email'
                }
            })

        res.status(200).json({
            message: 'All Job Post',
            allMyJobPost
        })
    } catch (error) {
        res.status(500).json({
            message: 'Error fetching job posts',
            error
        })
    }
}

export { createJobPost, getAllJobPost, getMyJobPost }