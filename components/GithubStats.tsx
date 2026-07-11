"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { githubUsername, profile } from "@/lib/data";

export default function GithubStats() {
  return (
    <section id="github" className="py-24 sm:py-28">
      <div className="section-shell">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-eyebrow"
        >
          GitHub
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-4xl font-semibold text-ink-100 tracking-tight mb-3"
        >
          Where the code lives
        </motion.h2>
        <p className="text-ink-400 mb-10">
          Live stats pulled directly from{" "}
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent-purple hover:underline"
          >
            github.com/{githubUsername}
          </a>
        </p>

        <div className="grid lg:grid-cols-2 gap-5">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="card p-5 overflow-hidden"
          >
            <Image
              src={`https://github-readme-stats.vercel.app/api?username=${githubUsername}&show_icons=true&theme=transparent&hide_border=true&title_color=9A6CF7&icon_color=6C6CF5&text_color=C6C6D3`}
              alt="GitHub stats summary"
              width={495}
              height={195}
              className="w-full h-auto"
              unoptimized
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="card p-5 overflow-hidden"
          >
            <Image
              src={`https://github-readme-stats.vercel.app/api/top-langs/?username=${githubUsername}&layout=compact&theme=transparent&hide_border=true&title_color=9A6CF7&text_color=C6C6D3`}
              alt="Most used programming languages"
              width={495}
              height={195}
              className="w-full h-auto"
              unoptimized
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.16 }}
            className="card p-5 overflow-hidden"
          >
            <Image
              src={`https://streak-stats.demolab.com/?user=${githubUsername}&theme=transparent&hide_border=true&ring=6C6CF5&fire=9A6CF7&currStreakLabel=C6C6D3`}
              alt="GitHub contribution streak"
              width={495}
              height={195}
              className="w-full h-auto"
              unoptimized
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.24 }}
            className="card p-5 overflow-hidden flex items-center"
          >
            <Image
              src={`https://ghchart.rshah.org/6C6CF5/${githubUsername}`}
              alt="GitHub contribution graph"
              width={495}
              height={110}
              className="w-full h-auto"
              unoptimized
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
