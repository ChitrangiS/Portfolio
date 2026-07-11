"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Github, Linkedin, Mail, FileDown } from "lucide-react";
import { profile } from "@/lib/data";

// Deterministic pseudo-random intensity grid, reminiscent of a contribution
// graph, used purely as an ambient signature element (no fake data claims).
function ActivityGrid() {
  const cols = 18;
  const rows = 7;
  const cells = Array.from({ length: cols * rows }, (_, i) => {
    const seed = Math.sin(i * 12.9898) * 43758.5453;
    const frac = seed - Math.floor(seed);
    return frac;
  });

  const intensityClass = (v: number) => {
    if (v > 0.86) return "bg-accent-violet";
    if (v > 0.7) return "bg-accent-violet/60";
    if (v > 0.5) return "bg-accent-violet/30";
    if (v > 0.3) return "bg-base-700";
    return "bg-base-800";
  };

  return (
    <div
      className="grid grid-cols-[repeat(18,minmax(0,1fr))] gap-1"
      role="img"
      aria-label="Decorative activity graph representing consistent coding practice"
    >
      {cells.map((v, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0.4 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 + i * 0.004, duration: 0.3 }}
          className={`h-2.5 w-2.5 rounded-[2px] ${intensityClass(v)}`}
        />
      ))}
    </div>
  );
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden bg-grid-fade"
    >
      <div className="section-shell w-full pt-32 pb-20">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="section-eyebrow"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-signal-green animate-blink" />
          Available for Software Engineering internships
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-ink-100 max-w-3xl"
        >
          {profile.name}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12 }}
          className="mt-3 text-lg sm:text-xl text-accent-purple font-display font-medium"
        >
          {profile.subtitle}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.18 }}
          className="mt-6 max-w-2xl text-base sm:text-lg text-ink-300 leading-relaxed"
        >
          {profile.heroDescription}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.24 }}
          className="mt-9 flex flex-wrap items-center gap-3"
        >
          <a href={profile.resumeUrl} className="btn-primary" download>
            <FileDown size={16} />
            Resume
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            <Github size={16} />
            GitHub
          </a>
          <a href="#contact" className="btn-secondary">
            <Mail size={16} />
            Contact
            <ArrowUpRight size={14} />
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-8 flex items-center gap-4"
        >
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="text-ink-500 hover:text-ink-100 transition-colors"
          >
            <Github size={20} />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="text-ink-500 hover:text-ink-100 transition-colors"
          >
            <Linkedin size={20} />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Send an email"
            className="text-ink-500 hover:text-ink-100 transition-colors"
          >
            <Mail size={20} />
          </a>
        </motion.div>

        <div className="mt-16 hidden sm:block">
          <p className="font-mono text-xs text-ink-600 mb-3 uppercase tracking-widest">
            Building in public
          </p>
          <ActivityGrid />
        </div>
      </div>
    </section>
  );
}
