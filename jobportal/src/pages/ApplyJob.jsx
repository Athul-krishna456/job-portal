import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import Loading from '../components/Loading';
import Navbar from '../components/Navbar';
import { assets } from '../assets/assets';
import kconvert from 'k-convert'
import kConvert from 'k-convert';
import moment from 'moment';
import JobCard from '../components/JobCard';
import { Footer } from '../components/Footer';

const ApplyJob = () => {
  // useParams: Retrieves route parameters from the URL (like the job ID).
 const { id } = useParams(); // ✅ FIXED: added parentheses
// Initializes a state variable jobData to store the job info matched by ID.
// Starts as null.
 const [jobData, setJobData] = useState(null)
 const { jobs } = useContext(AppContext)
 const fetchJob = async () => {
  // Filters the jobs array to find any job with _id that matches the URL param id.
  const data = jobs.filter(job => job._id === id)
  // This checks if the filter() actually found any matching job(s).
// If data.length !== 0, that means at least one match was found.
  
  if (data.length !== 0) {
    // If a match is found, you take the first matched job (data[0]) and store it in component state using setJobData.
    setJobData(data[0])
    console.log(data[0]); 
  }
 }
 useEffect(() => {
  if(jobs.length >0){
    // fetchJob fn is in the upper part
 fetchJob()
  }
 
  // This useEffect ensures that fetchJob() runs: Whenever the id in the URL changes
 },  [id,jobs]) // ✅ 'jobs' ideally should be in deps, but left as is per instruction
 
  return jobData? (
   <>
<Navbar/>
 
<div className='min-h-screen flex flex-col py-10 container px-4 2xl:px-20 mx-auto '>
  <div className='bg-white text-black rounded-lg w-full'>
    <div className='flex justify-center md:justify-between flex-wrap gap-8 px-14 py-20 mb-6 bg-sky-50 border border-sky-400 rounded-xl'>
      <div className='flex flex-col md:flex-row  items-center'>
        <img className='h-24 bg-white rounded-lg p-4 mr-4 max-md:mb-4 border ' src={assets.company_icon} alt="" />
        <div className='text-center md:text-left text-nuetral-700'>
          <h1 className='text-2xl sm:text-4xl font-medium'>{jobData.title}</h1>
          <div className='flex flex-row flex-wrap max-md:justify-center gap-y-2 gap-6-items-center text-gray-600 mt-2'>
        <span className='flex items-center gap-1'>
          <img src={assets.suitcase_icon} alt="" />
        {jobData.companyId.name}
        </span>
        <span className='flex items-center gap-1'>
          <img src={assets.location_icon} alt="" />
        </span>
        <span className='flex items-center gap-1'>
          <img src={assets.person_icon} alt="" />
          {jobData.level}
        </span>
        <span className='flex items-center gap-1'>
          <img src={assets.money_icon} alt="" />
       CTC:{kconvert.convertTo(jobData.salary)}
        </span>
      </div>
     </div> 
      </div>
<div className="flex flex-col justify-center text-end text-sm max-md:mx-auto max-md:text-center">
  <button className='bg-blue-600 p-2.5 px-10 text-white rounded'>Apply Now</button>
  <p className='mt-1 text-gray-600'>Posted {moment(jobData.data).fromNow()}</p>
</div>

    </div>
    <div className='flex flex-col lg:flex-row justify-between items-start'>
      <div className='w-full lg:w-2/3 '>
      <h2 className='font-bold text-2xl mb-4 '>job description </h2>
      
      <div className='rich-text' dangerouslySetInnerHTML={{ __html: jobData.description }}></div>
  <button className='bg-blue-600 p-2.5 px-10 text-white rounded mt-10'>Apply Now</button>
</div>
{/* right section */}
     <div className='w-full lg:w-1/3 mt-8 lg:mt-0 lg:ml-8 space-y-5'>
  <h2>More jobs from {jobData.companyId.name}</h2>
  {
    jobs.filter(job => job._id !== jobData._id && job.companyId._id === jobData.companyId._id)
      .slice(0, 4).map((job, index) => <JobCard key={index} job={job} />)
  }
</div>

    </div>
  </div>
</div>
 <Footer/>
   </>
  ):
  // if the job data is there it will show the above part or otherwis it will show the below part
  
  (
    <Loading/>
  )
}

export default ApplyJob
