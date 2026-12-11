require("dotenv").config()

const app = require('./src/app')
const connectdb = require('./src/db/db')
// const {resume, selfDescription, jobDescription} = require('./src/services/temp')
// const generateInterviewReport = require('./src/services/ai.service')

connectdb()
// generateInterviewReport({ resume, selfDescription, jobDescription }).catch((error) => {
//     console.error("Failed to generate interview report:", error)
// })

app.listen(3000, ()=>{
    console.log("Server is running on port 3000")
})








