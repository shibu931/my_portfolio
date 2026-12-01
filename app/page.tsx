"use client";
import Experience from "@/components/Experience";
import ProfileDock from "@/components/ProfileDock";
import Projects from "@/components/Projects";
import Services from "@/components/Services";
import Skills from "@/components/Skills";
import Marquee from "@/components/ui/Marquee";
import { allLinks } from "@/data";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Reveal, EASE_OUT } from "@/components/motion/Reveal";
import Magnetic from "@/components/motion/Magnetic";

export default function Home() {
  return (
    <main className="p-2 max-w-[1920px] mx-auto">
      <div className="grid sm:grid-cols-4 md:grid-cols-8 xl:grid-cols-12 gap-2 md:gap-4 lg:gap-6 lg:px-4 px-2">
        {/* Profile Dock Section */}
        <Reveal as="section" className="col-span-4 md:col-span-4">
          <ProfileDock />
        </Reveal>

        {/* Grid Container */}
        <div className="col-span-4 xl:col-span-8 grid gap-2 md:gap-4 lg:gap-6 grid-cols-4 xl:grid-cols-8">
          {/* Experience & Skills Section */}
          <div className="flex flex-col col-span-4 sm:col-span-2 md:col-span-4 space-y-4 lg:space-y-6">
            <Reveal as="section" delay={0.08}>
              <Experience />
            </Reveal>
            {/* Sized to its content; sticks below the navbar while the taller
                Projects column scrolls, so no empty panel space is left behind */}
            <Reveal as="section" delay={0.12} className="panel sm:sticky sm:top-[76px] lg:top-[92px]">
              <Skills />
            </Reveal>
          </div>

          {/* Projects Section */}
          <Reveal as="section" delay={0.16} className="col-span-4 sm:col-span-2 md:col-span-4">
            <Projects />
          </Reveal>
        </div>

        {/* Services Section */}
        <Reveal as="section" className="col-span-4 xl:col-span-8">
          <Services />
        </Reveal>

        {/* Contact Section */}
        <Reveal as="section" delay={0.1} className="col-span-4">
          <div className="panel h-full overflow-hidden">
            {/* soft brand glow, same purple→blue as the Call button */}
            <div
              aria-hidden
              className="pointer-events-none absolute -right-16 -bottom-20 h-56 w-56 rounded-full bg-gradient-to-br from-purple-600/25 to-blue-500/20 blur-3xl dark:from-purple-500/25 dark:to-blue-500/15"
            />
            <Marquee
              notifications={[
                { message: "Building digital solutions that deliver." },
                { message: "Let's build your dream website together." },
              ]}
            />
            <motion.h3
              className="relative mt-4 text-4xl font-bold uppercase tracking-widest leading-[3.25rem] text-slate-900 dark:text-white"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ staggerChildren: 0.12 }}
              aria-label="Just a Click Away"
            >
              {["Just a", "Click Away"].map((line, i) => (
                <span key={line} aria-hidden className="block overflow-hidden">
                  <motion.span
                    className={
                      "block " +
                      (i === 1
                        ? "bg-gradient-to-r from-purple-600 to-blue-500 bg-clip-text text-transparent dark:from-violet-300 dark:to-blue-300"
                        : "")
                    }
                    variants={{
                      hidden: { y: "100%" },
                      visible: { y: "0%", transition: { duration: 0.7, ease: EASE_OUT } },
                    }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </motion.h3>
            <Magnetic className="relative mt-6">
              <Link
                target="_blank"
                rel="noopener noreferrer"
                href={allLinks.connectLink.href}
                className="btn-press group inline-flex items-center gap-2 rounded bg-gradient-to-br from-purple-600 to-blue-500 px-5 py-3 font-semibold tracking-wide text-white"
              >
                {allLinks.connectLink.label}
                <span className="relative inline-flex h-4 w-4 overflow-hidden" aria-hidden>
                  <ArrowUpRight className="absolute h-4 w-4 transition-transform duration-500 ease-out group-hover:-translate-y-5 group-hover:translate-x-5" />
                  <ArrowUpRight className="absolute h-4 w-4 -translate-x-5 translate-y-5 transition-transform duration-500 ease-out group-hover:translate-x-0 group-hover:translate-y-0" />
                </span>
              </Link>
            </Magnetic>
          </div>
        </Reveal>
      </div>
    </main>
  );
}
