import React from 'react'

function FeatureMobilAPP() {
  return (
    <div className='p-4'>
      <div className='mx-5 md:mx-10 bg-[#272247] flex flex-col md:flex-row gap-2 rounded-2xl justify-between'>
        <div>
          <img className='w-40 h-40 md:w-60 md:h-50 rounded-2xl ml-3' src="/images/others/banner.avif" alt="add" />
        </div>
        <div className='flex flex-col text-white gap-3 py-2 md:py-8 px-2 md:px-6 '> 
          <div className='text-2xl font-semibold text-active'>
            Take your learning anywhere!
          </div>
          <div>
            Prep for your exams on the go with video lessons and practice problems in our mobile app.
          </div>
          <div className='flex flex-col md:flex-row gap-4 items-center text-nowrap'>
            <button className='bg-active rounded-full p-2 md:py-2 md:px-4 text-violet-900 font-medium'>Continue in the app</button>
          </div>
        </div>

      </div>
      
    </div>
  )
}

export default FeatureMobilAPP