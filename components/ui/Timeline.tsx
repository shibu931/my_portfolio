"use client";
import Image from "next/image";
import React, { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { EASE_OUT } from "@/components/motion/Reveal";

interface Experiences {
  company:string;
  title: string;
  img: string;
  year: string;
  description: string;
  isNew:boolean;
}

interface TimelineProps {
  experiences: Experiences[];
}

const Timeline = ({ experiences }: TimelineProps) => {
  const ref = useRef<HTMLOListElement>(null);
  // The violet progress line fills as the timeline scrolls through the viewport
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <>
      <ol ref={ref} className="relative border-s-[2px] pe-2 border-slate-900/20 dark:border-slate-400/20">
        <motion.span
          aria-hidden
          className="absolute -start-[2px] top-0 h-full w-[2px] origin-top bg-gradient-to-b from-purple-600 to-blue-500 dark:from-violet-400 dark:to-blue-400"
          style={{ scaleY }}
        />
        {experiences.map(({ company, title, img, year, description,isNew },index) => (
          <motion.li
            key={index}
            className={`group ms-6 border-b-4 rounded-xl dark:border-slate-900/50 border-purple-600/25 ${
              index === experiences.length - 1 ? 'mb-5' : 'mb-10'
            }`}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: 0.6, ease: EASE_OUT, delay: index * 0.08 }}
          >
            <span className="absolute flex items-center border dark:border-gray-400/30 justify-center w-12 h-12 bg-blue-100 rounded-full -start-6 ring-1 ring-white dark:ring-gray-900 transition-[transform,box-shadow] duration-500 ease-out group-hover:scale-110 group-hover:shadow-[0_0_0_4px_rgba(139,92,246,0.25)]">
              <Image
                src={"/assets/" + img}
                width={120}
                height={120}
                className={"object-contain"}
                alt={company}
              />
            </span>
            <motion.div
              className="ms-4"
              initial={{ x: -12 }}
              whileInView={{ x: 0 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 0.6, ease: EASE_OUT, delay: index * 0.08 }}
            >
              <h3 className="flex items-center text-lg font-semibold text-gray-900 dark:text-white">
                {company}{" "}
                {isNew && <span className="relative bg-violet-100 text-violet-800 text-sm font-medium me-2 px-2.5 py-0.5 rounded-sm dark:bg-violet-900 dark:text-violet-200 ms-3">
                  Latest
                </span>}
              </h3>
              <h4 className="mb-1 text-sm font-medium text-violet-700 dark:text-violet-300">{title}</h4>
              <p className="mb-2 text-base font-normal text-gray-700 dark:text-gray-300/90">
                {description}
              </p>
              <time className="block mb-4 text-sm font-normal leading-none text-gray-600 dark:text-gray-400">
                Period: {year}
              </time>
            </motion.div>
          </motion.li>
        ))}
      </ol>
    </>
  );
};

export default Timeline;
