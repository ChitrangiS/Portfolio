"use client";

import { motion } from "framer-motion";
import { Code2, Layers, Brain, GitBranch } from "lucide-react";
import { profile, education } from "@/lib/data";

const pillars = [
  {
    icon: Code2,
    label: "Software Engineering",
    detail: "Clean architecture, DSA, and OOP fundamentals",
  },
  {
    icon: Layers,
    label: "Full Stack Development",
    detail: "FastAPI, React, Next.js, PostgreSQL",
  },
  {
    icon: Brain,
    label: "Applied AI / ML",
    detail: "RAG pipelines, vector search, NLP",
  },
  {
    icon: GitBranch,
    label: "Engineering Practice",
    detail: "Testing, CI/CD, and containerized deployment",
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 sm:py-28">
      <div className="section-shell">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-eyebrow"
        >
          About
        </motion.p>

        <div className="grid lg:grid-cols-[1.4fr_1fr] gap-12 lg:gap-16">
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl sm:text-4xl font-semibold text-ink-100 tracking-tight mb-8"
            >
              A generalist foundation, applied to real systems
            </motion.h2>

            <div className="space-y-5">
              {profile.aboutParagraphs.map((p, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="text-ink-300 leading-relaxed"
                >
                  {p}
                </motion.p>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="card p-6">
              <p className="font-mono text-xs uppercase tracking-widest text-ink-600 mb-4">
                Education
              </p>
              {education.map((e) => (
                <div key={e.institution}>
                  <h3 className="text-ink-100 font-medium">{e.institution}</h3>
                  <p className="text-sm text-ink-300 mt-1">{e.degree}</p>
                  <p className="text-sm text-ink-500 mt-1">{e.duration}</p>
                  <p className="text-sm text-accent-purple mt-2 font-mono">
                    {e.detail}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {e.coursework.map((c) => (
                      <span key={c} className="pill">
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-14">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="card p-5"
            >
              <pillar.icon className="text-accent-violet mb-3" size={22} />
              <h3 className="text-ink-100 font-medium text-sm">{pillar.label}</h3>
              <p className="text-ink-500 text-sm mt-1.5 leading-relaxed">
                {pillar.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
