import mongoose from 'mongoose'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
    },
    password: {
        type: String,
        required: true,
        trim: true,
    },
    role: {
        type: String,
        enum: ['Recruiter', 'Job Seeker'],
        default: 'Job Seeker',
    },
    refreshToken: {
        type: String,
        default: null,
        required: false,
    },
}, { timestamps: true })


userSchema.pre('save', async function () {
    if (!this.isModified('password')) {
        return
    }
    this.password = await bcrypt.hash(this.password, 10)
})


userSchema.methods.generateRefreshToken = async function () {
    return await jwt.sign(
        {
            id: this._id,
            role: this.role,
        },
        process.env.REFRESH_TOKEN_SECRET,
        {
            expiresIn: process.env.REFRESH_TOKEN_EXPIRY
        }
    )
}   

userSchema.methods.isRefreshTokenCorrect = async function (token) {
    try {
        return await bcrypt.compare(token, this.refreshToken)
    } catch (error) {
        console.log("Refresh token compare error:", error)
        return false
    }
}

userSchema.methods.isPasswordCorrect = async function (password) {
    return await bcrypt.compare(password, this.password)
}

const User = mongoose.model('User', userSchema)
export { User }