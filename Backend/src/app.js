import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import morgan from 'morgan'
import { authRoutes } from './routes/auth.routes.js'
import { updateUserRoutes } from './routes/updateUserProfile.routes.js'
import { jobPostRoutes } from './routes/jobPost.routes.js'
import { jobApplicationRoutes } from './routes/jobApplicatio.routes.js'

const app = express()
app.use(cors({
    origin: 'https://job-portal-6gpwlpx4u-ashutoshjha-2025s-projects.vercel.app',
    credentials: true
}))
app.use(express.json())
app.use(cookieParser())
app.use(morgan('dev'))


app.use('/api/auth', authRoutes)
app.use('/api/update-user-info', updateUserRoutes)
app.use('/api/job-post', jobPostRoutes)
app.use('/api/job-application', jobApplicationRoutes)

export { app }