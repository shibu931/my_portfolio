"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import ThemeToggle from "./ThemeToggle";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { FaBriefcase, FaHome, FaLightbulb, FaTools, FaUser } from "react-icons/fa";
import { MenuIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const navigationItems = [
  {
    icon:FaHome,
    href: "/",
    label: "Home",
  },
  {
    icon:FaBriefcase,
    href: "/#services",
    label: "Services",
  },
  {
    icon:FaTools,
    href: "/#skills",
    label: "Skills",
  },
  {
    icon:FaLightbulb,
    href: "/#projects",
    label: "Projects",
  },
  {
    icon:FaUser,
    href: "/about-me",
    label: "About Me",
  },
];

const SECTION_IDS = ["skills", "projects", "services"];

/** Tracks which homepage section is in the middle band of the viewport. */
function useActiveHref() {
  const pathname = usePathname();
  const [active, setActive] = useState<string>(pathname);

  useEffect(() => {
    if (pathname !== "/") {
      setActive(pathname);
      return;
    }
    setActive("/");
    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) visible.add(e.target.id);
          else visible.delete(e.target.id);
        });
        // last section in document order that is crossing the middle band wins
        const current = [...SECTION_IDS].reverse().find((id) => visible.has(id));
        setActive(current ? `/#${current}` : "/");
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [pathname]);

  return active;
}

function useScrolled(threshold = 12) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);
  return scrolled;
}

const Navbar = () => {
  const sectionActive = useActiveHref();
  const scrolled = useScrolled();
  // Near the top, "Home" wins even though tall side-by-side panels cross the viewport middle
  const pastTop = useScrolled(320);
  const active = !pastTop && sectionActive.startsWith("/#") ? "/" : sectionActive;
  const [hovered, setHovered] = useState<string | null>(null);
  const highlight = hovered ?? active;

  return (
    <header
      className={cn(
        "flex sticky top-0 z-50 justify-between mb-2 lg:my-4 lg:mx-6 items-center border py-3 px-4 backdrop-blur-md rounded-sm transition-[background-color,box-shadow,border-color] duration-500",
        "dark:border-violet-300/10",
        scrolled
          ? "bg-white/80 shadow-lg shadow-black/5 border-white dark:bg-[#0e081e]/75 dark:shadow-black/40"
          : "bg-white/60 shadow border-white/70 dark:bg-slate-600/25"
      )}
    >
      <Link href="/" className="group font-semibold tracking-wider text-lg">
        Hype
        <span className="inline-block text-violet-700 transition-transform duration-500 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] group-hover:rotate-[20deg] group-hover:scale-110 dark:text-violet-300">
          X
        </span>
        Dev
      </Link>
      <nav className="hidden sm:block" aria-label="Main">
        <ul className="flex space-x-1" onMouseLeave={() => setHovered(null)}>
          {navigationItems.map(({ href, label,icon:Icon }) => {
            const isActive = active === href;
            return (
              <li key={href} className="relative">
                {highlight === href && (
                  <motion.span
                    layoutId="nav-pill"
                    aria-hidden
                    className={cn(
                      "absolute inset-0 rounded-sm",
                      isActive && !hovered
                        ? "bg-violet-600/15 dark:bg-violet-400/20"
                        : "bg-violet-600/10 dark:bg-violet-400/15"
                    )}
                    transition={{ type: "spring", stiffness: 400, damping: 34 }}
                  />
                )}
                <Link
                  className={cn(
                    "relative inline-flex items-center px-3 py-1 rounded-sm font-medium transition-colors duration-200",
                    isActive
                      ? "text-violet-800 dark:text-violet-200"
                      : "text-slate-700 hover:text-slate-950 dark:text-slate-200 dark:hover:text-white"
                  )}
                  aria-current={isActive ? "page" : undefined}
                  href={href}
                  onMouseEnter={() => setHovered(href)}
                  onFocus={() => setHovered(href)}
                  onBlur={() => setHovered(null)}
                >
                  <Icon className="w-4 h-4 me-2"/>
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <div className="flex items-center">
      <div className="me-2"><ThemeToggle/></div>
      <div className="pt-2 sm:hidden"><MobileNav active={active} /></div>
      </div>
    </header>
  );
};

export default Navbar;

function MobileNav({ active }: { active: string }) {
  const [open, setOpen] = useState(false);
  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerTrigger aria-label="Open menu" className="rounded-sm p-1 transition-transform active:scale-90">
        <MenuIcon/>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerTitle className="sr-only">Menu</DrawerTitle>
        <nav aria-label="Mobile">
          <ul className="mt-4 flex flex-col space-y-1 px-4">
            {navigationItems.map(({ href, label, icon:Icon }, i) => (
              <motion.li
                key={href}
                initial={{ opacity: 0, y: 12 }}
                animate={open ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1], delay: open ? 0.08 + i * 0.05 : 0 }}
              >
                <DrawerClose asChild>
                  <Link
                    className={cn(
                      "flex w-full items-center rounded-sm px-3 py-3 text-base tracking-widest uppercase font-medium transition-colors duration-200 active:bg-violet-600/15",
                      active === href
                        ? "bg-violet-600/10 text-violet-800 dark:bg-violet-400/15 dark:text-violet-200"
                        : "dark:text-slate-200 hover:bg-violet-600/10"
                    )}
                    aria-current={active === href ? "page" : undefined}
                    href={href}
                  >
                    <Icon className="w-4 h-4 me-3"/>
                    {label}
                  </Link>
                </DrawerClose>
              </motion.li>
            ))}
          </ul>
        </nav>
        <DrawerFooter>
          <DrawerClose className="rounded-sm border border-slate-300 py-2 font-medium transition active:scale-[0.98] dark:border-slate-700">
            Close
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
