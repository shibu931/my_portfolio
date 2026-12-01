"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { FiArrowUpRight, FiExternalLink } from "react-icons/fi";
import { EASE_OUT } from "@/components/motion/Reveal";

interface Project {
  title: string;
  description: string;
  image: string;
  link?: string;
  technologies?: string[];
  category?: string;
  domain?: string;
  /** "r, g, b" of the client's brand colour, used only for this card's hover glow */
  accent?: string;
  /** true when the screenshot is a tall capture that can pan on hover */
  pan?: boolean;
  index?: number;
  total?: number;
}

const ProjectCard: React.FC<Project> = ({
  title,
  description,
  image,
  link,
  technologies,
  category,
  domain,
  accent = "139, 92, 246",
  pan = false,
  index = 0,
  total = 1,
}) => {
  const num = String(index + 1).padStart(2, "0");

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.7, ease: EASE_OUT }}
    >
    <article
      className="project-card group relative rounded-lg border border-white/60 bg-violet-200/25 p-2 shadow transition-[transform,box-shadow,border-color] duration-500 ease-out dark:border-violet-300/10 dark:bg-slate-600/25 lg:p-3 hover:-translate-y-1 hover:border-white dark:hover:border-violet-300/25 hover:shadow-[0_18px_40px_-18px_rgba(var(--accent),0.55)]"
      style={{ ["--accent" as string]: accent } as React.CSSProperties}
    >
      {/* ---------- Preview ---------- */}
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-slate-400/70 bg-[#808ef6] shadow-md dark:border-slate-600 dark:bg-[#13162d] lg:rounded-2xl">
        {/* original card backdrop, kept */}
        <div
          aria-hidden
          className="absolute inset-0 bg-[url('/assets/bg.png')] bg-cover bg-center opacity-90 transition-transform [transition-duration:1.2s] ease-out group-hover:scale-105"
        />
        {/* brand-tinted glow that blooms behind the browser frame on hover */}
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-3/4 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
          style={{
            background: `radial-gradient(60% 70% at 50% 100%, rgba(${accent},0.55), transparent 70%)`,
          }}
        />

        {/* index + live chip */}
        <span className="absolute left-3 top-2.5 z-20 font-orbitron text-[11px] font-bold tracking-[0.2em] text-white/90 drop-shadow">
          {num}
          <span className="text-white/55">/{String(total).padStart(2, "0")}</span>
        </span>
        <span className="absolute right-3 top-2 z-20 inline-flex items-center gap-1.5 rounded-full bg-black/30 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:hidden" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </span>
          Live
        </span>

        {/* browser frame rising from the bottom, as the original mockups did */}
        <motion.div
          className="absolute inset-x-[7%] bottom-0 top-[13%] z-10 flex flex-col overflow-hidden rounded-t-lg bg-white shadow-[0_-10px_30px_-10px_rgba(0,0,0,0.45)] ring-1 ring-black/10 transition-transform duration-700 ease-out group-hover:-translate-y-1.5 dark:bg-slate-900 dark:ring-white/10"
          initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
          whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.15 }}
        >
          <div className="flex h-5 shrink-0 items-center gap-1 border-b border-black/5 bg-slate-100 px-2 dark:border-white/5 dark:bg-slate-800 sm:h-6">
            <span className="h-1.5 w-1.5 rounded-full bg-red-400 sm:h-2 sm:w-2" />
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400 sm:h-2 sm:w-2" />
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 sm:h-2 sm:w-2" />
            {domain && (
              <span className="mx-auto max-w-[70%] truncate rounded bg-white px-2 text-[9px] leading-[14px] text-slate-500 dark:bg-slate-700 dark:text-slate-300 sm:text-[10px] sm:leading-4">
                {domain}
              </span>
            )}
          </div>
          <div className="project-shot relative flex-1 overflow-hidden">
            <Image
              src={"/assets/" + image}
              alt={`Homepage of ${title}`}
              width={960}
              height={pan ? 1600 : 600}
              sizes="(min-width: 1280px) 30vw, (min-width: 640px) 45vw, 90vw"
              className={
                pan
                  ? "pan absolute left-0 top-0 h-auto w-full"
                  : "absolute inset-0 h-full w-full object-cover object-top transition-transform [transition-duration:1.2s] ease-out group-hover:scale-[1.04]"
              }
            />
          </div>
        </motion.div>
      </div>

      {/* ---------- Details ---------- */}
      <div className="px-2 pb-1 pt-4">
        {category && (
          <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-violet-700 dark:text-violet-300">
            {category}
          </p>
        )}
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-semibold leading-snug tracking-wide text-gray-900 dark:text-gray-50">
            {link ? (
              <a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="outline-none after:absolute after:inset-0 after:z-30 after:rounded-lg focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-violet-600 dark:focus-visible:after:outline-violet-300"
              >
                {title}
                <span className="sr-only"> (opens live site in a new tab)</span>
              </a>
            ) : (
              title
            )}
          </h3>
          {link && (
            <span
              aria-hidden
              className="relative mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded bg-violet-600 text-white shadow transition-colors duration-300 group-hover:bg-violet-700 dark:bg-violet-600 dark:group-hover:bg-violet-500"
            >
              <FiArrowUpRight className="absolute transition-transform duration-500 ease-out group-hover:-translate-y-6 group-hover:translate-x-6" />
              <FiArrowUpRight className="absolute -translate-x-6 translate-y-6 transition-transform duration-500 ease-out group-hover:translate-x-0 group-hover:translate-y-0" />
            </span>
          )}
        </div>
        <p className="mt-1.5 text-sm leading-relaxed text-gray-700 dark:text-gray-300/90">
          {description}
        </p>
        {technologies && technologies.length > 0 && (
          <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Built with">
            {technologies.map((tech, i) => (
              <li
                key={tech}
                className="rounded-full border border-violet-500/25 bg-white/60 px-2.5 py-0.5 text-xs font-medium text-slate-700 transition-[transform,background-color,border-color] duration-300 ease-out group-hover:-translate-y-0.5 group-hover:border-violet-500/50 dark:border-violet-300/15 dark:bg-slate-900/40 dark:text-slate-200 dark:group-hover:border-violet-300/40"
                style={{ transitionDelay: `${i * 40}ms` }}
              >
                {tech}
              </li>
            ))}
          </ul>
        )}
        {domain && (
          <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-gray-600 dark:text-gray-400">
            <FiExternalLink className="h-3 w-3" />
            {domain}
          </p>
        )}
      </div>
    </article>
    </motion.div>
  );
};

export default ProjectCard;
