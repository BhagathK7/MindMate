import React from "react";
import { Moon, Sun } from "lucide-react";

const ThemeToggle = ({ darkMode, setDarkMode }) => {
  return (
    <div className="fixed bottom-6 right-6 z-50">
      <button
        onClick={() => setDarkMode(!darkMode)}
        className="bg-[#a3c3a0] p-3 rounded-full shadow-md transition hover:scale-110"
      >
        {darkMode ? <Sun size={20} /> : <Moon size={20} />}
      </button>
    </div>
  );
};

export default ThemeToggle;
