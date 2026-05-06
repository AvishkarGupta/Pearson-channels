import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Sidebar from "./components/SideBar/Sidebar";
import { routes } from "./route.jsx";
import { useState } from "react";
import Footer from "./components/Footer/index.jsx";

function App() {
  const [collapsed, setCollapsed] = useState(false);
  return (
    <BrowserRouter>
      <Navbar />

      <div className="flex">
        <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />

        {/* Main Content */}
        <div className={`z-10 transition-all duration-300 ${
        collapsed ? "ml-16" : "ml-50"
      } flex-1 bg-main pt-9.5 md:pt-9.5 overflow-hidden h-full`}>
          <Routes>
            {routes.map((route, index) => (
              <Route key={index} path={route.path} element={route.element} />
            ))}
          </Routes>
          <Footer />
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;