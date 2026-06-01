import { useState, useEffect } from "react";
import { Outlet, useLocation } from "react-router";
import { Navbar } from "./components/Navbar";

export function Root() {
  const [darkMode, setDarkMode] = useState(true);
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      document.body.style.background = "#0f172a";
    } else {
      document.documentElement.classList.remove("dark");
      document.body.style.background = "#ffffff";
    }
  }, [darkMode]);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: darkMode ? "#0f172a" : "#ffffff",
        transition: "background 0.3s ease",
      }}
    >
      <Navbar darkMode={darkMode} toggleDarkMode={() => setDarkMode((d) => !d)} />
      <Outlet context={{ darkMode }} />
    </div>
  );
}
