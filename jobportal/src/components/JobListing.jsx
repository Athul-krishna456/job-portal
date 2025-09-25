import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../context/AppContext'
import { assets, JobCategories, JobLocations } from '../assets/assets'
import JobCard from './JobCard'

const JobListing = () => { 

    const { searchFilter, isSearch,setSearchFilter,jobs } = useContext(AppContext)

    const [showFilter,setShowfilter]=useState(false)
    // useSt  ate(1) by default we will be on the page 1
    const [CurrentPage,SetCurrentPage]=useState(1)
    const [selectedCategories,setSelectedCategories]=useState([])
    const [selectedLocations,setSelectedLocations]=useState([])
const [filteredJobs,setFilteredJobs] = useState(jobs)

    
    
    
    // if it is already category name is present remove it or add it
    const handleCategoryChange = (category) => {
 setSelectedCategories(prev =>
    prev.includes(category)
      ? prev.filter(c => c !== category)
      : [...prev, category]
  );
};



 // if it is already category name is present remove it or add it
 const handleLocationChange = (location) => {
  setSelectedLocations(prev =>
    prev.includes(location)
      ? prev.filter(l => l !== location)
      : [...prev, location]
  );
};
useEffect(()=>{
    // ✅ If no categories are selected (selectedCategories.length === 0), it matches all jobs.
    // The || is the logical OR operator.
    const matchesCategory=job=>selectedCategories.length ===0 || selectedCategories.includes(job.category) 
    const matchesLocation=job=>selectedLocations.length===0 ||   selectedLocations.includes(job.location) 
// for searching top box
   const mactchesTitle=job=>searchFilter.title ==="" || job.title.toLowerCase().includes(searchFilter.title.toLowerCase())
   
const matchesSearchLocation=job=>searchFilter.location==="" || job.location.toLowerCase().includes(searchFilter.location.toLowerCase())

const newFilteredJobs=jobs.slice().reverse().filter(
    job=> matchesCategory(job) && matchesLocation(job) && mactchesTitle(job) && matchesSearchLocation(job) 

)
setFilteredJobs(newFilteredJobs)
SetCurrentPage(1)


},[jobs,selectedCategories,selectedLocations,searchFilter])  
    return (
      <div className="container 2xl:px-20 mx-auto flex flex-col lg:flex-row max-lg:space-y-8 py-8">

            {/* search bar */}
            <div className='w-full lg:w-1/4 bg-white px-4'>
           {/*searchbar from hero componenet  */}
                 {
                    //is search Becomes true only after the user clicks the Search button in your Hero component:
                    isSearch && (searchFilter.title !== "" || searchFilter.location != "") && (

                        //    for displaying the entered value
                        <>
                            <h3 className='font-med ium text-lg mb-4'>Current search</h3>
                            <div className='mb-4 text-gray-600'>
                                {/* if we have search filter ,we return this div which render the titile */}
                                {searchFilter.title && (
                                    <span className='inline-flex items-center gap-2.5 bg-blue-200 border-blue-200  px-4 py-1.5 rounded'>
                                        {searchFilter.title}
                                        <img onClick={e=>setSearchFilter(prev=>({...prev, title:""}))} src={assets.cross_icon} alt="" />
                                    </span> 
                                )}
                                {
                                    searchFilter.location && (
                                        <span className='inline-flex items-center gap-2.5 bg-red-200 border-red-200  px-4 py-1.5 rounded'>

                                       {searchFilter.location}
                                        <img onClick={e=>setSearchFilter(prev=>({...prev,location:""})) } className='cursor-pointer' src={assets.cross_icon} alt="" />
                                        </span>
                                )
                                 }
                            </div>
                        </>
                    )
                }
                {/* prev=> !prev if it is false ,it will make it true and viseversa */}
                 <button onClick={e=> setShowfilter(prev=> !prev)} className='px-6 py-1.5 rounded border border-gray-400 lg:hidden' >
  {/* when showfilter is true ,its add the text called close aotherwise true*/}
{/* : is a shorthand for an if-else statement. */}
  {showFilter ? "Close" : "Filters"}
</button>
     
                {/* category filter */}
                {/* if it is true, it will get close and ootherwise it will hide element below lg screen */}
                <div className={showFilter ?"" : "max-lg:hidden "}>
                    <h4 className='font-medium text-lg py-4'> Search by categories  </h4>
                   <ul className='space-y-4 text-gray-600'>
                        {/* element: The current item in the array — you can name this anything.

index: The position of the current item in the array (0, 1, 2, ...) */}
                         {
                            JobCategories.map((category,index )=>(
                                <li className='flex gap-3 items-center' key={index}>
                                    {/* if any change happens in fn onchange property will be executed */}
                                    <input
  className='scale-125'
  type="checkbox"
  onChange={() => handleCategoryChange(category)}
//   if the array which contain job categories contain already this category ,this will return true,then our checkbox will be checked
  checked={selectedCategories.includes(category)}
/>
                                      {category}

                                </li>
                                 
                            ))
                         }
                    </ul>
                </div>
                {/* location fiter */}
                <div className={showFilter ? "": "max-lg:hidden"}>
                    <h4 className='font-medium text-lg py-4 pt-14'> Search by Location  </h4>
                   <ul className='space-y-4 text-gray-600'>
                        {/* element: The current item in the array — you can name this anything.

index: The position of the current item in the array (0, 1, 2, ...) */}
                         {
                            JobLocations.map((location,index )=>(
                                <li className='flex gap-3 items-center' key={index}>
                                            
                             <input
  className='scale-125'
  type="checkbox" 
//   if there change in input box,we call handleLocationChange fn, location is passed and if the location is therein the array , checked will become true
  onChange={() => handleLocationChange(location)}
  checked={selectedLocations.includes(location)}
/>
                                      {location} 

                                </li>
                                 
                            ))
                         }
                    </ul>
                </div>

            </div>
            {/*job listings  */}
            <section className='w-full lg:w-3/4 text-gray-800 max-lg:px-4'>
<h3 className='font-medium text-3xl py-2' id='job-list'> Latest jobs</h3>
<p className='mb-8'>Get your desired job from top companies</p>
<div className='grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4'>

{/* it gives the starting and ending point of a card */}
{filteredJobs.slice((CurrentPage-1)*6,CurrentPage*6).map((job,index)=>(
    <JobCard key={index} job={job}/>
))}

</div>
{/* pagination */}
{jobs.length>0 &&(
    <div className='flex items-center justify-center space-x-2 mt-10 '>
        <a href="#job-list">

            {/* If CurrentPage is 5, this becomes Math.max(4, 1) → 4

If CurrentPage is 1, this becomes Math.max(0, 1) → 1 (preventing it from going below 1) */}
          {/* Math.max(CurrentPage - 1, 1)
✅ Correct usage. Compares both values and returns the higher one. */}
          
            <img onClick={()=>SetCurrentPage(Math.max(CurrentPage-1),1)} src={assets.left_arrow_icon} alt="" />
        </a> 
{/* eg lengthis 13, This is an array with 3 elements — one for each page — even though the values themselves are just undefined.        */}
        {/* .map() lets you loop over an array and return a new array with modified content. index is the index of the current item (0, 1, 2). */}

        {Array.from({length:Math.ceil(jobs.length/6)}).map((_,index)=>(
        //  it is the id given in joblisting 
          <a key={index} href="#job-list">
            {/* index usually starts from 0 in .map(), so index + 1 gives the actual page number (e.g., Page 1, 2, 3...). */}
            <button onClick={()=>SetCurrentPage(index+1)} className={`w-10 h-10 flex items-center justify-center border border-gray-300 rounded ${ CurrentPage===index+1 ? 'bg-blue-100 text-blue-500' :'text-gray-500'} ` }> {index+1}</button>
           </a>

        )) }
        <a href="#job-list">
            {/* Math.min() is a built-in JavaScript function that returns the smallest (minimum) number among the arguments you pass into it.
            Math.min(CurrentPage+1, MaxPage) */}
            {/* CurrentPage holds the current page number.

SetCurrentPage is used to update that page number. */}
<img onClick={() => SetCurrentPage(Math.min(CurrentPage + 1, Math.ceil(jobs.length / 6)))} src={assets.right_arrow_icon} alt="" />
        </a>
    </div>
)}

            </section>

        </div>
    )
}

export default JobListing