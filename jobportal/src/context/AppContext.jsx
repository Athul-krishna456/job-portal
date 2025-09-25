import { useEffect } from "react";
import { createContext, useState } from "react";
import { jobsData } from "../assets/assets";

export const AppContext=createContext()

export const AppcontextProvider=(props)=>{
//    for getting the value inputed on two input box
//    Because this component is triggering the search action (when the user clicks the Search button).  
const [searchFilter,setSearchFilter]=useState({
        title:"",
        location:""
     })
    //  for checking searched or not, and intialise with boolesn expression false
     const [isSearch,setisSearch]=useState(false)
    // for taking jobdetails and making them into cards
    const [jobs,setjobs]=useState([])
    // function to fetch job details
    // Loads the job data from jobsData when the component mounts.
const[showRecruiterLogin,setShowRecruiterLogin]=useState(false)

const fetchJobs=async()=>{
setjobs(jobsData)
}
useEffect(()=>{fetchJobs()},[])
    //  for setting  
    const value={
        searchFilter,setSearchFilter,
        isSearch,setisSearch,
        jobs,setjobs,
        showRecruiterLogin,setShowRecruiterLogin
      


    }

    return(
<AppContext.Provider value={value}>
    {props.children}
</AppContext.Provider>

    )
}