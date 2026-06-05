import CustomCursor from "@/components/CustomCursor";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <div className="relative min-h-screen text-text-primary selection:bg-accent-primary/20 selection:text-accent-primary overflow-x-hidden font-sans">
      {/* Background HUD Grid, Data Stream & Scanning overlay */}
      <div className="bg-grid-system" />
      <div className="data-stream-overlay" />
      <div className="scanline" />

      {/* Custom Crosshair HUD Cursor */}
      <CustomCursor />

      {/* Header Navigation */}
      <header className="fixed top-0 left-0 w-full z-50 px-6 py-6 md:px-16 flex justify-between items-center bg-transparent backdrop-blur-[2px]">
        <div className="font-mono text-xs text-accent-primary tracking-widest font-bold select-none">
          [AFID_DEV_CORE_v2.0]
        </div>
        <nav className="hidden sm:flex gap-8 font-mono text-[11px]">
          <a href="#about" className="text-text-muted hover:text-accent-primary transition-colors">
            [ABOUT]
          </a>
          <a href="#projects" className="text-text-muted hover:text-accent-primary transition-colors">
            [PROJECTS]
          </a>
          <a href="#contact" className="text-text-muted hover:text-accent-primary transition-colors">
            [CONTACT]
          </a>
        </nav>
      </header>

      {/* Main Portofolio Sections */}
      <main className="flex flex-col">
        <Hero />
        
        {/* Diagonal laser divider separating Hero and About */}
        <div className="slash-divider" />
        
        <About />
        
        {/* Diagonal red laser divider separating About and Projects */}
        <div className="slash-divider red-accent" />
        
        <Projects />
        
        {/* Diagonal laser divider separating Projects and Contact */}
        <div className="slash-divider" />
        
        <Contact />
      </main>

      {/* Footer System Telemetry */}
      <footer className="border-t border-card-border bg-black/40 py-8 px-6 md:px-16 flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left z-10">
        <div className="font-mono text-[10px] text-text-muted select-none">
          // SYS_ALERT: SECURE_SOCKET_ESTABLISHED
        </div>
        <p className="font-mono text-[10px] text-text-muted">
          © 2026 MUHAMMAD AFID. OVERRIDING HEALTHCARE SYSTEM.
        </p>
      </footer>
    </div>
  );
}
