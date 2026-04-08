import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const NavBar = () => {
  const [isDark, setIsDark] = useState(() => {
    return (
      localStorage.getItem("theme") === "dark" ||
      (!localStorage.getItem("theme") &&
        window.matchMedia("(prefers-color-scheme: dark)").matches)
    );
  });
  useEffect(() => {
    const root = window.document.documentElement;
    if (isDark) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);
  return (
    <div className="flex justify-between items-center px-4 sm:px-6 py-3 w-full max-w-7xl mx-auto bg-transparent">
      <div className="flex items-center">
        <Link to="/" viewTransition className="transition-all">
          <img
            src="/KH.svg"
            alt="Khepri Logo"
            className="w-12 h-8 sm:w-16 sm:h-12 object-contain dark:invert transition-all"
          />
        </Link>
      </div>
      {/* Dark Button */}
      <button
        onClick={() => setIsDark(!isDark)}
        aria-label="Toggle Dark Mode"
        className="bg-primary hover:bg-primary/90 text-white rounded-md p-2 sm:p-2.5 cursor-pointer transition-all active:scale-95 shadow-sm flex items-center justify-center"
      >
        {isDark ? (
          <Sun className="w-5 h-5 text-secondary" />
        ) : (
          <Moon className="w-5 h-5 text-white" />
        )}
      </button>
    </div>
  );
};

export default NavBar;
