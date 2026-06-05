"use client";
import React from "react";

export default function Contact() {
  return (
    <section id="contact" className="relative py-24 px-6 md:px-16 max-w-7xl mx-auto w-full z-10">
      <div className="flex flex-col items-center justify-center text-center">
        {/* Title */}
        <h2 className="font-mono text-accent-primary text-sm sm:text-base tracking-[0.2em] mb-4">
          // CONTACT
        </h2>
        <div className="font-display text-4xl sm:text-5xl md:text-6xl text-text-primary tracking-tight leading-none uppercase select-none mb-6">
          CONNECT WITH HOST
        </div>

        <p className="font-sans text-text-muted text-base sm:text-lg max-w-md mb-12">
          Let's build something that matters. System override is active. Input secure transmission.
        </p>

        {/* Social Icons Row */}
        <div className="flex justify-center items-center gap-6 mb-12">
          {/* Email */}
          <a
            href="mailto:contact@afid.dev"
            className="w-12 h-12 border border-card-border bg-card-bg flex items-center justify-center text-text-primary hover:border-accent-primary hover:text-accent-primary transition-all duration-300 hover:shadow-[0_0_15px_rgba(0,255,157,0.15)] group"
            title="Email Connection"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="group-hover:scale-110 transition-transform"
            >
              <rect width="20" height="16" x="2" y="4" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
          </a>

          {/* GitHub */}
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 border border-card-border bg-card-bg flex items-center justify-center text-text-primary hover:border-accent-primary hover:text-accent-primary transition-all duration-300 hover:shadow-[0_0_15px_rgba(0,255,157,0.15)] group"
            title="GitHub Node"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="group-hover:scale-110 transition-transform"
            >
              <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
              <path d="M9 18c-4.51 2-5-2-7-2" />
            </svg>
          </a>

          {/* LinkedIn */}
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 border border-card-border bg-card-bg flex items-center justify-center text-text-primary hover:border-accent-primary hover:text-accent-primary transition-all duration-300 hover:shadow-[0_0_15px_rgba(0,255,157,0.15)] group"
            title="LinkedIn Node"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="group-hover:scale-110 transition-transform"
            >
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
              <rect width="4" height="12" x="2" y="9" />
              <circle cx="4" cy="4" r="2" />
            </svg>
          </a>

          {/* Instagram */}
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 border border-card-border bg-card-bg flex items-center justify-center text-text-primary hover:border-accent-primary hover:text-accent-primary transition-all duration-300 hover:shadow-[0_0_15px_rgba(0,255,157,0.15)] group"
            title="Instagram Feed"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="group-hover:scale-110 transition-transform"
            >
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
            </svg>
          </a>
        </div>

        {/* Console simulation command input */}
        <div className="w-full max-w-lg border border-card-border bg-black/60 p-4 font-mono text-left relative overflow-hidden select-none">
          <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-accent-secondary" />
          <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-accent-secondary" />
          <p className="text-accent-secondary text-[10px] mb-2">// SECURITY PROTOCOL ACTIVE</p>
          <div className="flex gap-2 items-center text-xs text-text-primary">
            <span className="text-accent-primary">$</span>
            <span>ping -c 4 afid.healthcare.it</span>
          </div>
          <div className="text-[10px] text-text-muted mt-2 space-y-1">
            <p>64 bytes from afid.healthcare.it: icmp_seq=1 ttl=64 time=0.042 ms</p>
            <p>64 bytes from afid.healthcare.it: icmp_seq=2 ttl=64 time=0.038 ms</p>
            <p>Connection established. System Override verified.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
