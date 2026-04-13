"use client";

import { motion, useReducedMotion } from "framer-motion";
import { projects, type Project } from "@/lib/content";

const CARD_FINAL_ROTATIONS = [-3, 2, -5, 4, -2, 3] as const;

const CARD_MARGIN_TOP = [0, 40, 15, 60, 20, 45] as const;

const stampEase: [number, number, number, number] = [0.175, 0.885, 0.32, 1.275];

function Polaroid({
  project,
  index,
}: {
  project: Project;
  index: number;
  image: string;
}) {
  const reduceMotion = useReducedMotion();
  const finalRot = CARD_FINAL_ROTATIONS[index] ?? 0;
  const startRot = finalRot + (index % 2 === 0 ? 12 : -12);
  const marginTop = CARD_MARGIN_TOP[index] ?? 0;
  const bg = project.placeholderBg;
  const imageUrl = project.image;

  return (
    <motion.article
      className="w-full max-w-[320px] justify-self-center sm:justify-self-auto"
      initial={
        reduceMotion ? false : { scale: 0.85, rotate: startRot, opacity: 0.9 }
      }
      whileInView={
        reduceMotion ? undefined : { scale: 1, rotate: finalRot, opacity: 1 }
      }
      transition={{
        duration: reduceMotion ? 0 : 0.4,
        delay: reduceMotion ? 0 : index * 0.1,
        ease: stampEase,
      }}
      viewport={{ once: true, margin: "-50px", amount: 0.2 }}
      whileHover={
        reduceMotion
          ? undefined
          : {
              scale: [1, 1.02, 1.05, 1.04],
              rotate: finalRot,
              transition: { duration: 0.15, times: [0, 0.33, 0.66, 1] },
            }
      }
      style={{ transformOrigin: "50% 50%", marginTop }}
    >
      <div className="rounded-[3px] bg-white p-3 pb-5 shadow-[6px_10px_0_rgba(26,26,26,0.12),0_18px_40px_rgba(26,26,26,0.08)] ring-1 ring-ink/10">
        <div
          className="h-[200px] w-full shrink-0"
          style={{ backgroundImage: `url(${imageUrl})`, backgroundSize: "cover", backgroundPosition: "center", backgroundRepeat: "no-repeat"}}
          data-cursor="design"
        />
        <div className="mt-4 space-y-2 px-1">
          <h3 className="font-mono-ui text-[11px] font-bold uppercase tracking-[0.14em] text-ink">
            {project.name}
          </h3>
          <p className="font-body text-sm leading-snug text-ink/85">
            {project.description}
          </p>
          <ul className="flex flex-wrap gap-1.5 pt-1">
            {project.tags.map((tag, i) => (
              <li key={tag}>
                <span
                  className={`font-mono-ui inline-block rounded-full px-2 py-0.5 text-[10px] font-medium text-paper ${project.tagColors[i] ?? "bg-dark-purple/90"}`}
                  data-cursor="code"
                >
                  {tag}
                </span>
              </li>
            ))}
          </ul>
          <a
            href={project.liveHref}
            className="font-mono-ui inline-flex items-center gap-1 pt-2 text-xs font-semibold uppercase tracking-wide text-accent-red"
            data-cursor="code"
          >
            View Live <span aria-hidden>→</span>
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export function CollageProjects() {
  return (
    <section
      id="projects"
      className="scroll-mt-14 px-4 py-20 sm:px-6 md:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-6xl">
        <div className="relative mb-4 md:mb-6">
          <div className="relative inline-block">
            <h2 className="font-display text-5xl font-semibold text-burgundy sm:text-6xl md:text-7xl">
              Selected
            </h2>
            <span className="font-hand pointer-events-none absolute left-[58%] top-[55%] z-10 -translate-x-1/2 -rotate-3 text-5xl text-[#2563eb] sm:text-6xl md:text-7xl">
              Work
            </span>
          </div>
        </div>
        <p className="mb-14 mt-15 max-w-lg pl-1 font-body text-sm text-ink/75 sm:text-base">
          A curated collection of digital experiences
        </p>

        <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <Polaroid key={p.id} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
