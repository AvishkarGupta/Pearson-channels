import React from 'react'

function HeroSection() {
  return (
    <div className="relative flex flex-col my-2 md:my-5 overflow-hidden text-nowrap">
      <div className='bg-[url("/images/heroSection/general-chemistry.jpg")] bg-cover bg-center p-4 md:p-8' >
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
      {/* Subject and info */}
        <div className=' relative z-10 text-2xl font-medium text-white mt-5 md:mt-10'>General Chemistry</div>
        <div className='relative z-10 flex justify-between max-w-1/3 text-muted gap-4'>
          <div>4K lessons</div>
          <div>44k problems</div>
          <div>1091K learners</div>
        </div>

        {/* Tutor info */}
        <div className='relative z-10 mt-2 flex gap-2 items-center'>
          <img className='w-10 h-10 rounded-full' src="../../../../../public/images/tutor-profile/jules-bruno.jpg" alt="tutor" />
          <p className='font-medium text-white'>With <span className='text-active underline'>Jules Bruno</span></p>
        </div>

        {/* personlize */}
        <div className='relative z-10 mt-2 md:mt-4  mb-5 md:mb-10'>
          <button className='bg-active rounded-full text-violet-900 py-1 px-3 md:py-2 md:px-4 font-medium'>
            Personalize your course
          </button>
        </div>
      </div>
    </div>
  )
}

export default HeroSection