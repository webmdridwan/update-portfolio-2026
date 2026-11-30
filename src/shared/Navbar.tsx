"use client";

import { useState } from "react";
import Link from "next/link";
import { FiSun, FiDownload, FiMenu, FiX } from "react-icons/fi";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Services", href: "#services" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/90 text-foreground backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">

        {/* Logo */}
        <Link
          href="/"
          className="shrink-0 text-base font-semibold tracking-tight"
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
              className="rounded-md px-3 py-2 text-sm font-medium text-muted transition-colors duration-200 hover:bg-hover hover:text-foreground"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Right Side */}
        <div className="flex shrink-0 items-center gap-2">

          {/* Theme Button */}
          <button
            type="button"
            aria-label="Change theme"
            className="flex size-9 cursor-pointer items-center justify-center rounded-md border border-border bg-background shadow-xs transition-all duration-200 hover:bg-hover active:scale-95"
          >
            <FiSun size={17} />
          </button>

          {/* Download CV */}
          <a
            href="/resume.pdf"
            download
            className="hidden h-9 items-center gap-2 rounded-md border border-border bg-background px-4 text-sm font-medium shadow-xs transition-all duration-200 hover:bg-hover active:scale-95 sm:flex"
          >
            <FiDownload size={15} />
            Download CV
          </a>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
            aria-expanded={isOpen}
            className="flex size-9 cursor-pointer items-center justify-center rounded-md border border-border transition-all duration-200 hover:bg-hover active:scale-95 xl:hidden"
          >
            {isOpen ? <FiX size={19} /> : <FiMenu size={19} />}
          </button>

        </div>
      </nav>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="border-t border-border bg-background px-4 py-4 xl:hidden">
          <div className="flex flex-col gap-1">

            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="rounded-md px-4 py-3 text-sm font-medium text-muted transition-colors duration-200 hover:bg-hover hover:text-foreground"
              >
                {link.name}
              </Link>
            ))}

            <a
              href="/resume.pdf"
              download
              className="mt-3 flex items-center justify-center gap-2 rounded-md border border-border bg-background py-3 text-sm font-medium shadow-xs transition-colors duration-200 hover:bg-hover sm:hidden"
            >
              <FiDownload size={16} />
              Download CV
            </a>

          </div>
        </div>
      )}
    </header>
  );
}