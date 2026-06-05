import express from 'express'
import { verifyJwt } from '../middlewares/auth.middleware.js'
import { createJobPost, getAllJobPost, getMyJobPost } from '../controllers/jobPost.controller.js'

const jobPostRoutes = express.Router()

jobPostRoutes.post('/create', verifyJwt, createJobPost)
jobPostRoutes.get('/get-all', getAllJobPost)
jobPostRoutes.get('/get-my', verifyJwt, getMyJobPost)

export { jobPostRoutes }