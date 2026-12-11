const { GoogleGenAI } = require("@google/genai")
const { zodToJsonSchema } = require('zod-to-json-schema')
const { z } = require('zod')
const puppeteer = require('puppeteer')


const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_GENAI_API_KEY
})


// async function invokeGeminiAi(){
//     const response = await ai.models.generateContent({
//         model: "gemini-3.5-flash-lite",
//         contents: "Hello gemini : Explain what is interview"
//     })

//     console.log(response.text)
// }

const interviewReportSchema = z.object({
    matchScore: z.number().describe("A score between 0 to 100 indicating how well the candidate profile matches to the jobDescription"),
    technicalQuestions: z.array(z.object({
        question: z.string().describe("The technical question can be asked in the interview"),
        intention: z.string().describe("The intention of interviewer brhind asking this question"),
        answer: z.string().describe("How to answer ths question, what points to cover, what apporach to take etc")
    })).describe("technical question that can be asked in the nterview along with their intention and result"),
    behaviouralQuestions: z.array(z.object({
        question: z.string().describe("The technical question can be asked in the interview"),
        intention: z.string().describe("The intention of interviewer brhind asking this question"),
        answer: z.string().describe("How to answer ths question, what points to cover, what apporach to take etc")
    })).describe("technical question that can be asked in the nterview along with their intention and result"),
    skillGaps: z.array(z.object({
        skill: z.string().describe("The skill which the candidate is lacking"),
        severity: z.enum(['low', 'medium', 'high']).describe("the  serverity of this skill gap")
    })).describe("List of the skill gaps in the candidate profile along with severity"),
    preparationPlan: z.array(z.object({
        day: z.number().describe("the day number in the preparation plan, start and end"),
        focus: z.string().describe("the main focus of this day n the prepation the topics"),
        tasks: z.array(z.string()).describe("List of the tasks to be done on this day"),
    })).describe("A day wise preperatation plan for the candidate to follow in order to clear interview"),
    title: z.string().describe("the title of the job for which the interview reported is genrated"),

})


async function generateInterviewReport({ resume, selfDescription, jobDescription }) {

    const prompt = `Generate an nterview report for a candidate with the following details:
    Resume:${resume}
    Self Description: ${selfDescription}
    Job Description: ${jobDescription}`


    const response = await ai.models.generateContent({
        model: "gemini-3.5-flash-lite",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: z.toJSONSchema(interviewReportSchema)
        }
    })

    const report = interviewReportSchema.parse(JSON.parse(response.text))
    console.log(report)
    return report
}


async function generatePdfFromHtml(htmlContent){
    const browser = await puppeteer.launch()
    const page = await browser.newPage()
    await page.setContent(htmlContent, {waitUntil: 'networkidle0'})
    const pdfBuffer = await page.pdf({format: "A4", margin: {top: "20px", bottom: "20px", left: "20px", right: "20px"}})
    await browser.close()
    return pdfBuffer
}



async function generateResumePdf({resume, selfDescription, jobDescription}){
    const resumePdfSchema = z.object({
        html: z.string().describe("The html content of the resume pdf"),
    })
    const prompt =`Generate a resume for a candidate with the following details:
    Resume:${resume}
    Self Description: ${selfDescription}
    Job Description: ${jobDescription}
    the response should be in json object in the html format which should be convertd to pdf using any library like puppeteer or any other library, the html should be well formatted and should be in a professional format which can be used as a resume pdf
    the rsume should be  taliored for the given job description and should highlight the candidate strengths and skills which are relevant to the job description, the resume should be in a professional format and should be easy to read and should be ATS friendly, the resume should be in a single page and should be in a pdf format, well structured
    the content of the resume should be not sound like ai generated and should be close as possible to real human written resume
    you can highlight the strengths with colors, bullet points, fonts but the overall resume should be professional and simple 
    the resume be not lengthly than 1 2 pages focu on quality rather than quantity and candidate should be use for the apply for job and should get an interview call 
    
    
    `
    const response= await ai.models.generateContent({
        model: "gemini-3.5-flash-lite",
        contents: prompt,
        config:{
            responseMimeType: "application/json",
            responseSchema: z.toJSONSchema(resumePdfSchema),

        }
    })
    const jsonContent = JSON.parse(response.text)
    const pdfBuffer = await generatePdfFromHtml(jsonContent.html)

    return pdfBuffer
}


module.exports = { generateInterviewReport, generateResumePdf }
