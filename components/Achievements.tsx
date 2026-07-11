"use client";

import { motion } from "framer-motion";
import { Trophy } from "lucide-react";
import { achievements } from "@/lib/data";

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 sm:py-28">
      <div className="section-shell">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-eyebrow"
        >
          Achievements
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-4xl font-semibold text-ink-100 tracking-tight mb-12"
        >
          Milestones worth noting
        </motion.h2>

        <div className="grid sm:grid-cols-2 gap-4">
          {achievements.map((a, i) => (
            <motion.div
              key={a.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="card p-6 flex gap-4"
            >
              <div className="h-10 w-10 rounded-lg bg-accent-violet/10 flex items-center justify-center shrink-0">
                <Trophy size={18} className="text-accent-violet" />
              </div>
              <div>
                <h3 className="text-ink-100 font-medium">{a.title}</h3>
                <p className="text-sm text-ink-400 mt-1.5 leading-relaxed">
                  {a.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
