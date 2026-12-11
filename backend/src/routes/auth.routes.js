const express = require('express')
const authController = require('../controllers/auth.controller')
const authRouter = express.Router()
const authMiddleware = require('../middlewares/auth.middleware')


/*
@route post /api/auth/register
@destcription register a new user
*/
authRouter.post('/register', authController.registerUserController)

/*
@route post /api/auth/register
@destcription login user with the help of email and password
*/
authRouter.post('/login', authController.loginUserController)



/*
@route get /api/auth/register
@destcription logout user / clear cookie and add token into blacklist
*/
authRouter.get('/logout', authController.logoutUserController)

/*
@route get /api/auth/get-me
@description get the current logged in user deetails
*/
authRouter.get("/get-me", authMiddleware.authUser, authController.getMeController)


module.exports = authRouter;