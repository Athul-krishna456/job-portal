import React, { useState } from 'react';
import { assets } from '../assets/assets';
import { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { useEffect } from 'react';

const RecruiterLogin = () => {
  const [state, setState] = useState('Login');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [image, setImage] = useState(false);
  const [isTextDataSubmited, setIsDataSubmited] = useState(false);
const {setShowRecruiterLogin}=useContext(AppContext)
  const onSubmitHandler = async (e) => {
    //  e.preventDefault(); it will not renders when we submit
    e.preventDefault();
// On clicking next:
// setIsDataSubmited(true)
    if (state === "sign up" && !isTextDataSubmited) {
      setIsDataSubmited(true);
    }
  };
  useEffect(()=>{
    // This sets the overflow style of the <body> element to 'hidden'.
// Effect: The scrollbars disappear and the page becomes non-scrollable
    document.body.style.overflow='hidden'

return () =>{
  // It resets document.body.style.overflow to 'unset', which tells the browser to return to its default overflow behavior (usually scrollable).
  document.body.style.overflow="unset"

}
  },[])



  return (
    <div className='absolute top-0 left-0 right-0 bottom-0 z-10 backdrop-blur-sm bg-black/30 flex justify-center items-center'>
      <form onSubmit={onSubmitHandler} className='relative bg-white p-10 rounded-xl text-slate-500'>
        <h1 className='text-center text-2xl text-neutral-700 font-medium'>Recruiter {state}</h1>
        <p className='text-sm'>Welcome back! please sign in to continue</p>
{/* when the text wrtten is complete the create account button should change to next button */}
      {/* and when we click nezt it should show a imag tag for upload  */}
        {state === "sign up" && isTextDataSubmited ? 
          <>
            <div className='flex items-center gap-4 my-10'>
              <div>
                {/* htmlFor="image" links the label to an input with id="image". Clicking the label activates the associated file input. */}
                <label htmlFor="image">

                  <img className='w-16 rounded-full' src={image ? URL.createObjectURL(image):assets.upload_area} alt="" />
                  {/* onChange={e => setImage(e.target.files[0])}: When the user selects a file, the first file is saved into state using setImage. */}
                  
                  <input onChange={e=>setImage(e.target.files[0])} type="file" id='image' hidden />
                </label>
                <p>upload company <br /> logo</p>
              </div>
            </div>
          </>
         : 
          <>
          {/* there is no name input for  state not equal to Login */}
            {state !== 'Login' && (
              <div className='border px-4 py-2 flex items-center gap-2 rounded-full mt-5'>
                <img src={assets.person_icon} alt="" />
                <input
                  className='outline-none text-sm'
                  onChange={e => setName(e.target.value)}
                  value={name}
                  type="text"
                  placeholder='Company Name'
                  required
                />
              </div>
            )}

            <div className='border px-4 py-2 flex items-center gap-2 rounded-full mt-5'>
              <img src={assets.email_icon} alt="" />
              <input
                className='outline-none text-sm'
                onChange={e => setEmail(e.target.value)}
                value={email}
                type="email"
                placeholder='Email Id'
                required
              />
            </div>

            <div className='border px-4 py-2 flex items-center gap-2 rounded-full mt-5'>
              <img src={assets.lock_icon} alt="" />
              <input
                className='outline-none text-sm'
                onChange={e => setPassword(e.target.value)}
                value={password}
                type="password"
                placeholder='Password'
                required
              />
            </div>
          </>
        }
        {state==="login" && <p className='text-sm text-blue-600 my-4 cursor-pointer'>Forgot password</p> }

        <p className='text-sm text-blue-600 my-4 cursor-pointer'>Forgot password</p>
  
        <button type='submit' className='bg-blue-600 w-full text-white py-2 rounded-full'>
          {state === "Login" ? 'login' : isTextDataSubmited ? "create account" : 'next'}
        </button>
{/* downer part text when we click it changes the state */}
        {state === "Login" ? (
          // setState() is a React state setter that updates the form mode.
          //  On click, it updates the state from "Login" to "sign up" using:
          <p className='mt-5 text-center'>
            Don't have an account? <span onClick={() => setState("sign up")} className="text-blue-600 cursor-pointer">sign up</span>
          </p >
         ) : (
          <p className='mt-5 text-center'>
            Already have an account? <span onClick={() => setState("Login")} className="text-blue-600 cursor-pointer">Login</span>
          </p>
        )}
        {/* when we click the cross image the recruiter login portal will get close */}
        <img onClick={e=> setShowRecruiterLogin(false) } className='absolute top-5 right-5 cursor-pointer' src={assets.cross_icon} alt="" />
      </form>
    </div>
  );
};

export default RecruiterLogin;
