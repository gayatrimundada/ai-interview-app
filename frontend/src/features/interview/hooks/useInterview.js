import { getAllInterviewReports, generateInterviewReport, getInterviewReportById, generateResumePdf } from "../services/interview.api";
import { useCallback, useContext, useEffect } from "react";
import { InterviewContext } from "../interview.context";
import { useParams } from "react-router";



export const useInterview=()=>{

    const {interviewId} = useParams()
    const context = useContext(InterviewContext)

    if(!context){
        throw new Error("useInterview must be used with in the InterviewProvider")
    }
    const { loading, setloading, report, setreport, reports, setReports } = context

    const generateReport = async ({ jobDescription, selfDescription, resume }) => {
        setloading(true)
        let response= null
        try{
            response = await generateInterviewReport({jobDescription, selfDescription, resume})
            setreport(response.interviewReport)

        }
        catch(err){
            throw err
        }
        finally {
            setloading(false)
        }
        return response.interviewReport
    }
    const getReportById = useCallback(async (interviewId) => {
        setloading(true)
        try {
            const response = await getInterviewReportById(interviewId)
            setreport(response)
            return response
        } finally {
            setloading(false)
        }
    }, [setloading, setreport])

    const getReports = useCallback(async () => {
        setloading(true)
        try {
            const response = await getAllInterviewReports()
            setReports(response.interviewReports)
            return response.interviewReports
        } finally {
            setloading(false)
        }
    }, [setloading, setReports])

    const getResumePdf = async (interviewReportId) => {
        setloading(true)
        let url
        try {
            const response = await generateResumePdf(interviewReportId)
            url = window.URL.createObjectURL(new Blob([response], { type: 'application/pdf' }))
            const link = document.createElement('a')
            link.href = url
            link.setAttribute('download', `resume_${interviewReportId}.pdf`)
            document.body.appendChild(link)
            link.click()
            link.remove()
        } finally {
            if (url) {
                window.URL.revokeObjectURL(url)
            }
            setloading(false)
        }
    }

    useEffect(() => {
        const request = interviewId ? getReportById(interviewId) : getReports()
        request.catch((error) => {
            console.error("Unable to load interview data:", error)
        })
    }, [interviewId, getReportById, getReports])

    return { loading, report, reports, generateReport, getReportById, getReports, getResumePdf}
}



