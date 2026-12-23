import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Footer from "./components/Footer";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import About from "./pages/About";
import Contact from "./pages/Contact";

function App() {
  // Read the saved theme once, when the app first loads. Default: dark.
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "dark");

  // Runs whenever `theme` changes
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");

   return (
  <div className="flex min-h-screen flex-col">
    <Navbar theme={theme} toggleTheme={toggleTheme} />

    <main className="flex-1">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </main>

    <Footer />
  </div>
);
}

export default App;