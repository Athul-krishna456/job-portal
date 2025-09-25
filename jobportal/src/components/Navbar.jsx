import React, { useContext } from 'react'
import { assets } from '../assets/assets'
import { useClerk,UserButton,useUser } from '@clerk/clerk-react'
import { Link, useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';

const Navbar = () => {
const { openSignIn } = useClerk();
// const {user} = useUser() to take the user information
const {user} = useUser()
const navigate=useNavigate() 

// it when we click the recruiter login , it will go to the recruiter login
// const {setShowRecruiterLogin}=useContext(AppContext)
 const {setShowRecruiterLogin}=useContext(AppContext)
return (
    <div className='shadow py-4'>
<div className='container px-4 2xl:px-20 mx-auto flex justify-between items-center'>
  <img onClick={()=>navigate('/')} className='cursor-pointer' src={assets.logo} alt="Logo" />

{
 // using turnertory show the user name and other things ,when a user is logged in
   user
   ? 
   <div className='flex items-center gap-3'>

    <Link to={'/applications'}>Applied jobs </Link>
    <p>|</p>
     <p className='max-sm:hidden'>Hi,{user.firstName+" "+user.lastName}</p>
     <UserButton/>  
   </div>
   :
   <div className='flex gap-4 max-sm:tex t-xs'>
    <button onClick={e=> setShowRecruiterLogin(true)}  className='text-gray-600'>Recruiter Login </button>
<button onClick={e => openSignIn()} className=' bg-blue-600 text-white px-6 sm:px-9 py-2 rounded-full'>Login</button>

</div>
}
{/* Applies text-xs (extra small font size) only when the screen width is ≤ 640px (sm breakpoint). */}
 
</div>
    </div>
  )
}

export default Navbar
