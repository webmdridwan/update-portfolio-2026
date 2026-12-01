"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { FiDownload, FiMenu, FiX } from "react-icons/fi";
import ThemeToggle from "../components/ThemeToggle";
import AccessGate from "../components/AccessGate";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/#about" },
  { name: "Experience", href: "/#experience" },
  { name: "Projects", href: "/#projects" },
  { name: "Skills", href: "/#skills" },
  { name: "Services", href: "/#services" },
  { name: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  const handleNavigation = (href: string) => {
    setIsOpen(false);

    if (href === "/" && window.location.pathname === "/") {
      window.scrollTo({
        top: 0,
        behavior: reduceMotion ? "instant" : "smooth",
      });
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/90 text-foreground backdrop-blur-[4px]">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        {/* Logo */}
        <Link
          href="/"
          onClick={() => handleNavigation("/")}
          className="shrink-0 text-lg font-semibold tracking-tight"
        >
          Web-mdridwan
          <span className="text-primary">.</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-1 xl:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => handleNavigation(link.href)}
              className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors duration-200 hover:bg-hover hover:text-foreground"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Right Side */}
        <div className="flex shrink-0 items-center gap-2">
          {/* Theme Button */}
          <ThemeToggle />

          {/* Download CV */}
          <AccessGate url="/resume.pdf" title="Download CV" download>
            <button
              type="button"
              className="hidden h-9 cursor-pointer items-center gap-2 rounded-md border border-border bg-background px-4 text-sm font-medium shadow-xs transition-all duration-200 hover:bg-hover motion-safe:active:scale-95 sm:flex"
            >
              <FiDownload size={15} />
              Download CV
            </button>
          </AccessGate>

          {/* Animated Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsOpen((previous) => !previous)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls={isOpen ? "mobile-navigation" : undefined}
            className="flex size-9 cursor-pointer items-center justify-center overflow-hidden rounded-md border border-border transition-all duration-200 hover:bg-hover motion-safe:active:scale-95 xl:hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={isOpen ? "close" : "menu"}
                initial={{
                  opacity: 0,
                  rotate: reduceMotion ? 0 : -90,
                }}
                animate={{
                  opacity: 1,
                  rotate: 0,
                }}
                exit={{
                  opacity: 0,
                  rotate: reduceMotion ? 0 : 90,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.15,
                }}
                className="flex items-center justify-center"
              >
                {isOpen ? <FiX size={19} /> : <FiMenu size={19} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </nav>

      {/* Animated Mobile Navigation */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{
              height: 0,
              opacity: 0,
            }}
            animate={{
              height: "auto",
              opacity: 1,
            }}
            exit={{
              height: 0,
              opacity: 0,
            }}
            transition={{
              duration: reduceMotion ? 0 : 0.35,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute inset-x-0 top-full overflow-hidden border-b border-border bg-background shadow-sm xl:hidden"
          >
            <div className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border px-4 py-4">
              <div className="flex flex-col gap-1">
                {/* Navigation Links */}
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.name}
                    initial={{
                      opacity: 0,
                      x: reduceMotion ? 0 : -10,
                    }}
                    animate={{
                      opacity: 1,
                      x: 0,
                    }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.25,
                      delay: reduceMotion ? 0 : index * 0.035,
                      ease: "easeOut",
                    }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => handleNavigation(link.href)}
                      className="block rounded-md px-4 py-3 text-sm font-medium text-muted-foreground transition-colors duration-200 hover:bg-hover hover:text-foreground"
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                ))}

                {/* Mobile Download CV */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.25,
                    delay: reduceMotion ? 0 : 0.2,
                  }}
                  className="mt-3 sm:hidden"
                >
                  <AccessGate url="/resume.pdf" title="Download CV" download>
                    <button
                      type="button"
                      className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-md border border-border bg-background py-3 text-sm font-medium shadow-xs transition-colors duration-200 hover:bg-hover"
                    >
                      <FiDownload size={16} />
                      Download CV
                    </button>
                  </AccessGate>
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
