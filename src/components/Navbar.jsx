"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import DascaLogo from "@/assets/dascalogo";

const Navbar = ({ isDarkMode }) => {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Handle Scroll Effect
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // --- Design Tokens & Classes ---
  const navClasses = {
    pillContainer: `fixed top-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] rounded-full px-10 py-3.5 border flex items-center gap-10 ${
      isScrolled
        ? isDarkMode
          ? "bg-[#030712]/60 backdrop-blur-xl backdrop-saturate-150 border-white/10 shadow-2xl shadow-black/50"
          : "bg-white/60 backdrop-blur-xl backdrop-saturate-150 border-black/5 shadow-lg shadow-gray-200/50"
        : isDarkMode
          ? "bg-black/30 backdrop-blur-md border-white/5 shadow-xl"
          : "bg-white/40 backdrop-blur-md border-white/20 shadow-sm"
    }`,

    linkBase:
      "relative px-3 py-2 rounded-full text-base font-medium transition-all duration-300 flex items-center gap-1 group overflow-hidden",
    linkInactive: isDarkMode
      ? "text-gray-300 hover:text-white hover:bg-white/10"
      : "text-gray-700 hover:text-black hover:bg-black/5",
    linkActive: isDarkMode
      ? "text-white bg-white/10 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1)] ring-1 ring-white/20"
      : "text-black bg-black/5 shadow-inner font-semibold",
  };

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About Us" },
    { path: "/events", label: "Events" },
  ];

  return (
    <>
      {/* ================= LOGO ================= */}
      <Link
        href="/"
        className={`fixed z-50 transition-all duration-500 hover:scale-105 ${
          isScrolled ? "top-2 left-6 md:left-10" : "top-4 left-6 md:left-16"
        } ${isDarkMode ? "text-white" : "text-black"}`}
        aria-label="DASCA Home"
      >
        <DascaLogo
          className={`w-auto transition-all duration-500 drop-shadow-lg ${
            isScrolled ? "h-16 md:h-20" : "h-20 md:h-36"
          }`}
        />
      </Link>

      {/* ================= NAV PILL ================= */}
      <nav className={navClasses.pillContainer}>
        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = pathname === link.path;
            return (
              <Link
                key={link.label}
                href={link.path}
                className={`${navClasses.linkBase} ${
                  isActive
                    ? navClasses.linkActive
                    : navClasses.linkInactive
                }`}
              >
                <span className="relative z-10">{link.label}</span>
                <span
                  className={`absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-blue-500 to-transparent transition-transform duration-300 ${
                    isActive ? "scale-x-100 opacity-50" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            );
          })}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <Link
            href="/join"
            className={`hidden lg:flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-bold uppercase tracking-wide transition-all duration-300 border ${
              isDarkMode
                ? "bg-white text-black hover:bg-gray-200 hover:scale-105"
                : "bg-black text-white hover:bg-gray-800 hover:scale-105"
            }`}
          >
            Join
          </Link>

          {/* Mobile Hamburger */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`p-2 transition-transform duration-300 rounded-full ${
                isDarkMode
                  ? "text-white hover:bg-white/10"
                  : "text-black hover:bg-black/5"
              } ${isMobileMenuOpen ? "rotate-90" : ""}`}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* ================= MOBILE MENU ================= */}
      <div
        className={`fixed inset-0 flex flex-col items-center justify-center space-y-8 transition-all duration-500 backdrop-blur-3xl ${
          isDarkMode
            ? "bg-black/90 supports-[backdrop-filter]:bg-black/60"
            : "bg-white/95 supports-[backdrop-filter]:bg-white/80"
        } ${
          isMobileMenuOpen
            ? "translate-x-0 opacity-100"
            : "translate-x-full opacity-0 pointer-events-none"
        }`}
        style={{ zIndex: 40 }}
      >
        {navLinks.map((link, index) => {
          const isActive = pathname === link.path;
          return (
            <Link
              key={link.label}
              href={link.path}
              onClick={() => setIsMobileMenuOpen(false)}
              style={{ transitionDelay: `${index * 50}ms` }}
              className={`text-4xl font-bold transition-all ${
                isActive
                  ? "text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400"
                  : isDarkMode
                    ? "text-gray-400 hover:text-white"
                    : "text-gray-500 hover:text-black"
              }`}
            >
              {link.label}
            </Link>
          );
        })}

        <Link
          href="/join"
          onClick={() => setIsMobileMenuOpen(false)}
          className={`mt-8 px-10 py-4 rounded-full text-xl font-bold ${
            isDarkMode ? "bg-white text-black" : "bg-black text-white"
          }`}
        >
          Join Community
        </Link>
      </div>
    </>
  );
};

export default Navbar;
import React from "react";