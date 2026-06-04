import express from 'express'
import { updateRecruiterProfileInfo, updateJobSeekerProfileInfo } from '../controllers/updateUserProfile.controller.js'
import { verifyJwt } from '../middlewares/auth.middleware.js'
import upload from '../middlewares/multer.middleware.js'

const updateUserRoutes = express.Router()

updateUserRoutes.post('/recruiter', verifyJwt, updateRecruiterProfileInfo)
updateUserRoutes.post('/job_seeker', verifyJwt, upload.single('resume'), updateJobSeekerProfileInfo)

export { updateUserRoutes }