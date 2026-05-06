import React from 'react'

function HeadingBanner() {
  return (
    <div className='flex flex-col justify-center items-center gap-2 p-4'>
      <div className='text-text text-2xl font-bold'>
        What would you like help with today?
      </div>
      <div className='text-muted'>
        Get world-class educational content with clear, step-by-step explanations all in one place
      </div>
      <div>
      
      {/* Search */}
      <div className="relative w-fit">
        <input
          className="bg-accent rounded-full border border-secondary text-white outline-none placeholder:text-xs font-semibold py-2 px-6 md:px-20 lg:px-40"
          placeholder="Type in any topic or question"
        />

        <img
          src="../../../public/svg/navbar/BigSearchIcon.svg"
          alt="search"
          className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 pointer-events-none"
        />
      </div>
      </div>
      
    </div>
  )
}

export default HeadingBanner