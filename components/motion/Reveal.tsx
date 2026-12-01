"use client";
import React from "react";
import { motion, MotionConfig, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";

/** Wraps the app so every framer animation honours prefers-reduced-motion
 *  (transforms are dropped, opacity fades are kept). */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const revealVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE_OUT, delay },
  }),
};

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "section" | "li";
  id?: string;
};

/** Fades + lifts a block into place the first time it enters the viewport. */
export function Reveal({ children, className, delay = 0, as = "div", id }: RevealProps) {
  const Comp = motion[as];
  return (
    <Comp
      id={id}
      className={className}
      variants={revealVariants}
      custom={delay}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
    >
      {children}
    </Comp>
  );
}

const groupVariants: Variants = {
  hidden: {},
  visible: (stagger: number = 0.06) => ({
    transition: { staggerChildren: stagger, delayChildren: 0.1 },
  }),
};

export const itemVariants: Variants = {
  hidden: { opacity: 0, y: 16, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.55, ease: EASE_OUT },
  },
};

/** Parent that staggers its <RevealItem> children in. */
export function RevealGroup({
  children,
  className,
  stagger = 0.06,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
}) {
  return (
    <motion.div
      className={className}
      variants={groupVariants}
      custom={stagger}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
    >
      {children}
    </motion.div>
  );
}

export function RevealItem({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div className={className} variants={itemVariants}>
      {children}
    </motion.div>
  );
}

/** Section title: words rise out of a mask, then a short accent rule draws in.
 *  Keeps the existing Orbitron / uppercase / tracking styling. */
export function SectionHeading({
  children,
  className,
  as: Tag = "h2",
}: {
  children: string;
  className?: string;
  as?: "h2" | "h3";
}) {
  const words = children.split(" ");
  const MotionTag = motion[Tag];
  return (
    <MotionTag
      className={cn(
        "relative text-xl font-bold uppercase font-orbitron tracking-wider text-slate-900 dark:text-white pb-2",
        className
      )}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ staggerChildren: 0.07 }}
      aria-label={children}
    >
      {words.map((word, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden align-bottom pb-[0.1em] -mb-[0.1em]">
          <motion.span
            className="inline-block"
            variants={{
              hidden: { y: "105%" },
              visible: { y: "0%", transition: { duration: 0.6, ease: EASE_OUT } },
            }}
          >
            {word}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
      <motion.span
        aria-hidden
        className="absolute left-0 bottom-0 h-[2px] w-10 origin-left rounded-full bg-gradient-to-r from-purple-600 to-blue-500 dark:from-violet-400 dark:to-blue-400"
        variants={{
          hidden: { scaleX: 0 },
          visible: { scaleX: 1, transition: { duration: 0.7, ease: EASE_OUT, delay: 0.25 } },
        }}
      />
    </MotionTag>
  );
}
