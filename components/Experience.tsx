"use client";

import { motion } from "framer-motion";
import { GraduationCap, Terminal, Code } from "lucide-react";
import { education, projects } from "@/lib/data";

const timeline = [
  {
    icon: GraduationCap,
    title: education[0].degree,
    org: education[0].institution,
    period: education[0].duration,
    description: `Currently pursuing a Bachelor of Technology with a ${education[0].detail} average, building a foundation in Data Structures, DBMS, Operating Systems, Computer Networks, and Machine Learning.`,
  },
  {
    icon: Code,
    title: "Independent Full-Stack & AI Projects",
    org: "Self-directed",
    period: "Ongoing",
    description:
      "Designed and shipped two production-style applications end to end — NetBalance, a full-stack debt-settlement platform, and DocTalk, a retrieval-augmented PDF chat app — covering backend architecture, database design, authentication, and CI/CD.",
  },
  {
    icon: Terminal,
    title: "Competitive Programming Practice",
    org: "LeetCode & CodeStudio",
    period: "Ongoing",
    description:
      "Solved 300+ problems spanning arrays, graphs, dynamic programming, and trees to keep core algorithmic problem-solving sharp.",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 sm:py-28 bg-base-900/40">
      <div className="section-shell">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-eyebrow"
        >
          Experience
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-4xl font-semibold text-ink-100 tracking-tight mb-12"
        >
          How I&apos;ve spent my time building
        </motion.h2>

        <div className="relative pl-8 sm:pl-10">
          <div className="absolute left-[9px] sm:left-[11px] top-2 bottom-2 w-px bg-border" />
          <div className="space-y-10">
            {timeline.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative"
              >
                <span className="absolute -left-8 sm:-left-10 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-base-800 border border-accent-violet/50">
                  <item.icon size={12} className="text-accent-violet" />
                </span>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-medium text-ink-100">
                    {item.title}
                  </h3>
                  <span className="font-mono text-xs text-ink-600">
                    {item.period}
                  </span>
                </div>
                <p className="text-sm text-accent-purple mt-1">{item.org}</p>
                <p className="text-ink-300 mt-2 leading-relaxed max-w-2xl">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        <p className="text-ink-500 text-sm mt-12">
          Deeper technical breakdowns of the project work above are in the{" "}
          <a href="#projects" className="text-accent-purple hover:underline">
            Featured Projects
          </a>{" "}
          section, including {projects.length} end-to-end builds.
        </p>
      </div>
    </section>
  );
}
