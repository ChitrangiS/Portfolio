"use client";

import { motion } from "framer-motion";
import { Github, ExternalLink, ArrowRight } from "lucide-react";
import { projects } from "@/lib/data";
import { Project } from "@/lib/types";

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const reversed = index % 2 === 1;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
      className="card p-6 sm:p-8 lg:p-10"
    >
      <div className={`grid lg:grid-cols-[1fr_1.3fr] gap-8 ${reversed ? "lg:[direction:rtl]" : ""}`}>
        <div className="lg:[direction:ltr]">
          <div className="flex items-center justify-between mb-4">
            <span className="font-mono text-xs text-ink-600 uppercase tracking-widest">
              Featured Project 0{index + 1}
            </span>
            <div className="flex items-center gap-3">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.name} GitHub repository`}
                className="text-ink-500 hover:text-ink-100 transition-colors"
              >
                <Github size={18} />
              </a>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.name} live demo`}
                  className="text-ink-500 hover:text-ink-100 transition-colors"
                >
                  <ExternalLink size={18} />
                </a>
              )}
            </div>
          </div>

          <h3 className="text-2xl sm:text-3xl font-semibold text-ink-100 font-display">
            {project.name}
          </h3>
          <p className="text-accent-purple mt-1.5 text-sm">{project.tagline}</p>

          <p className="text-ink-300 leading-relaxed mt-5">{project.overview}</p>

          <div className="mt-6 rounded-lg border border-border bg-base-800/60 px-4 py-3 inline-flex items-baseline gap-2">
            <span className="font-mono text-xl text-accent-violet font-semibold">
              {project.metricValue}
            </span>
            <span className="text-xs text-ink-500 uppercase tracking-wide">
              {project.metricLabel}
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5 mt-6">
            {project.technologies.map((tech) => (
              <span key={tech} className="pill">
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="lg:[direction:ltr] space-y-5">
          <div>
            <h4 className="text-xs font-mono uppercase tracking-widest text-ink-600 mb-2">
              Problem
            </h4>
            <p className="text-sm text-ink-300 leading-relaxed">{project.problem}</p>
          </div>
          <div>
            <h4 className="text-xs font-mono uppercase tracking-widest text-ink-600 mb-2">
              Solution
            </h4>
            <p className="text-sm text-ink-300 leading-relaxed">{project.solution}</p>
          </div>
          <div>
            <h4 className="text-xs font-mono uppercase tracking-widest text-ink-600 mb-2">
              Architecture
            </h4>
            <p className="text-sm text-ink-300 leading-relaxed">
              {project.architecture}
            </p>
          </div>
          <div>
            <h4 className="text-xs font-mono uppercase tracking-widest text-ink-600 mb-2">
              Key Features
            </h4>
            <ul className="space-y-1.5">
              {project.features.map((f) => (
                <li
                  key={f}
                  className="text-sm text-ink-300 flex items-start gap-2"
                >
                  <ArrowRight
                    size={14}
                    className="text-accent-violet mt-1 shrink-0"
                  />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-24 sm:py-28">
      <div className="section-shell">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-eyebrow"
        >
          Featured Projects
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-4xl font-semibold text-ink-100 tracking-tight mb-12 max-w-2xl"
        >
          Systems I designed end to end
        </motion.h2>

        <div className="space-y-8">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
