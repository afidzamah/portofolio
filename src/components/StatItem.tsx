"use client";
import React, { useEffect, useState, useRef } from "react";

interface StatItemProps {
  target: string;
  label: string;
  isNumber?: boolean;
  maxNum?: number;
}

export default function StatItem({ target, label, isNumber, maxNum }: StatItemProps) {
  const [displayValue, setDisplayValue] = useState("");
  const [hasAnimated, setHasAnimated] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          if (isNumber && maxNum) {
            animateNumber(maxNum);
          } else {
            animateScramble(target);
          }
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      if (elementRef.current) {
        observer.unobserve(elementRef.current);
      }
    };
  }, [hasAnimated, isNumber, maxNum, target]);

  const animateNumber = (num: number) => {
    let current = 0;
    const duration = 1200; // ms
    const stepTime = Math.max(Math.floor(duration / num), 20);
    const timer = setInterval(() => {
      current += 1;
      setDisplayValue(`${current}+`);
      if (current >= num) {
        clearInterval(timer);
        setDisplayValue(target);
      }
    }, stepTime);
  };

  const animateScramble = (finalStr: string) => {
    const chars = "01X_*/\\#@$[]!?-+";
    let iterations = 0;
    const interval = setInterval(() => {
      setDisplayValue(
        finalStr
          .split("")
          .map((char, index) => {
            if (char === " ") return " ";
            if (index < iterations) {
              return finalStr[index];
            }
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join("")
      );

      if (iterations >= finalStr.length) {
        clearInterval(interval);
        setDisplayValue(finalStr);
      }
      iterations += 0.35; // Speed of resolving
    }, 35);
  };

  return (
    <div
      ref={elementRef}
      className="stat-block p-6 bg-card-bg relative overflow-hidden flex flex-col items-center justify-center text-center w-full min-h-[120px]"
    >
      {/* HUD corner borders */}
      <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-accent-primary" />
      <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-accent-primary" />
      <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-accent-primary" />
      <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-accent-primary" />
      
      <span className="stat-number text-3xl sm:text-4xl md:text-5xl font-display text-accent-primary tracking-tight">
        {displayValue || "..."}
      </span>
      <span className="stat-label text-[10px] font-mono text-text-muted mt-3 uppercase tracking-wider">
        {label}
      </span>
    </div>
  );
}
