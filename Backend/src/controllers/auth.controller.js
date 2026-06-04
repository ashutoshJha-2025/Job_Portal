import { User } from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { jobSeeker } from "../models/jobseeker.model.js";
import { recruiter } from "../models/recruiter.model.js";

async function registerUser(req, res) {
    const { username, email, password, role } = req.body

    const isUserAlreadyExists = await User.findOne({
        $or: [
            { username },
            { email }
        ]
    })
    if (isUserAlreadyExists) {
        return res.status(409).json({
            message: 'User with the same username or email already exists'
        })
    }

    const newUser = await User.create({
        username,
        email,
        password,
        role
    })

    if (newUser.role === 'Recruiter') {
        await recruiter.create({
            userId: newUser._id
        })
    } else {
        await jobSeeker.create({
            userId: newUser._id
        })
    }

    const refreshToken = await newUser.generateRefreshToken()

    const hashedRefreshToken = await bcrypt.hash(refreshToken, 10)
    newUser.refreshToken = hashedRefreshToken
    await newUser.save({ validateBeforeSave: false })

    res.cookie('refreshToken', refreshToken, {
        httpOnly: true,
        secure: true,
        sameSite: 'none',
        maxAge: 7 * 24 * 60 * 60 * 1000
    });

    return res.status(201).json({
        message: 'User regitered successfully',
        user: {
            _id: newUser._id,
            username: newUser.username,
            email: newUser.email,
            role: newUser.role
        },
    })
}

async function loginUser(req, res) {
    const { email, password } = req.body

    const isUserExists = await User.findOne({ email })
    if (!isUserExists) {
        return res.status(404).json({
            message: 'User with the given email does not exist'
        })
    }

    const isPasswordCorrect = await isUserExists.isPasswordCorrect(password)
    if (!isPasswordCorrect) {
        return res.status(401).json({
            message: 'Incorrect Password'
        })
    }

    const refreshToken = await isUserExists.generateRefreshToken()

    const hashedRefreshToken = await bcrypt.hash(refreshToken, 10)
    isUserExists.refreshToken = hashedRefreshToken
    await isUserExists.save({ validateBeforeSave: false })

    res.cookie('refreshToken', refreshToken, {
        httpOnly: true,
        secure: true,
        sameSite: 'none',
        maxAge: 7 * 24 * 60 * 60 * 1000
    });

    return res.status(201).json({
        message: 'User login successfully',
        user: {
            _id: isUserExists._id,
            username: isUserExists.username,
            email: isUserExists.email,
            role: isUserExists.role
        },
    })
}

async function logoutUser(req, res) {
    await User.findByIdAndUpdate(
        req.user?._id,
        {
            $set: {
                refreshToken: null
            }
        },
        { new: true }
    )
    res.clearCookie('refreshToken', {
        httpOnly: true,
        secure: true,
        sameSite: 'none',
    })
    return res.status(200).json({
        message: 'User logged out successfully'
    })
}

async function getMe(req, res) {
    const userId = req.user?._id

    const user = await User.findByIdAndUpdate(userId).select('-password -refreshToken')

    if (!user) {
        return res.status(404).json({
            message: 'User not found'
        })
    }
    let additionalInfo = null

    if (user.role === 'Recruiter') {
        additionalInfo = await recruiter.findOne({ userId: userId }) || null
    } else {
        additionalInfo = await jobSeeker.findOne({ userId: userId }) || null
    }

    return res.status(200).json({
        message: 'User info retrieved successfully',
        user,
        additionalInfo
    })
}

export { registerUser, loginUser, logoutUser, getMe }