const mongoose = require('mongoose')


/**
 * jobdescription schema
 * interview report schema
 * self description
 * 
 * 
 * 
 * technical questions
 * behavioural question
 * skill gaps
 * prepartion plan
 */

const technicalQuestionSchema = new mongoose.Schema({
    question: {
        type: String,
        required: [true, "Technical question is required"]
    },
    intention: {
        type: String,
        required: [true, "intensions is required"]

    },
    answer: {
        type: String,
        required: [true, "Answer is required"]
    }
}, {
    _id: false
})


const behaviouralQuestionSchema = new mongoose.Schema({
    question: {
        type: String,
        required: [true, "Technical question is required"]
    },
    intention: {
        type: String,
        required: [true, "intensions is required"]

    },
    answer: {
        type: String,
        required: [true, "Answer is required"]
    }
}, {
    _id: false
})



const skillGapSchema = new mongoose.Schema({
    skill: {
        type: String,
        required: [true, "job description is required"]
    },
    severity: {
        type: String,
        enum: ["low", "medium", "high"],
        required: [true, "serverity is required"]

    }
}, {
    _id: false
});


const preparationPlanSchema = new mongoose.Schema({
    day:{
        type: Number,
        required: [true, "Day is required"]
    },
    focus:{
        type: String,
        required: [true, "Focus is required"]
    },
    tasks:[{
        type: String,
        required: [true, "task is required"]
    }]
})


const interviewReport = new mongoose.Schema({
    jobDescription: {
        type: String,
        required: true
    },
    resume: {
        type: String,
    },
    selfDescription: {
        type: String
    },
    matchScore: {
        type: Number,
        min: 0,
        max: 100

    },
    technicalQuestions: [technicalQuestionSchema],
    behaviouralQuestions: [behaviouralQuestionSchema],
    skillGaps: [skillGapSchema],
    preparationPlan: [preparationPlanSchema],
    user:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "users"
    },
    title:{
        type: String,
        required: [true, "job title is required"]
    }
},{
    timestamps: true
});





const interviewReportModel = mongoose.model("InterviewReport", interviewReport)


module.exports = interviewReportModel;


