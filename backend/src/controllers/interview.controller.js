const pdfParse = require('pdf-parse')
const {generateInterviewReport, generateResumePdf} = require('../services/ai.service')
const interviewReportModel = require('../models/interviewReport.model')


async function generateInterviewController(req,res){
    if (!req.file) {
        return res.status(400).json({
            message: "Please upload a resume PDF"
        })
    }

    const resumeContent = await (new pdfParse.PDFParse(Uint8Array.from(req.file.buffer))).getText()
    const{selfDescription, jobDescription}= req.body

    const interviewReportByAi= await generateInterviewReport({
        resume: resumeContent.text,
        selfDescription,
        jobDescription
    })

    const interviewReport = await interviewReportModel.create({
        user: req.user.id,
        resume: resumeContent.text,
        selfDescription,
        jobDescription,
        ...interviewReportByAi
    })

    res.status(201).json({
        message: "interview report generated successfully",
        interviewReport

    })

}



async function getInterviewReportByIdController(req,res){
    const {interviewId} =req.params
    const interviewReport = await interviewReportModel.findOne({_id: interviewId, user: req.user.id})

    if(!interviewReport){
        return res.status(404).json({
            message:"Interview report not found"
        })
    }
    res.status(200).json({
        message:"interview report fetched successfully",
        interviewReport 
    })


}

async function getAllInterviewReportController(req,res){
    const interviewReports = await interviewReportModel.find({user: req.user.id}).sort({createdAt: -1}).select("-resume -selfDescription -jobDescription -_v -UpdatedAt -technicalQuestions -behaviouralQuestions -skillGaps -prepartionPlan")

    res.status(200).json({
        message: "intervew reports fetched successfully",
        interviewReports
    })
}


/**
 * @description controller to generate resume pdf based on user selfdescriptiom , resume and job description
 */

async function generateResumePdfController(req,res){
    const {interviewReportId} = req.params
    const interviewReport = await interviewReportModel.findById(interviewReportId)
    if(!interviewReport){
        return res.status(404).json({
            message: "interview report not found"
        })
    }

    const {resume, jobDescription, selfDescription}= interviewReport

    const pdfBuffer = await generateResumePdf({resume, jobDescription, selfDescription })
    res.set({
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename=resume_${interviewReportId}.pdf`
    })
    res.send(pdfBuffer)
}

module.exports={generateInterviewController, getInterviewReportByIdController, getAllInterviewReportController, generateResumePdfController}