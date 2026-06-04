import express from 'express'
import { registerUser, loginUser, logoutUser, getMe } from '../controllers/auth.controller.js'
import { verifyJwt, loginUserValidationRules, registeredUserValidationRules } from '../middlewares/auth.middleware.js'

const authRoutes = express.Router()

authRoutes.post('/register', registeredUserValidationRules, registerUser)
authRoutes.post('/login', loginUserValidationRules, loginUser)
authRoutes.post('/logout', verifyJwt, logoutUser)
authRoutes.get('/get-me', verifyJwt, getMe)

export { authRoutes }
