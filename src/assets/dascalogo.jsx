// src/assets/dascalogo.jsx
import React from "react";

const DascaLogo = ({ className, style }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 400 400"
    className={className}
    style={style}
    fill="none"
    // This allows the logo to inherit the text color (White in Dark Mode)
    color="currentColor" 
  >
    {/* --- Atom Rings --- */}
    
    {/* Ring 1 (Cyan - Fixed Color) */}
    <ellipse cx="200" cy="180" rx="60" ry="140" stroke="#00C4CC" strokeWidth="4" transform="rotate(45 200 180)" />
    
    {/* Ring 2 (Cyan - Fixed Color) */}
    <ellipse cx="200" cy="180" rx="60" ry="140" stroke="#00C4CC" strokeWidth="4" transform="rotate(-45 200 180)" />
    
    {/* Ring 3 (Dynamic Color - Was Grey, now follows theme) */}
    <ellipse 
      cx="200" 
      cy="180" 
      rx="140" 
      ry="50" 
      stroke="currentColor" 
      strokeWidth="3" 
      opacity="0.8" 
    />

    {/* --- Lightbulb (Cyan - Fixed Color) --- */}
    <path
      d="M160 120 C 160 80, 240 80, 240 120 C 240 150, 220 170, 220 190 L 180 190 C 180 170, 160 150, 160 120 Z"
      stroke="#00C4CC"
      strokeWidth="5"
      fill="none"
    />
    
    {/* --- Lightbulb Base (Dark Grey - Visible on both backgrounds) --- */}
    <rect x="185" y="195" width="30" height="8" rx="2" fill="#555" />
    <rect x="185" y="206" width="30" height="8" rx="2" fill="#555" />
    <rect x="185" y="217" width="30" height="8" rx="2" fill="#555" />

    {/* --- Text: DASCA --- */}
    <text
      x="50%"
      y="310"
      textAnchor="middle"
      fill="currentColor"
      fontFamily="Arial, sans-serif"
      fontWeight="900"
      fontSize="80"
      letterSpacing="4"
    >
      DASCA
    </text>

    {/* --- Subtext: DATA SCIENCE ASSOCIATION --- */}
    <text
      x="50%"
      y="355"
      textAnchor="middle"
      fill="currentColor"
      fontFamily="Arial, sans-serif"
      fontWeight="bold"
      fontSize="26" 
      letterSpacing="2"
    >
      DATA SCIENCE ASSOCIATION
    </text>
  </svg>
);

export default DascaLogo;