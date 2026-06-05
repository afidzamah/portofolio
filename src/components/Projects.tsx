"use client";
import React from "react";

interface Project {
  id: string;
  name: string;
  url: string;
  desc: string;
  stack: string[];
  status: "LIVE" | "COMING_SOON";
}

export default function Projects() {
  const projectsList: Project[] = [
    {
      id: "SYS_001",
      name: "Klinik HNZ",
      url: "https://project-klinik-hnz.vercel.app/",
      desc: "Integrated clinical management portal featuring quick workstation access (admissions, triage, SOAP diagnostics, e-prescribing, and kiosk queues). Built for high-throughput healthcare environments.",
      stack: ["HTML", "Vanilla CSS", "JS", "NextJS", "Supabase"],
      status: "LIVE",
    },
    {
      id: "SYS_002",
      name: "Tales of Baby",
      url: "https://talesofbaby.netlify.app/",
      desc: "An AI-powered generator translating children growth milestones into moral, narrative-driven bedtime stories. Built for personalized parenting experiences.",
      stack: ["React", "CSS Modules", "Claude API", "Netlify"],
      status: "LIVE",
    },
    {
      id: "SYS_003",
      name: "Baby Monitor",
      url: "http://baby-monitor-one.vercel.app/",
      desc: "Real-time infant monitoring analytics dashboard designed for charting physiological metrics, tracking milestones, and automated pediatric immunization schedules.",
      stack: ["NextJS", "CSS Modules", "ChartJS", "PWA"],
      status: "LIVE",
    },
    {
      id: "SYS_004",
      name: "TeamSphere v2",
      url: "#",
      desc: "Centralized operational commander console for engineering teams. Features active worker check-ins, automated payload triggers, and resource distribution mapping.",
      stack: ["React", "TailwindCSS", "Node.js", "WebSockets"],
      status: "COMING_SOON",
    },
  ];

  return (
    <section id="projects" className="relative py-24 px-6 md:px-16 max-w-7xl mx-auto w-full z-10">
      {/* Title */}
      <div className="mb-16">
        <h2 className="font-mono text-accent-primary text-sm sm:text-base tracking-[0.2em] mb-4">
          // PROJECTS
        </h2>
        <div className="font-display text-4xl sm:text-5xl md:text-6xl text-text-primary tracking-tight leading-none uppercase select-none">
          SYSTEM COMPONENT LOG
        </div>
      </div>

      {/* Asymmetric Cards Grid */}
      <div className="projects-grid grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-stretch">
        {projectsList.map((project) => (
          <div
            key={project.id}
            className="project-card flex flex-col justify-between p-6 sm:p-8 bg-card-bg relative"
          >
            {/* Top Bar HUD readout */}
            <div className="flex justify-between items-center border-b border-card-border pb-4 mb-6">
              <span className="font-mono text-xs text-text-muted">
                MOD_ID: {project.id}
              </span>
              <div className="flex items-center gap-2">
                <span
                  className={`alert-pulse ${
                    project.status === "COMING_SOON" ? "red" : ""
                  }`}
                />
                <span className="font-mono text-[10px] tracking-widest text-text-primary uppercase">
                  {project.status === "COMING_SOON" ? "STANDBY" : "ONLINE"}
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 flex flex-col justify-between">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-text-primary font-sans mb-3">
                  {project.name}
                </h3>
                <p className="text-text-muted text-sm sm:text-base leading-relaxed mb-6 font-sans">
                  {project.desc}
                </p>
              </div>

              {/* Tech Stack Chips & Action Link */}
              <div>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[9px] text-accent-primary border border-accent-primary/20 px-2 py-0.5"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="border-t border-card-border pt-4">
                  {project.status === "COMING_SOON" ? (
                    <span className="font-mono text-xs text-text-muted cursor-not-allowed">
                      [SYS_LOCKED]
                    </span>
                  ) : (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs text-accent-primary hover:text-text-primary transition-colors flex items-center gap-1 group"
                    >
                      [LAUNCH_MODULE]
                      <span className="group-hover:translate-x-1 transition-transform inline-block">
                        →
                      </span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
