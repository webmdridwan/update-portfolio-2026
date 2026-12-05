"use client";

import { useState, type FormEvent } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  FiMail,
  FiMapPin,
  FiGithub,
  FiLinkedin,
  FiFacebook,
  FiArrowUpRight,
  FiCheckCircle,
  FiAlertCircle,
} from "react-icons/fi";

const email = "webmdridwan20@gmail.com";

interface SocialLink {
  name: string;
  icon: typeof FiGithub;
  href: string;
}

const socialLinks: SocialLink[] = [
  {
    name: "GitHub",
    icon: FiGithub,
    href: "https://github.com/webmdridwan",
  },
  {
    name: "LinkedIn",
    icon: FiLinkedin,
    href: "https://linkedin.com/in/webmdridwan",
  },
  {
    name: "Facebook",
    icon: FiFacebook,
    href: "https://facebook.com/webmdridwan",
  },
];

const inputClass =
  "w-full min-w-0 border border-border bg-background px-3.5 py-3 text-sm text-foreground outline-none transition-colors duration-300 placeholder:text-muted-foreground/60 focus:border-primary focus:ring-2 focus:ring-primary/10";

type SubmitState = "idle" | "submitting" | "not_connected";

const Contact = () => {
  const reduceMotion = useReducedMotion();
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitState("submitting");

    // TODO: Connect Server Action or API route (e.g. Resend / Nodemailer)
    window.setTimeout(() => {
      setSubmitState("not_connected");
    }, 350);
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-border bg-background"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-8 md:px-10 lg:py-20">
        {/* Section Heading */}
        <div className="mb-8 space-y-3 sm:mb-10">
          <div className="flex items-center gap-3">
            <span className="h-0.5 w-6 bg-primary" />

            <span className="text-xs uppercase tracking-widest text-muted-foreground">
              Get in Touch
            </span>
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Let&apos;s Connect
            <span className="text-primary">.</span>
          </h2>
        </div>

        {/* Contact Container */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{
            duration: reduceMotion ? 0 : 0.6,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="grid overflow-hidden border border-border lg:grid-cols-[0.85fr_1.15fr]"
        >
          {/* Left Side - Contact Information */}
          <div className="relative isolate flex min-w-0 flex-col overflow-hidden border-b border-border bg-hover/40 p-5 sm:p-8 lg:border-b-0 lg:border-r lg:p-10">
            {/* Subtle Grid Background */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 opacity-40 [background-image:linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] [background-size:32px_32px] [mask-image:linear-gradient(to_bottom,transparent,black)]"
            />

            {/* Availability */}
            <div className="mb-6 inline-flex items-center gap-2 text-xs text-emerald-600 dark:text-emerald-400">
              <span className="relative flex size-2 shrink-0">
                <span className="absolute size-full animate-ping rounded-full bg-emerald-500 opacity-40 motion-reduce:animate-none" />

                <span className="relative size-2 rounded-full bg-emerald-500" />
              </span>

              Available immediately for full-stack roles
            </div>

            {/* Introduction */}
            <div className="space-y-3">
              <h3 className="max-w-sm text-2xl font-semibold leading-tight tracking-tight text-foreground sm:text-3xl">
                Have a role or project in mind?
              </h3>

              <p className="text-sm leading-6 text-muted-foreground">
                Let&apos;s talk about full-stack opportunities or your next web
                build.
              </p>
            </div>

            {/* Contact Details */}
            <div className="mt-7 space-y-5 border-t border-border pt-7">
              {/* Email */}
              <a
                href={`mailto:${email}`}
                className="group flex items-center gap-3"
              >
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-primary transition-colors duration-300 group-hover:border-primary/40">
                  <FiMail size={18} />
                </div>

                <div className="min-w-0 flex-1 space-y-1">
                  <p className="text-xs text-muted-foreground">Email me</p>

                  <p className="break-all text-sm font-medium text-foreground transition-colors group-hover:text-primary">
                    {email}
                  </p>
                </div>

                <FiArrowUpRight
                  size={16}
                  className="shrink-0 text-muted-foreground transition-all duration-300 group-hover:text-primary motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                />
              </a>

              {/* Location */}
              <div className="flex items-center gap-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-primary">
                  <FiMapPin size={18} />
                </div>

                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">Based in</p>

                  <p className="text-sm font-medium text-foreground">
                    Saudi Arabia
                  </p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-auto pt-8">
              <div className="flex flex-wrap gap-2 border-t border-border pt-5">
                {socialLinks.map((social) =>
                  social.href ? (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      className="flex size-10 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground transition-all duration-300 hover:border-primary/40 hover:text-primary motion-safe:hover:-translate-y-1"
                    >
                      <social.icon size={17} />
                    </a>
                  ) : (
                    <span
                      key={social.name}
                      title={`${social.name} link unavailable`}
                      className="flex size-10 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground/50"
                    >
                      <social.icon size={17} />
                    </span>
                  )
                )}
              </div>
            </div>
          </div>

          {/* Right Side - Contact Form */}
          <div className="min-w-0 bg-card p-5 sm:p-8 lg:p-10">
            <h3 className="mb-6 text-lg font-semibold text-foreground">
              Send a message
            </h3>

            <form className="space-y-5" onSubmit={handleSubmit}>
              {/* Name & Email */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="min-w-0 space-y-2">
                  <label
                    htmlFor="name"
                    className="block text-xs font-medium text-foreground"
                  >
                    Name
                  </label>

                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Your name"
                    autoComplete="name"
                    required
                    value={formData.name}
                    onChange={(e) => {
                      setFormData((prev) => ({ ...prev, name: e.target.value }));
                      if (submitState !== "idle") setSubmitState("idle");
                    }}
                    className={inputClass}
                  />
                </div>

                <div className="min-w-0 space-y-2">
                  <label
                    htmlFor="email"
                    className="block text-xs font-medium text-foreground"
                  >
                    Email
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Your email"
                    autoComplete="email"
                    required
                    value={formData.email}
                    onChange={(e) => {
                      setFormData((prev) => ({
                        ...prev,
                        email: e.target.value,
                      }));
                      if (submitState !== "idle") setSubmitState("idle");
                    }}
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="space-y-2">
                <label
                  htmlFor="subject"
                  className="block text-xs font-medium text-foreground"
                >
                  Subject
                </label>

                <input
                  id="subject"
                  name="subject"
                  type="text"
                  placeholder="Full-Stack role or project inquiry"
                  required
                  value={formData.subject}
                  onChange={(e) => {
                    setFormData((prev) => ({
                      ...prev,
                      subject: e.target.value,
                    }));
                    if (submitState !== "idle") setSubmitState("idle");
                  }}
                  className={inputClass}
                />
              </div>

              {/* Message */}
              <div className="space-y-2">
                <label
                  htmlFor="message"
                  className="block text-xs font-medium text-foreground"
                >
                  Message
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="How can I help you?"
                  required
                  value={formData.message}
                  onChange={(e) => {
                    setFormData((prev) => ({
                      ...prev,
                      message: e.target.value,
                    }));
                    if (submitState !== "idle") setSubmitState("idle");
                  }}
                  className={`${inputClass} resize-none`}
                />
              </div>

              {/* Status Feedback */}
              {submitState === "not_connected" && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-md border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-700 dark:text-amber-300"
                >
                  <FiAlertCircle className="mt-0.5 size-4 shrink-0" />
                  <div>
                    Form delivery service is not connected yet. Please email{" "}
                    <a
                      href={`mailto:${email}`}
                      className="font-medium underline"
                    >
                      {email}
                    </a>{" "}
                    directly.
                  </div>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={submitState === "submitting"}
                className="group flex min-h-12 w-full cursor-pointer items-center justify-center gap-3 bg-primary px-5 py-3 text-sm font-medium text-white transition-all duration-300 enabled:hover:opacity-90 motion-safe:enabled:active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {submitState === "submitting" ? (
                  <>
                    <FiCheckCircle size={18} className="animate-pulse" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <FiArrowUpRight
                      size={18}
                      className="transition-transform duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                    />
                  </>
                )}
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;