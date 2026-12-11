const jwt = require('jsonwebtoken')
const tokenBlacklistModel = require('../models/blacklist.models')
function authUser(req, res, next) {
    const token = req.cookies.token
    if (!token) {
        return res.status(401).json({
            message: "token not provided"
        })
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY)

        req.user = decoded
        next()
    }
    catch (err) {
        if (err.name !== 'TokenExpiredError') {
            console.error(err)
        }
        res.clearCookie('token')
        return res.status(401).json({ 
            message: "Invaild token"
            
        })
    }
}


module.exports = {authUser}