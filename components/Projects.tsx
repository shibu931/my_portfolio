"use client";
import React, { useState } from "react";
import { FiChevronDown } from "react-icons/fi";
import ProjectCard from "./ui/ProjectCard";
import { projects } from "@/data";
import { SectionHeading } from "./motion/Reveal";

const INITIAL = 3;

const Projects = () => {
  const [expanded, setExpanded] = useState(false);
  const extra = projects.length - INITIAL;
  const visible = expanded ? projects : projects.slice(0, INITIAL);

  return (
    <div className="panel h-full" id="projects">
      <div className="flex flex-col gap-1 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading>Recent Projects</SectionHeading>
        {extra > 0 && !expanded && (
          <button
            type="button"
            onClick={() => setExpanded(true)}
            className="nav-btn self-start lg:self-auto"
          >
            All Projects
          </button>
        )}
      </div>
      <div className="mt-4 flex flex-col gap-y-5 sm:mt-5" id="project-list">
        {visible.map((project, i) => (
          <ProjectCard key={project.title} {...project} index={i} total={projects.length} />
        ))}
      </div>
      {extra > 0 && (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          aria-controls="project-list"
          className="btn-press group mt-5 flex w-full items-center justify-center gap-2 rounded-lg border border-dashed border-violet-500/40 bg-white/40 py-3 text-sm font-semibold tracking-wide text-violet-800 hover:border-solid hover:border-violet-500/70 hover:bg-white/70 dark:border-violet-300/25 dark:bg-slate-900/30 dark:text-violet-200 dark:hover:border-violet-300/50 dark:hover:bg-slate-900/50"
        >
          {expanded ? "Show fewer projects" : `View ${extra} more project${extra > 1 ? "s" : ""}`}
          <FiChevronDown
            className={`h-4 w-4 transition-transform duration-500 ease-out ${expanded ? "rotate-180" : "group-hover:translate-y-0.5"}`}
          />
        </button>
      )}
    </div>
  );
};

export default Projects;
