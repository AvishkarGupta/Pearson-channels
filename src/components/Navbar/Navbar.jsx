import React, { useEffect, useState } from 'react'
import PearsonSvg from '../../../public/svg/logo/pearson.svg';
import ShortSvg from '../../../public/svg/navbar/Short.svg';

function Navbar() {
  
  const [dark, setDark] = useState(false);

  // Load saved theme
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "dark") {
      setDark(true);
    }
  }, []);

  // Apply + save theme
  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [dark]);

  return (
    <div className="flex items-center justify-between min-h-10 bg-bg p-0.5 md:p-2 border border-transparent border-b-secondary fixed w-full gap-2 md:gap-10 text-nowrap z-1000">

      {/* Logo */}
      <div className="text-text flex items-center gap-2">
        <PearsonSvg />
        <p className="hidden sm:block">Pearson +</p>
      </div>

      {/* Subject */}
      <div className="flex items-center text-text gap-1">
        <p className="text-xs sm:text-sm">General Chemistry</p>
        <ShortSvg />
      </div>

      {/* Search bar (HIDDEN on mobile) */}
      <div className="relative w-fit hidden md:block">
        <input
          className="bg-accent rounded-full border border-secondary text-white outline-none pl-3 pr-10 py-1 md:py-1 min-w-30 md:min-w-40 lg:min-w-60 placeholder:text-xs font-semibold"
          placeholder="Search any topic or question"
        />

        <img
          src="../../../public/svg/navbar/BigSearchIcon.svg"
          alt="search"
          className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 pointer-events-none"
        />
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-2">

        {/* Syllabus (HIDDEN on mobile) */}
        <div className="hidden md:block px-4 border-2 border-secondary/40 border-y-transparent">
          <p className="text-text text-xs">Get exam ready</p>
          <p className="text-active font-bold text-xs">Upload syllabus</p>
        </div>

        {/* Auth buttons */}
        <div className="hidden sm:flex items-center text-xs gap-2">
          <button className="text-text border border-text p-2 rounded-full font-semibold">
            Create Account
          </button>
          <button className="p-2 rounded-full bg-[#ff9e3d] font-semibold">
            Sign In
          </button>
        </div>

        {/* Theme toggle */}
        <button
          onClick={() => setDark(!dark)}
          className="px-2 md:px-4 py-2 rounded flex items-center gap-2"
        >
          {dark ? "⚪" : "☀️"}
        </button>

        {/* Mobile menu icon */}
        <button className="md:hidden text-text text-xl px-2">
          ☰
        </button>
      </div>
    </div>
);
}

export default Navbar