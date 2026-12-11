import React from 'react'
import { createContext } from 'react'
import {useState } from 'react'
export const InterviewContext = createContext()


export const InterviewProvider =({children}) =>{
    const [loading , setloading ] = useState(false)
    const [report, setreport] = useState(null)
    const [reports, setReports] = useState([])


    return (
        <InterviewContext.Provider value={{loading, setloading, report, setreport, reports,setReports}}>
            {children}
        </InterviewContext.Provider>
    )


}

