import MyCourse from "./pages/MyCourses/index";
import Learn from "./pages/Learn";
import ExamPrep from "./pages/ExamPrep";
import AiTutor from "./pages/AiTutor";
import StudyGuides from "./pages/StudyGuides";
import Textbook from "./pages/Textbook";
import Flashcards from "./pages/Flashcards";
import Explore from "./pages/Explore";
import TryApp from "./pages/TryApp";

export const routes = [
  { path: "/", element: <MyCourse />, name: "My Course" },
  { path: "/learn", element: <Learn />, name: "Learn" },
  { path: "/exam-prep", element: <ExamPrep />, name: "Exam Prep" },
  { path: "/ai-tutor", element: <AiTutor />, name: "AI Tutor" },
  { path: "/study-guides", element: <StudyGuides />, name: "Study Guides" },
  { path: "/textbook", element: <Textbook />, name: "Textbook Solutions" },
  { path: "/flashcards", element: <Flashcards />, name: "Flashcards" },
  { path: "/explore", element: <Explore />, name: "Explore" },
  { path: "/try-app", element: <TryApp />, name: "Try the app" },
];