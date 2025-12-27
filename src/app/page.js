"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";

export default function HomePage() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  // 1️⃣ Load theme from localStorage on FIRST load
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
      setIsDarkMode(true);
    } else {
      setIsDarkMode(false);
    }

    setIsMounted(true);
  }, []);

  // 2️⃣ Save theme whenever it changes
  useEffect(() => {
    if (!isMounted) return;

    localStorage.setItem("theme", isDarkMode ? "dark" : "light");

    // Optional but recommended: add class to <html>
    document.documentElement.classList.toggle("dark", isDarkMode);
  }, [isDarkMode, isMounted]);

  const toggleTheme = () => setIsDarkMode((prev) => !prev);

  // 3️⃣ Prevent hydration mismatch
  if (!isMounted) return null;

  return (
    <>
      <Navbar isDarkMode={isDarkMode} />
      <HeroSection
        isDarkMode={isDarkMode}
        toggleTheme={toggleTheme}
      />
    </>
  );
}
