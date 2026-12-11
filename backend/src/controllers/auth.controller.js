const userModel = require('../models/users.models')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const tokenBlacklistModel = require('../models/blacklist.models')

/*
@route post /api/auth/register
@destcription register a new user
*/

async function registerUserController(req, res) {
    const { username, email, password } = req.body

    if (!username || !email || !password) {
        return res.status(400).json({
            success: false,
            message: "please provide the required fields"

        })
    }
    const isUserAlreadyExists = await userModel.findOne({
        $or: [{ username }, { email }]
    })
    if (isUserAlreadyExists) {
        return res.status(400).json({
            message: "Account already exist"
        })
    }

    const hash = await bcrypt.hash(password, 10)

    const user = await userModel.create({
        username, email,
        password: hash
    })

    const token = jwt.sign(
        { id: user._id, username: user.username },
        process.env.JWT_SECRET_KEY,
        { expiresIn: '1d' }
    )

    res.cookie('token', token)
    res.status(201).json({
        message: "user registered successfully",
        user: {
            id: user._id,
            username: user.username,
            email: user.email

        }
    })
}

async function loginUserController(req, res) {
    const { email, password } = req.body

    if (!email || !password) {
        return res.status(400).json({
            success: false,
            message: "please provide the required fields"

        })
    }
    const user = await userModel.findOne({
        email
    })
    if (!user) {
        return res.status(400).json({
            message: "Invaild email or password"
        })
    }
    const isPasswordVaild = await bcrypt.compare(password, user.password)

    if (!isPasswordVaild) {
        return res.status(400).json({
            message: "Invaild email or password"
        })
    }

    const token = jwt.sign({
        id: user._id, username: user.username
    },
        process.env.JWT_SECRET_KEY,
        { expiresIn: '1d' }

    )
    res.cookie("token", token)
    res.status(200).json({
        message: "User logged in successfully",
        user: {
            id: user._id,
            username: user.username,
            email: email,

        }
    })
}


async function logoutUserController(req, res) {
    const token = req.cookies.token
    if (token) {
        await tokenBlacklistModel.create({ token })
    }
    res.clearCookie("token")
    res.status(200).json({
        message: "user logged out successfully"
    })
}


async function getMeController(req, res) {
    const user = await userModel.findById(req.user.id)
    res.status(200).json({
        message: "User detected successfully",
        user: {
            id: user._id,
            username: user.username,
            email: user.email
        }
    })
}


module.exports = { registerUserController, loginUserController, logoutUserController, getMeController }

