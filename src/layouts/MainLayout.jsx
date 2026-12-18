import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/common/Sidebar";
import Header from "../components/common/Header";
import "./MainLayout.css";

function MainLayout() {
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem("tally-theme") === "dark"
  );

  const toggleTheme = () => {
    setDarkMode((currentMode) => {
      const nextMode = !currentMode;
      localStorage.setItem("tally-theme", nextMode ? "dark" : "light");
      return nextMode;
    });
  };

  return (
    <div className={`app-layout ${darkMode ? "dark-mode" : ""}`}>
      <Sidebar />

      <div className="main-content">
        <Header
          darkMode={darkMode}
          onToggleTheme={toggleTheme}
        />

        <main className="page-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default MainLayout;