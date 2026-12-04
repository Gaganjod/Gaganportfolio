"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { NAV_ITEMS, SITE_METADATA } from "@/data/portfolio";
import { useSmoothScroll } from "./SmoothScrollProvider";
import { GitHubIcon } from "./GitHubIcon";
import { LinkedInIcon } from "./LinkedInIcon";
import { MagneticButton } from "./MagneticButton";

const DARK_SECTION_IDS = new Set([
  "home",
  "marquee",
  "achievements-showcase",
  "projects",
  "contact",
]);

export function Navbar() {
  const { scrollTo } = useSmoothScroll();
  const [activeId, setActiveId] = useState<string>("home");
  const [isDarkTheme, setIsDarkTheme] = useState<boolean>(true);
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);

      const probeY = 72;
      const sections = document.querySelectorAll<HTMLElement>("[data-section-id]");
      for (const sec of sections) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          const id = sec.dataset.sectionId ?? "home";
          const navTarget = sec.dataset.navTarget ?? id;
          setActiveId(navTarget);
          setIsDarkTheme(DARK_SECTION_IDS.has(id));
          break;
        }
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    scrollTo(href);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? "py-3 px-4 sm:px-8" : "py-5 px-4 sm:px-10"
        }`}
      >
        <nav
          aria-label="Primary Navigation"
          className={`mx-auto flex max-w-[1440px] items-center justify-between rounded-full border px-5 py-2.5 backdrop-blur-md transition-colors duration-500 ${
            isDarkTheme
              ? "border-[#f5f3ee]/14 bg-[#0e0e0d]/78 text-[#f5f3ee]"
              : "border-[#141413]/12 bg-[#f5f3ee]/88 text-[#141413]"
          }`}
        >
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("#home");
            }}
            data-cursor="TOP"
            className="group flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.18em] whitespace-nowrap"
          >
            <span className="inline-block h-2 w-2 rounded-full bg-[#1f5eff] transition-transform duration-300 group-hover:scale-125" />
            <span className="font-semibold tracking-[0.14em]">GAGAN</span>
          </a>

          <ul className="hidden items-center gap-5 xl:gap-6 lg:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.href);
                    }}
                    className={`group relative py-1 font-mono text-[11px] uppercase tracking-[0.14em] whitespace-nowrap transition-colors duration-300 ${
                      isActive
                        ? "text-[#1f5eff]"
                        : isDarkTheme
                          ? "text-[#f5f3ee]/72 hover:text-[#f5f3ee]"
                          : "text-[#141413]/72 hover:text-[#141413]"
                    }`}
                  >
                    <span className="mr-1 opacity-45">{item.index}</span>
                    {item.label}
                    <span
                      className={`absolute bottom-0 left-0 h-[1.5px] w-full origin-left bg-[#1f5eff] transition-transform duration-300 ${
                        isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <MagneticButton
              href={SITE_METADATA.github}
              target="_blank"
              rel="noopener noreferrer"
              ariaLabel="Gagan on GitHub"
              cursorLabel="GITHUB"
              className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors duration-300 ${
                isDarkTheme
                  ? "border-[#f5f3ee]/20 text-[#f5f3ee] hover:border-[#1f5eff] hover:bg-[#1f5eff]"
                  : "border-[#141413]/20 text-[#141413] hover:border-[#1f5eff] hover:bg-[#1f5eff] hover:text-[#f5f3ee]"
              }`}
            >
              <GitHubIcon className="h-3.5 w-3.5" />
            </MagneticButton>

            <MagneticButton
              href={SITE_METADATA.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              ariaLabel="Gagan on LinkedIn"
              cursorLabel="LINKEDIN"
              className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors duration-300 ${
                isDarkTheme
                  ? "border-[#f5f3ee]/20 text-[#f5f3ee] hover:border-[#1f5eff] hover:bg-[#1f5eff]"
                  : "border-[#141413]/20 text-[#141413] hover:border-[#1f5eff] hover:bg-[#1f5eff] hover:text-[#f5f3ee]"
              }`}
            >
              <LinkedInIcon className="h-3.5 w-3.5" />
            </MagneticButton>

            <MagneticButton
              href={SITE_METADATA.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              ariaLabel="View Resume on Google Drive"
              cursorLabel="RESUME"
              className={`hidden items-center gap-2 rounded-full border px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors duration-300 sm:inline-flex ${
                isDarkTheme
                  ? "border-[#f5f3ee]/22 text-[#f5f3ee] hover:border-[#1f5eff] hover:bg-[#1f5eff]"
                  : "border-[#141413]/20 text-[#141413] hover:border-[#1f5eff] hover:bg-[#1f5eff] hover:text-[#f5f3ee]"
              }`}
            >
              <span>Resume</span>
              <ArrowUpRight className="h-3 w-3" />
            </MagneticButton>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className={`flex h-9 w-9 items-center justify-center rounded-full border lg:hidden ${
                isDarkTheme
                  ? "border-[#f5f3ee]/20 text-[#f5f3ee]"
                  : "border-[#141413]/20 text-[#141413]"
              }`}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: "-4%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-4%" }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#0b0b0a] px-6 pb-10 pt-28 text-[#f5f3ee] lg:hidden overflow-y-auto"
          >
            <div className="flex flex-col gap-2">
              {NAV_ITEMS.map((item, idx) => (
                <motion.a
                  key={item.id}
                  href={item.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * idx, duration: 0.35 }}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className="flex items-baseline justify-between border-b border-[#f5f3ee]/12 py-3"
                >
                  <span className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                    {item.label}
                  </span>
                  <span className="font-mono text-xs text-[#9b9890]">{item.index}</span>
                </motion.a>
              ))}
            </div>

            <div className="mt-6 flex flex-col gap-4 border-t border-[#f5f3ee]/14 pt-6">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={SITE_METADATA.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#1f5eff] px-5 py-2.5 font-mono text-xs uppercase tracking-[0.16em] text-[#f5f3ee]"
                >
                  <span>Resume</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={SITE_METADATA.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#f5f3ee]/25 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.16em] text-[#f5f3ee]"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={SITE_METADATA.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#f5f3ee]/25 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.16em] text-[#f5f3ee]"
                >
                  <LinkedInIcon className="h-3.5 w-3.5" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
              <div className="flex flex-col gap-1 font-mono text-xs text-[#9b9890]">
                <a href={`mailto:${SITE_METADATA.email}`}>{SITE_METADATA.email}</a>
                <a href={SITE_METADATA.phoneHref}>{SITE_METADATA.phone}</a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
