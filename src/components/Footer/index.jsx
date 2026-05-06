import React from 'react'

function Footer() {
  return (
    <div className='p-12'>
      <div className='bg-[#272247] rounded-2xl text-white/70 flex flex-col gap-4 md:flex-row justify-between p-4 text-sm'>
        <div className="flex flex-col gap-1 md:gap-5">
          <div className="">Terms of use</div>
          <div className="">Cookies</div>
          <div className="">Accessibility</div>
        </div>
        <div className="flex flex-col gap-1 md:gap-5">
          <div className="">Privacy</div>
          <div className="">Do not sell my personal information</div>
          <div className="">Patent notice</div>
        </div>
        <div className="flex flex-col gap-1 md:gap-5">
          <div className="">Sitemap</div>
          <div className="">AI Tutor</div>
          <div className="">Online Calculators</div>
          <div className="">Blog</div>
        </div>
        <div className="flex flex-col gap-1">
          <div className="">© 1996–2026</div>
          <div className="">Pearson All rights reserved.</div>
        </div>
      </div>
    </div>
  )
}

export default Footer