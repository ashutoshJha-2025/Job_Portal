import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import morgan from 'morgan'
import { authRoutes } from './routes/auth.routes.js'
import { updateUserRoutes } from './routes/updateUserProfile.routes.js'
import { jobPostRoutes } from './routes/jobPost.routes.js'

const app = express()
app.use(cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true
}))
app.use(express.json())
app.use(cookieParser())
app.use(morgan('dev'))


app.use('/api/auth', authRoutes)
app.use('/api/update-user-info', updateUserRoutes)
app.use('/api/job-post', jobPostRoutes)

export { app }