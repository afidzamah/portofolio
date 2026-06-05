"use client";
import React from "react";
import StatItem from "./StatItem";

export default function About() {
  return (
    <section id="about" className="relative py-24 px-6 md:px-16 max-w-7xl mx-auto w-full z-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Section Title */}
        <div className="lg:col-span-4">
          <h2 className="font-mono text-accent-primary text-sm sm:text-base tracking-[0.2em] mb-4">
            // ABOUT
          </h2>
          <div className="font-display text-4xl sm:text-5xl md:text-6xl text-text-primary tracking-tight leading-none uppercase select-none">
            HEALTHCARE <br/>
            IT DISRUPTOR
          </div>
        </div>

        {/* Bio Paragraph */}
        <div className="lg:col-span-8 space-y-6">
          <p className="font-sans text-text-primary text-lg sm:text-xl leading-relaxed font-light">
            10 years embedded in Indonesia's healthcare system — from Type C clinics to Type A hospitals. 
            Specialized in Electronic Medical Record (EMR) and Hospital Information System (HIS) implementation, 
            now building AI-powered tools that bridge clinical workflows and modern technology.
          </p>
          <p className="font-mono text-text-muted text-xs sm:text-sm leading-relaxed">
            /* Overriding traditional paper-based workflows. Bridging patient care, data security, 
            and algorithmic insights to build seamless medical portals. */
          </p>
        </div>
      </div>

      {/* Stats Readout Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16 w-full">
        <StatItem
          target="10+"
          label="Years Experience"
          isNumber={true}
          maxNum={10}
        />
        <StatItem
          target="Type A–C"
          label="Hospital Coverage"
        />
        <StatItem
          target="EMR / HIS"
          label="Core Expertise"
        />
        <StatItem
          target="AI-Powered"
          label="Current Focus"
        />
      </div>
    </section>
  );
}
