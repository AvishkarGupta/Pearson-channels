import { NavLink } from "react-router-dom";
import { useState } from "react";

import AiTutorSvg from "../../../public/svg/sidebar/AiTutor.svg";
import ExamPrepSvg from "../../../public/svg/sidebar/ExamPrep.svg";
import MyCourseSvg from "../../../public/svg/sidebar/MyCourse.svg";
import ExploreSvg from "../../../public/svg/sidebar/Explore.svg";
import LearnSvg from "../../../public/svg/sidebar/Learn.svg";
import TryTheAppSvg from "../../../public/svg/sidebar/TryTheApp.svg";
import StudyGuideSvg from "../../../public/svg/sidebar/StudyGuide.svg";
import TextbookSvg from "../../../public/svg/sidebar/Textbook.svg";
import FlashCardSvg from "../../../public/svg/sidebar/FlashCard.svg";

function Sidebar({ collapsed, setCollapsed }) {

  const menuItems = [
    { name: "My Course", path: "/", svg: <MyCourseSvg /> },
    { name: "Learn", path: "/learn", svg: <LearnSvg /> },
    { name: "Exam Prep", path: "/exam-prep", svg: <ExamPrepSvg /> },
    { name: "AI Tutor", path: "/ai-tutor", svg: <AiTutorSvg /> },
    { name: "Study Guides", path: "/study-guides", svg: <StudyGuideSvg /> },
    { name: "Textbook Solutions", path: "/textbook", svg: <TextbookSvg /> },
    { name: "Flashcards", path: "/flashcards", svg: <FlashCardSvg /> },
  ];

  const bottomItems = [
    { name: "Explore", path: "/explore", svg: <ExploreSvg /> },
    { name: "Try the app", path: "/try-app", svg: <TryTheAppSvg /> },
  ];

  return (
    <div
      className={`z-10 ${
        collapsed ? "w-16" : "w-50"
      } h-screen pt-16 bg-bg text-text flex flex-col justify-between border-r border-secondary py-4 transition-all duration-300 fixed overflow-visible`}
    >
      {/* Top */}
      <div className="space-y-2">
        {menuItems.map((item, index) => (
          <NavLink
            key={index}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center ${
                collapsed ? "justify-center" : "gap-3 px-3"
              } py-2 rounded-lg transition ${
                isActive ? "text-active" : "hover:text-active"
              }`
            }
          >
            <div className="w-5 h-5 flex items-center justify-center">
              {item.svg}
            </div>

            {!collapsed && (
              <span className="text-sm whitespace-nowrap">
                {item.name}
              </span>
            )}
          </NavLink>
        ))}
      </div>

      {/* Bottom */}
      <div className="space-y-2">
        {bottomItems.map((item, index) => (
          <NavLink
            key={index}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center ${
                collapsed ? "justify-center" : "gap-3 px-3"
              } py-2 rounded-lg transition ${
                isActive ? "text-active" : "hover:text-active"
              }`
            }
          >
            <div className="w-5 h-5 flex items-center justify-center">
              {item.svg}
            </div>

            {!collapsed && (
              <span className="text-sm whitespace-nowrap">
                {item.name}
              </span>
            )}
          </NavLink>
        ))}
      </div>

      {/* Toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute right-1 top-2/3 -translate-y-1/2 w-6 h-6 bg-accent text-white rounded-full flex items-center justify-center shadow z-30"
      >
        <span className={`transition-transform ${collapsed ? "rotate-180" : ""}`}>
          ❯
        </span>
      </button>
    </div>
  );
}

export default Sidebar;