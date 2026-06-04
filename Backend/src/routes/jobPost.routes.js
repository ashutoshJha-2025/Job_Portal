import express from 'express'
import { verifyJwt } from '../middlewares/auth.middleware.js'

const jobPostRoutes = express.Router()

// authRoutes.post('/create',)

export { jobPostRoutes }
