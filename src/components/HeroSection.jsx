"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Sun, Moon } from "lucide-react";

const HeroSection = ({ isDarkMode, toggleTheme }) => {
  const canvasRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  // --- 1. Enhanced Theme Configuration ---
  const themes = {
    light: {
      background: "#ffffff",
      particleColor: "rgba(0, 0, 0, 0.4)",
      lineColor: "37, 99, 235",
      pulseColor: "#2563EB",
      textMain: "text-gray-900",
      textSub: "text-gray-600",
      gradient: "from-blue-600 to-gray-900",
      overlay: "from-white/60 via-transparent to-white/90",
      buttonSecondary:
        "border-gray-300 text-gray-600 hover:border-blue-600 hover:text-blue-600",
      badge: "border-blue-600/20 bg-blue-50 text-blue-600",
    },
    dark: {
      background: "#030712",
      particleColor: "rgba(255, 255, 255, 0.3)",
      lineColor: "59, 130, 246",
      pulseColor: "#00C4CC",
      textMain: "text-white",
      textSub: "text-gray-400",
      gradient: "from-blue-400 to-cyan-300",
      overlay: "from-black/40 via-transparent to-black/90",
      buttonSecondary:
        "border-gray-700 text-gray-300 hover:border-cyan-400 hover:text-cyan-400",
      badge: "border-cyan-500/30 bg-cyan-900/10 text-cyan-400",
    },
  };

  const currentTheme = isDarkMode ? themes.dark : themes.light;

  // --- 2. Canvas Logic ---
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let animationFrameId;
    let w, h;
    let particles = [];
    let pulses = [];
    const mouse = { x: null, y: null };

    const isMobile = window.innerWidth < 768;
    const particleCount = isMobile ? 45 : 85;
    const connectionDistance = isMobile ? 100 : 150;
    const pulseChance = 0.003;

    const handleResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      initParticles();
    };

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    class Particle {
      constructor() {
        this.x = Math.random() * w;
        this.y = Math.random() * h;
        this.vx = (Math.random() - 0.5) * 0.8;
        this.vy = (Math.random() - 0.5) * 0.8;
        this.size = Math.random() * 2 + 1;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;
        if (this.x < 0 || this.x > w) this.vx *= -1;
        if (this.y < 0 || this.y > h) this.vy *= -1;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = currentTheme.particleColor;
        ctx.fill();
      }
    }

    class Pulse {
      constructor(p1, p2) {
        this.p1 = p1;
        this.p2 = p2;
        this.progress = 0;
        this.speed = 0.04;
        this.dead = false;
      }

      update() {
        this.progress += this.speed;
        if (this.progress >= 1) this.dead = true;
      }

      draw() {
        const x = this.p1.x + (this.p2.x - this.p1.x) * this.progress;
        const y = this.p1.y + (this.p2.y - this.p1.y) * this.progress;

        ctx.beginPath();
        ctx.arc(x, y, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = currentTheme.pulseColor;

        if (isDarkMode) {
          ctx.shadowBlur = 10;
          ctx.shadowColor = currentTheme.pulseColor;
        }

        ctx.fill();
        ctx.shadowBlur = 0;
      }
    }

    const initParticles = () => {
      particles = [];
      pulses = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, w, h);

      particles.forEach((p, index) => {
        p.update();
        p.draw();

        for (let j = index + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y);

          if (dist < connectionDistance) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(${currentTheme.lineColor}, ${
              1 - dist / connectionDistance
            })`;
            ctx.lineWidth = 1;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();

            if (Math.random() < pulseChance) {
              pulses.push(new Pulse(p, p2));
            }
          }
        }

        if (mouse.x != null) {
          const distMouse = Math.hypot(p.x - mouse.x, p.y - mouse.y);
          if (distMouse < 200) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(${currentTheme.lineColor}, ${
              1 - distMouse / 200
            })`;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
      });

      for (let i = pulses.length - 1; i >= 0; i--) {
        const pulse = pulses[i];
        const dist = Math.hypot(
          pulse.p1.x - pulse.p2.x,
          pulse.p1.y - pulse.p2.y
        );

        if (dist > connectionDistance || pulse.dead) {
          pulses.splice(i, 1);
        } else {
          pulse.update();
          pulse.draw();
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    canvas.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mouseleave", handleMouseLeave);
    animate();

    return () => {
      window.removeEventListener("resize", handleResize);
      canvas.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isDarkMode]);

  // --- 3. Render ---
  return (
    <div
      className={`relative w-full h-screen overflow-hidden flex flex-col items-center justify-center transition-colors duration-500 ${
        isDarkMode ? "bg-[#030712]" : "bg-white"
      }`}
    >
      {/* Theme Toggle */}
      <div className="absolute top-6 right-6 z-50">
        <button
          onClick={toggleTheme}
          className={`p-3 rounded-full shadow-lg transition-all hover:scale-110 ${
            isDarkMode
              ? "bg-gray-800/80 text-yellow-400 border border-gray-700"
              : "bg-white/80 text-gray-600 border border-gray-200"
          }`}
        >
          {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </div>

      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full z-0"
      />

      <div
        className={`absolute inset-0 z-0 pointer-events-none ${currentTheme.overlay}`}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-6">
        <h1
          className={`text-5xl md:text-7xl font-extrabold mb-6 ${currentTheme.textMain}`}
        >
          Unlocking the Power of <br />
          <span
            className={`text-transparent bg-clip-text bg-gradient-to-r ${currentTheme.gradient}`}
          >
            Data Intelligence
          </span>
        </h1>

        <p
          className={`max-w-2xl mx-auto mb-10 text-lg ${currentTheme.textSub}`}
        >
          Welcome to <b>DASCA</b> — the official Data Science Association of
          Ramdeobaba University.
        </p>

        <button
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="px-8 py-4 bg-blue-600 text-white rounded-full flex items-center gap-3 mx-auto"
        >
          Join the Community
          <ArrowRight
            className={`transition-transform ${
              isHovered ? "translate-x-1" : ""
            }`}
          />
        </button>
      </div>

      <div className="absolute bottom-10 animate-bounce z-10">
        <ChevronDown className="text-gray-400" />
      </div>
    </div>
  );
};

export default HeroSection;
