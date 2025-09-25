import React, { useState } from 'react'
import Navbar from '../components/Navbar'
import { assets, jobsApplied } from '../assets/assets'
import moment from 'moment'

const Applications = () => {

  const [isEdit, setIsEdit] = useState(false)
  const [resume, setResume] = useState(null)

  return (
    <>
      <Navbar />
      <div className='container px-4 min-h-[65vh] 2xl:px-20 mx-auto my-10'>
        <h2 className='text-xl font-semibold'>Your Resume</h2>

        <div className='flex gap-2 mb-6 mt-3'>
          {
            // if isEdit is true we return a fragment otherwise we return a div

            isEdit ?
              <>
                <label className='flex items-center' htmlFor="resumeUpload">
                  <p className='bg-blue-100 text-blue-600 px-4 py-2 rounded-lg mr-2'> Select Resume</p>
                  {/* <input type="file" />
                  Allows the user to select files from their device.
                  e.target.files gives you a FileList, and files[0] is the selected file. */}
                  {/* accept="application/pdf"
                  Limits the file chooser to only show PDF files. */}
                  <input id='resumeUpload' onChange={e => setResume(e.target.files[0])} accept='application/pdf' type="file" hidden />
                  {/* when we select a file it is stored in the resume state which is at the upper part */}
                  {/* Any element inside a <label> with htmlFor="inputId" acts as a trigger for that input — no need for separate click handlers. */}
                  {/* You are wrapping the <img> inside the <label> element that’s associated with the hidden file input via: */}
                  <img src={assets.profile_upload_icon} alt="" />
                </label>
                {/* when we click the button it show the else part for showing the resume */}
                <button onClick={e => setIsEdit(false)} className='bg-green-100 border-green-400 rounded-lg px-4 py-2'>save</button>
              </>
              :
              <div className='flex gap-2 mb-6 mt-3'>
                <a className='bg-blue-100 text-blue-600 px-4 py-2 rounded-lg' href="">
                  Resume
                </a>
                {/* if we click the button the state becomes true that why we are using onclick  */}
                <button onClick={() => setIsEdit(true)} className='text-gray-500 border border-gray-300 rounded-lg px-4 py-2'>
                  edit
                </button>
              </div>
          }
        </div>

        <h2>Jobs Applied</h2>
        <table>
          <thead>
            <tr>
<th className="py-3 px-4 border-b text-left">company</th>
<th  className="py-3 px-4 border-b text-left">Job title</th>
<th  className="py-3 px-4 border-b text-left max-sm:hidden">Location</th>
<th  className="py-3 px-4 border-b text-left max-sm:hidden ">Date</th>
<th  className="py-3 px-4 border-b text-left"> status</th>
</tr>
          </thead>
          <tbody>
  {/* because we are not created the backend we are using (job,index)=>true otherwise we will use (job,index)=>job.jobId  */}
  {jobsApplied.map((job, index) => true ? (
    <tr key={index}>
      <td className='py-3 px-4 flex items-center gap-2 border-b'>
        <img className=' w-8 h-8' src={job.logo} alt="" />
        {job.company}
      </td> 
      <td className='py-2 px-4 border-b '>{job.title}</td>
      <td className='py-2 px-4 border-b max-sm:hidden'>{job.location}</td>
      <td className='py-2 px-4 border-b max-sm:hidden'>{moment(job.date).format('ll')}</td>
      <td className='py-2 px-4 border-b '>
        {/* if it is accepted , it shows blue , if its rejected it shows red , anything else will a blue colour  */}
        <span className= {`${job.status === "Accepted" ? "bg-green-100": job.status=== "Rejected" ? 'bg-red-100' : 'bg-blue-100' } px-4 py-1.5 rounded`}>
  {job.status}
       </span>
              </td>
    </tr>
  ) : null)}
</tbody>

        </table>
       

      </div >
  
    </>
  )
 
}

export default Applications
