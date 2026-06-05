"use client";
import React from "react";

export default function Hero() {
  const name = "MUHAMMAD AFID";

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex flex-col justify-center px-6 md:px-16 overflow-hidden pt-20">
      {/* Decorative vertical coordinates / system telemetry */}
      <div className="absolute top-24 left-6 md:left-16 font-mono text-[9px] text-text-muted hidden sm:block pointer-events-none">
        <p>SYS_STATUS: RUNNING</p>
        <p>SEC_OVERRIDE: ACTIVE</p>
        <p>LOC: 07° 58' S / 112° 37' E</p>
      </div>

      <div className="absolute top-24 right-6 md:right-16 font-mono text-[9px] text-text-muted hidden sm:block text-right pointer-events-none">
        <p>DEPT: HEALTHCARE IT</p>
        <p>EST: 2016 // IND</p>
        <p>VER: V2.0.0_NEXT</p>
      </div>

      <div className="max-w-7xl mx-auto w-full z-10 flex flex-col justify-center items-start">
        {/* Monospace Subtitle */}
        <p className="font-mono text-accent-primary text-xs sm:text-sm md:text-base tracking-[0.2em] mb-4 uppercase">
          // FULL-STACK DEVELOPER × HEALTHCARE IT × AI
        </p>

        {/* Huge Bleeding Name */}
        <h1 className="hero-name font-display text-7xl sm:text-8xl md:text-9xl lg:text-[11rem] leading-none tracking-tighter text-text-primary select-none w-full max-w-none text-left mb-8 md:-mr-32">
          {name.split("").map((char, index) => (
            <span
              key={index}
              style={{ "--char-index": index } as React.CSSProperties}
            >
              {char === " " ? "\u00A0" : char}
            </span>
          ))}
        </h1>

        {/* Hero CTA buttons */}
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 mt-4 w-full sm:w-auto">
          <a
            href="#projects"
            onClick={(e) => handleScroll(e, "projects")}
            className="btn-system text-center sm:text-left flex items-center justify-center"
          >
            [VIEW PROJECTS]
          </a>
          <a
            href="#contact"
            onClick={(e) => handleScroll(e, "contact")}
            className="btn-system text-center sm:text-left flex items-center justify-center border-accent-muted text-text-primary hover:border-accent-primary"
            style={{ borderColor: "var(--card-border)" }}
          >
            [GET IN TOUCH]
          </a>
        </div>

        {/* ECG SVG Line */}
        <div className="w-full mt-16 max-w-5xl opacity-40">
          <svg
            viewBox="0 0 800 100"
            className="w-full h-12 md:h-16"
            preserveAspectRatio="none"
          >
            <path
              d="M0 50 L350 50 L358 40 L366 60 L374 15 L382 85 L390 50 L398 50 L404 45 L410 55 L416 50 L800 50"
              fill="none"
              stroke="var(--accent-primary)"
              strokeWidth="1.5"
            />
          </svg>
          <div className="flex justify-between font-mono text-[8px] text-text-muted px-2 mt-1">
            <span>ECG_MONITOR_01 // 60 BPM</span>
            <span>SYSTEM OVERRIDE DETECTED</span>
          </div>
        </div>
      </div>
    </section>
  );
}
