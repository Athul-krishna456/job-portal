import React, { useContext } from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import ApplyJob from './pages/ApplyJob'
import Applications from './pages/Applications'
import RecruiterLogin from './components/RecruiterLogin'
import { AppContext } from './context/AppContext'
import AddJob from './pages/AddJob'
import ManageJobs from './pages/ManageJobs'
import Dashboard from './pages/Dashboard'
import ViewApplications from './pages/ViewApplications'
import 'quill/dist/quill.snow.css'
const App = () => {
  const {showRecruiterLogin}=useContext(AppContext) 
  return (
    <div>
      {/* show recruiterLogin is true it will direct to the recruiter login */}
      {/* {showRecruiterLogin && < RecruiterLogin/>} */}
 { showRecruiterLogin && <RecruiterLogin/>}
      <Routes>
       
<Route  path='/' element={<Home/>}/>
<Route  path='/apply-job/:id' element={<ApplyJob/>}/>
    <Route  path='/applications' element={<Applications/>}/> 

<Route path='/dashBoard' element={<Dashboard/>}>
<Route path='manage-jobs' element={<ManageJobs/>}/>
<Route path='add-job' element={<AddJob/>}/>
<Route path='view-applications' element={<ViewApplications/>}/>
</Route>
      </Routes>

    </div>
  )
}

export default App