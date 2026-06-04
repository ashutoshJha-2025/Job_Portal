import { recruiter } from "../models/recruiter.model.js";
import { jobSeeker } from "../models/jobseeker.model.js";
import { uploadFile } from "../services/imagekit.service.js";

async function updateRecruiterProfileInfo(req, res) {
    const userId = req.user?._id
    const { companyName, businessSector, description, location } = req.body

    const hasFields = description || companyName || location || businessSector;
    if (!hasFields) {
        return res.status(400).json({ message: 'At least one field is required to update' });
    }

    try {
        const recruiterUser = await recruiter.findOne({ userId: userId })
        if (!recruiterUser) {
            return res.status(404).json({
                message: "Recruiter not found"
            });
        }
        const updateFields = {};

        if (description !== undefined) updateFields.description = description;
        if (location !== undefined) updateFields.location = location;
        if (businessSector !== undefined) updateFields.businessSector = businessSector;
        if (companyName !== undefined) updateFields.companyName = companyName;

        const updatedRecruiter = await recruiter.findByIdAndUpdate(
            recruiterUser._id,
            { $set: updateFields },
            { new: true }
        )
    } catch (error) {
        return res.status(500).json({
            message: error?.message || 'Something went wrong while updating recruiter profile info'
        })
    }
    return res.status(200).json({
        message: 'User profile updated successfully'
    })
}

async function updateJobSeekerProfileInfo(req, res) {
    const userId = req.user?._id;
    const { description, skills, location, fieldOfExpertise } = req.body;
    const file = req.file;

    const hasFields = description !== undefined || skills !== undefined || location !== undefined || fieldOfExpertise !== undefined || file;
    if (!hasFields) {
        return res.status(400).json({
            message: 'At least one field is required to update'
        });
    }

    try {
        const jobSeekerUser = await jobSeeker.findOne({ userId: userId });
        if (!jobSeekerUser) {
            return res.status(404).json({
                message: 'Job_Seeker not found'
            });
        }

        const updateFields = {};

        if (description !== undefined) {
            updateFields.description = description;
        }
        if (location !== undefined) {
            updateFields.location = location;
        }
        if (fieldOfExpertise !== undefined) {
            updateFields.fieldOfExpertise = fieldOfExpertise;
        }

        if (file) {
            const result = await uploadFile(file.buffer);
            if (!result?.url) {
                return res.status(500).json({
                    message: 'File upload failed'
                });
            }
            updateFields.resumeUrl = result.url;
        }

        if (skills !== undefined) {
            let skillsArray = [];

            if (Array.isArray(skills)) {
                skillsArray = skills;
            } else if (typeof skills === 'string') {
                try {
                    skillsArray = JSON.parse(skills);
                } catch {
                    skillsArray = skills
                        .split(',')
                        .map((skill) => skill.trim())
                        .filter(Boolean);
                }
            }

            updateFields.skills = skillsArray;
        }

        const updatedJobSeeker = await jobSeeker.findByIdAndUpdate(
            jobSeekerUser._id,
            { $set: updateFields },
            { new: true }
        );

        if (!updatedJobSeeker) {
            return res.status(500).json({
                message: 'Failed to update job seeker profile info'
            });
        }

        return res.status(200).json({
            message: 'User profile info updated successfully',
            updatedAdditionalInfo: updatedJobSeeker
        });
    } catch (error) {
        return res.status(500).json({
            message:
                error?.message ||
                'Something went wrong while updating job seeker profile info'
        });
    }
}

export { updateRecruiterProfileInfo, updateJobSeekerProfileInfo }