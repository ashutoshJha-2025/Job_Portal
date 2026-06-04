import jwt from 'jsonwebtoken'
import { User } from '../models/user.model.js'
import { body, validationResult } from 'express-validator'

const verifyJwt = async (req, res, next) => {
    try {
        const refreshToken = req.cookies.refreshToken

        if (!refreshToken) {
            return res.status(401).json({
                message: 'Unauthorized request'
            })
        }

        const decoded = await jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET)
        const user = await User.findById(decoded?.id).select('-password')

        if (!user || !user.isRefreshTokenCorrect(refreshToken)) {
            return res.status(401).json({
                message: 'Invalid Refresh Token'
            })
        }
        req.user = user;
        next()
    } catch (error) {
        return res.status(401).json({
            message: error?.message || 'something went wrong'
        })
    }
}

async function validateResult(req, res, next) {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() })
    }
    next()
}

const registeredUserValidationRules = [
    body('username')
        .isString()
        .withMessage('Username must be a string')
        .isLength({ min: 3, max: 20 })
        .withMessage('Username must be between 3 and 20 characters'),
    body('email')
        .isEmail()
        .withMessage('Invalid email format'),
    body('password')
        .isLength({ min: 6 })
        .withMessage('Password must be at least 6 characters long'),
    validateResult
]

const loginUserValidationRules = [
    body('email')
        .isEmail()
        .withMessage('Invalid email format'),
    body('password')
        .isLength({ min: 6 })
        .withMessage('Password must be at least 6 characters long'),
    validateResult
]

export { verifyJwt, registeredUserValidationRules, loginUserValidationRules }