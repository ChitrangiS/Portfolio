"use client";

import { motion } from "framer-motion";
import { BadgeCheck } from "lucide-react";
import { certifications } from "@/lib/data";

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 sm:py-28 bg-base-900/40">
      <div className="section-shell">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-eyebrow"
        >
          Certifications
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-4xl font-semibold text-ink-100 tracking-tight mb-12"
        >
          Formal learning, verified
        </motion.h2>

        <div className="grid sm:grid-cols-2 gap-4">
          {certifications.map((c, i) => (
            <motion.div
              key={c.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="card p-6"
            >
              <div className="flex items-start gap-3">
                <BadgeCheck size={20} className="text-signal-green mt-0.5 shrink-0" />
                <div>
                  <h3 className="text-ink-100 font-medium">{c.name}</h3>
                  <p className="text-xs font-mono text-ink-600 mt-1 uppercase tracking-wide">
                    {c.issuer}
                  </p>
                  <p className="text-sm text-ink-400 mt-2 leading-relaxed">
                    {c.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
