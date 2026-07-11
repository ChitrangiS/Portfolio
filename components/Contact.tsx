"use client";

import { motion } from "framer-motion";
import { Mail, Github, Linkedin, ArrowUpRight } from "lucide-react";
import { profile } from "@/lib/data";

export default function Contact() {
  return (
    <section id="contact" className="py-24 sm:py-28 bg-base-900/40">
      <div className="section-shell">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="card p-8 sm:p-14 text-center max-w-3xl mx-auto"
        >
          <p className="section-eyebrow justify-center">Contact</p>
          <h2 className="text-3xl sm:text-4xl font-semibold text-ink-100 tracking-tight">
            Let&apos;s build something together
          </h2>
          <p className="text-ink-300 mt-4 max-w-xl mx-auto leading-relaxed">
            I&apos;m actively looking for Software Engineering internships. If
            my background fits a role you&apos;re hiring for, I&apos;d love to
            talk.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a href={`mailto:${profile.email}`} className="btn-primary">
              <Mail size={16} />
              {profile.email}
            </a>
          </div>

          <div className="mt-8 flex items-center justify-center gap-6">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-ink-400 hover:text-ink-100 transition-colors"
            >
              <Github size={16} /> GitHub <ArrowUpRight size={12} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-ink-400 hover:text-ink-100 transition-colors"
            >
              <Linkedin size={16} /> LinkedIn <ArrowUpRight size={12} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
