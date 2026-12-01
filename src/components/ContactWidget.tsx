"use client";

import { useState, useRef, useEffect, useId } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";

import {
  FiMail,
  FiGithub,
  FiLinkedin,
  FiFacebook,
  FiPhone,
  FiMessageCircle,
  FiArrowUpRight,
  FiX,
} from "react-icons/fi";

import { FaWhatsapp } from "react-icons/fa";

// Contact Information
const contacts = [
  {
    name: "Email",
    icon: FiMail,
    href: "mailto:webridwan20@gmail.com",
  },
  {
    name: "LinkedIn",
    icon: FiLinkedin,
    href: "https://linkedin.com/in/webmdridwan",
  },
  {
    name: "GitHub",
    icon: FiGithub,
    href: "https://github.com/webmdridwan",
  },
  {
    name: "WhatsApp",
    icon: FaWhatsapp,
    href: "https://wa.me/8801876258020",
  },
  {
    name: "Facebook",
    icon: FiFacebook,
    href: "https://facebook.com/webmdridwan",
  },
  {
    name: "Phone",
    icon: FiPhone,
    href: "tel:+8801876258020",
  },
];

export default function ContactWidget() {
  const [isOpen, setIsOpen] = useState(false);

  const triggerRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();
  const panelId = useId();

  // Close Widget
  const closeWidget = () => {
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  // Escape Key & Background Scroll Lock
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;

      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  return (
    <>
      {/* Background Blur Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: reduceMotion ? 0 : 0.25,
            }}
            onClick={closeWidget}
            aria-hidden="true"
            className="fixed inset-0 z-[60] bg-black/20 backdrop-blur-sm"
          />
        )}
      </AnimatePresence>

      {/* Contact Widget */}
      <div className="fixed bottom-5 right-4 z-[70] flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">

        {/* Contact Panel */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              id={panelId}
              initial={{
                opacity: 0,
                y: reduceMotion ? 0 : 12,
                scale: reduceMotion ? 1 : 0.96,
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                y: reduceMotion ? 0 : 10,
                scale: reduceMotion ? 1 : 0.96,
              }}
              transition={{
                duration: reduceMotion ? 0 : 0.2,
                ease: "easeOut",
              }}
              className="w-64 max-w-[calc(100vw-2rem)] origin-bottom-right overflow-hidden rounded-xl border border-border bg-background text-foreground shadow-lg"
            >
              {/* Header */}
              <div className="border-b border-border px-4 py-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold tracking-tight">
                    Let&apos;s connect
                  </h3>

                  <button
                    type="button"
                    onClick={closeWidget}
                    aria-label="Close contact menu"
                    className="flex size-7 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-hover hover:text-foreground"
                  >
                    <FiX size={16} />
                  </button>
                </div>

                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Feel free to reach out.
                </p>
              </div>

              {/* Contact Links */}
              <div className="max-h-[50dvh] space-y-1 overflow-y-auto p-2">
                {contacts
                  .filter((contact) => contact.href.trim())
                  .map((contact, index) => {
                    const Icon = contact.icon;

                    const isExternal =
                      contact.href.startsWith("https://");

                    return (
                      <motion.a
                        key={contact.name}
                        href={contact.href}
                        target={isExternal ? "_blank" : undefined}
                        rel={
                          isExternal
                            ? "noopener noreferrer"
                            : undefined
                        }
                        onClick={closeWidget}
                        initial={{
                          opacity: 0,
                          x: reduceMotion ? 0 : 6,
                        }}
                        animate={{
                          opacity: 1,
                          x: 0,
                        }}
                        transition={{
                          duration: reduceMotion ? 0 : 0.2,
                          delay: reduceMotion ? 0 : index * 0.035,
                        }}
                        className="group flex items-center gap-3 rounded-md px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-hover hover:text-foreground"
                      >
                        <Icon
                          size={17}
                          className="shrink-0"
                        />

                        <span className="flex-1 font-medium">
                          {contact.name}
                        </span>

                        <FiArrowUpRight
                          size={14}
                          className="shrink-0 transition-transform duration-200 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
                        />
                      </motion.a>
                    );
                  })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating Contact Button */}
        <button
          ref={triggerRef}
          type="button"
          onClick={() => setIsOpen((previous) => !previous)}
          aria-label={isOpen ? "Close contacts" : "Open contacts"}
          aria-expanded={isOpen}
          aria-controls={isOpen ? panelId : undefined}
          className="flex size-12 cursor-pointer items-center justify-center rounded-full border border-primary bg-primary text-primary-foreground shadow-md transition-all duration-200 hover:opacity-90 motion-safe:active:scale-95"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={isOpen ? "close" : "contact"}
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
              {isOpen ? (
                <FiX size={21} />
              ) : (
                <FiMessageCircle size={21} />
              )}
            </motion.span>
          </AnimatePresence>
        </button>
      </div>
    </>
  );
}