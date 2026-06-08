import express from 'express'
import { verifyJwt } from '../middlewares/auth.middleware.js'
import { applyForJob, getAppliedJobsForJobSeeker, getApplicantsForJobPostForRecruiter, changePostStatus,changeHiringStatus } from '../controllers/jobApplication.controller.js'

const jobApplicationRoutes = express.Router()

jobApplicationRoutes.post('/apply', verifyJwt, applyForJob)
jobApplicationRoutes.get('/applied-jobs', verifyJwt, getAppliedJobsForJobSeeker)
jobApplicationRoutes.post('/applied-applicants', verifyJwt, getApplicantsForJobPostForRecruiter)
jobApplicationRoutes.post('/change-post-status', verifyJwt, changePostStatus)
jobApplicationRoutes.post('/change-hiring-status', verifyJwt, changeHiringStatus)

export { jobApplicationRoutes }