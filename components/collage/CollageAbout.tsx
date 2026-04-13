"use client";

import { motion } from "framer-motion";
import { aboutBody } from "@/lib/content";

const stickers = [
  {
    label: "LOW CODE",
    className: "bg-ink text-paper font-mono-ui text-[10px] sm:text-xs",
    top: 0,
    right: 80,
    rotate: -6,
  },
  {
    label: "VIBE CODING",
    className: "bg-dark-purple text-paper font-mono-ui text-[10px] sm:text-xs",
    top: 100,
    right: 20,
    rotate: -30,
  },
  {
    label: "12+ PROJECTS",
    className: "bg-olive-gold text-paper font-mono-ui text-[10px] sm:text-xs",
    top: 120,
    right: 160,
    rotate: 25,
  },
  {
    label: "4 YRS IN IT",
    className: "bg-[#6b2020] text-paper font-mono-ui text-[10px] sm:text-xs",
    top: 200,
    right: -80,
    rotate: 9,
  },
  {
    label: "ONE PERSON = FULL STACK DESIGNER",
    className:
      "bg-accent-red text-paper font-mono-ui max-w-[220px] text-[9px] leading-tight sm:max-w-none sm:text-[11px]",
    top: 230,
    right: 130,
    rotate: 18,
  },
] as const;

export function CollageAbout() {
  const bodyParagraphs = aboutBody.trim().split("\n");

  return (
    <section
      id="about"
      className="relative min-h-[500px] scroll-mt-14 px-4 py-20 sm:px-6 md:px-10 lg:px-16"
    >
      <div className="relative mx-auto max-w-6xl">
        <div className="relative mb-12 md:mb-16">
          <div className="relative inline-block">
            <h2 className="font-display relative text-5xl font-semibold text-ink sm:text-6xl md:text-7xl">
              About
            </h2>
            <span className="font-hand pointer-events-none absolute left-[48%] top-[52%] z-10 -translate-x-1/2 -rotate-6 text-5xl text-[#2563eb] sm:text-6xl md:text-7xl">
              Me
            </span>
          </div>
        </div>

        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-10">
          <div className="relative z-[2] max-w-xl text-left font-body text-base font-normal leading-[1.7] text-ink sm:text-lg">
            {bodyParagraphs.map((p, i) => (
              <p key={i} className="mb-4 last:mb-0">
                {p}
              </p>
            ))}
          </div>

          <div className="relative min-h-[450px]">
            {stickers.map((s, i) => (
              <motion.div
                key={s.label}
                className={`absolute z-[1] inline-flex rounded-lg px-4 py-3 sm:px-4 ${s.className}`}
                style={{
                  top: s.top,
                  right: s.right,
                  boxShadow: "3px 3px 8px rgba(0,0,0,0.2)",
                }}
                initial={{
                  opacity: 0,
                  y: 30,
                  rotate: s.rotate - 10,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                  rotate: s.rotate,
                }}
                transition={{
                  type: "spring",
                  stiffness: 200,
                  damping: 15,
                  delay: i * 0.15,
                }}
                viewport={{ once: true }}
                data-cursor="design"
              >
                {s.label}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
