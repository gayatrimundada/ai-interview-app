const express = require('express')
const interviewController = require('../controllers/interview.controller')
// as it has a private access so we are using the middleware as auth user middleware
const authMiddleware = require('../middlewares/auth.middleware')
const upload = require('../middlewares/file.middleware')
const interviewRouter = express.Router()
/**
 * @router POST /api/interview
 * @access private
 * @description: denerate interview report on the basis of user selfdescription, resume pdf and job description
 */

interviewRouter.post("/", authMiddleware.authUser, upload.single("resume"), interviewController.generateInterviewController)

/**
 * @routes GET /api/interview/:interviewId
 * @description get nterview report by interview id
 * @accessprivate
 */


interviewRouter.get("/:interviewId", authMiddleware.authUser,interviewController.getInterviewReportByIdController)


/**
 * @ route get /api/interview
 * description get all interview reports of the logged in user
 */

interviewRouter.get("/", authMiddleware.authUser, interviewController.getAllInterviewReportController)


/**
 * @route GET /api/interview/resume/pdf
 * @description generate resume pdf o the basis of user selfDescription , resume content and job dscription
 * @access private
 */

interviewRouter.post("/resume/pdf/:interviewReportId", authMiddleware.authUser, interviewController.generateResumePdfController)

module.exports = interviewRouter



