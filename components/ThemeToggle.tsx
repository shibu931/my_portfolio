"use client";

import * as React from "react";
import { flushSync } from "react-dom";
import { useTheme } from "next-themes";
import { AnimatePresence, motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";

type ViewTransitionDoc = Document & {
  startViewTransition?: (cb: () => void) => { ready: Promise<void> };
};

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);
  const btnRef = React.useRef<HTMLButtonElement>(null);
  React.useEffect(() => setMounted(true), []);

  if (!mounted) {
    // same footprint as the real toggle so the navbar doesn't shift on hydrate
    return <div className="w-10 h-5 me-1" aria-hidden />;
  }

  const isLight = resolvedTheme !== "dark";

  const toggleTheme = () => {
    const next = isLight ? "dark" : "light";
    const doc = document as ViewTransitionDoc;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const apply = () => {
      // Freeze CSS colour transitions for the flip, otherwise the new theme
      // fades in underneath the wipe and looks muddy mid-animation
      const freeze = document.createElement("style");
      freeze.textContent = "*,*::before,*::after{transition:none!important}";
      document.head.appendChild(freeze);
      // apply the class synchronously so the view-transition snapshot is correct
      const root = document.documentElement;
      root.classList.toggle("dark", next === "dark");
      root.classList.toggle("light", next === "light");
      root.style.colorScheme = next;
      flushSync(() => setTheme(next));
      window.getComputedStyle(document.body).backgroundColor; // commit styles with transitions off
      requestAnimationFrame(() => requestAnimationFrame(() => freeze.remove()));
    };

    if (!doc.startViewTransition || reduce || !btnRef.current) {
      apply();
      return;
    }

    // Circular wipe that grows out of the toggle and covers the furthest corner
    const r = btnRef.current.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

    document.documentElement.dataset.themeTransition = next;
    const transition = doc.startViewTransition(apply);
    transition.ready.then(() => {
      const anim = document.documentElement.animate(
        {
          clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`],
        },
        {
          duration: 850,
          easing: "cubic-bezier(0.76, 0, 0.24, 1)",
          pseudoElement: "::view-transition-new(root)",
        }
      );
      anim.onfinish = () => {
        delete document.documentElement.dataset.themeTransition;
      };
    });
  };

  return (
    <button
      ref={btnRef}
      type="button"
      aria-label={isLight ? "Switch to dark theme" : "Switch to light theme"}
      onClick={toggleTheme}
      className="group relative w-10 h-5 me-1 rounded-full bg-sky-100 flex items-center transition-colors duration-500 shadow border border-sky-200 dark:bg-indigo-950 dark:shadow-white/20 dark:border-indigo-400/40 overflow-visible"
    >
      {/* tiny stars that appear in the track at night */}
      <span aria-hidden className="absolute inset-0 overflow-hidden rounded-full">
        {[
          "left-[6px] top-[4px]",
          "left-[12px] top-[11px]",
          "left-[17px] top-[5px]",
        ].map((pos, i) => (
          <span
            key={pos}
            className={`absolute h-[2px] w-[2px] rounded-full bg-white transition-all duration-500 ${pos} ${
              isLight ? "opacity-0 scale-0" : "opacity-90 scale-100"
            }`}
            style={{ transitionDelay: isLight ? "0ms" : `${200 + i * 90}ms` }}
          />
        ))}
      </span>
      <motion.div
        initial={false}
        animate={{ x: isLight ? -8 : 16, rotate: isLight ? 0 : 360 }}
        transition={{ type: "spring", stiffness: 420, damping: 24 }}
        className={`relative w-6 h-6 flex justify-center items-center rounded-full border p-[2px] shadow-md transition-colors duration-500 ${
          isLight
            ? "bg-yellow-500 border-yellow-300 shadow-yellow-500/50 group-hover:shadow-[0_0_12px_2px_rgba(234,179,8,0.6)]"
            : "bg-white border-gray-400 group-hover:shadow-[0_0_12px_2px_rgba(199,210,254,0.7)]"
        }`}
      >
        <AnimatePresence mode="wait" initial={false}>
          {isLight ? (
            <motion.span
              key="sun"
              initial={{ rotate: -120, scale: 0, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              exit={{ rotate: 120, scale: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="flex"
            >
              <Sun className="w-5 h-5 text-white transition-transform duration-700 group-hover:rotate-90" />
            </motion.span>
          ) : (
            <motion.span
              key="moon"
              initial={{ rotate: 90, scale: 0, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              exit={{ rotate: -90, scale: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="flex"
            >
              <Moon className="w-5 h-5 text-indigo-700 transition-transform duration-700 group-hover:-rotate-12" />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
    </button>
  );
}
