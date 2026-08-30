import { useEffect, useState } from "react";
import Home from "./pages/Home/Home";
import Navbar from "./components/layout/Navbar";

function App() {
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white relative overflow-x-hidden scroll-smooth">
      {/* CINEMATIC BACKGROUND SYSTEM */}
      <div className="fixed inset-0 -z-50 pointer-events-none">
        {/* primary glow */}
        <div className="absolute -top-40 left-1/2 w-[900px] h-[900px] -translate-x-1/2 bg-purple-600/15 blur-[140px]" />

        {/* secondary glow */}
        <div className="absolute bottom-[-300px] right-[-200px] w-[700px] h-[700px] bg-blue-600/10 blur-[140px]" />

        {/* grid */}
        <div className="absolute inset-0 bg-grid-white/[0.03]" />

        {/* vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/80" />
      </div>

      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <Home />
    </div>
  );
}

export default App;
