import React from 'react'

function FeatureCard() {
  return (
    <div className='p-4'>
      <div className='mx-5 md:mx-10 bg-[#474269] flex flex-col md:flex-row gap-2 rounded-2xl justify-between'>
        <div className='flex flex-col text-white gap-3 py-2 md:py-8 px-2 md:px-6 '> 
          <div className='text-2xl font-bold'>
            Prepare for your exams
          </div>
          <div>
            Upload your syllabus and get recommendations on what to study and when.
          </div>
          <div>
            No syllabus? Sharing your exam schedule works too.
          </div>
          <div className='flex flex-col md:flex-row gap-4 items-center text-nowrap'>
            <button className='bg-active rounded-full p-2 md:py-2 md:px-4 text-violet-900 font-medium'>Upload syllabus</button>
            <p>or</p>
            <button className='border border-white p-2 md:py-2 md:px-4 rounded-full '>Add exam schedule</button>
          </div>
        </div>
        <div>
          <img className='w-60 h-40 md:w-100 md:h-70 rounded-2xl' src="/images/others/fearcherd.webp" alt="add" />
        </div>

      </div>
      
    </div>
  )
}

export default FeatureCard