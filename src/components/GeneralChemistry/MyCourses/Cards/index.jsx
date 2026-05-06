import React from 'react'

function VideoCrads({ heading, button, cardData }) {

  return (
    <div className='p-12'>
      <div className='flex flex-col md:flex-row justify-between gap-2'>
          {heading?.map((set) => {
            return <div key={set.heading}>
              <h1 className='text-2xl font-semibold text-text'>{set.heading}</h1>
              <p className='text-muted font-medium mb-4'>{set.subheading}</p>
            </div>
          })}
        {/* go to ciurse button button */}
        <div>
          <button className='text-active text-nowrap'>Go to Courses</button>
        </div>
      </div>



      {/* video Cards */}
      {cardData?.map((data) =>{
        return  <div className='flex flex-col md:flex-row justify-between bg-[#272247] rounded-lg p-4 mb-4' key={data.subheading}>
                  <div className='flex flex-col md:flex-row gap-2 md:gap-10'>
                    <div>
                      <img className='w-40 h-20 rounded-lg' src={data.img} alt="" />
                    </div>
                    {/* video info */}
                    <div className='flex flex-col gap-2'>
                      <div className='text-active '>{data.title}</div>
                      <div className='text-white'>{data.subheading}</div>
                      <div className='text-muted text-sm'>{data.description}</div>
                    </div>
                  </div>

                  {/* duration */}
                  <div>
                    <p className='text-muted text-sm'>{data.duration}</p>
                  </div>
                </div>
      })}
    </div>
  )
}

export default VideoCrads