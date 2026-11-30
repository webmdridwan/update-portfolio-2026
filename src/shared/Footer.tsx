import Link from "next/link";
import {
  FiGithub,
  FiLinkedin,
  FiMail,
  FiDownload,
  FiArrowUp,
} from "react-icons/fi";

const socialLinks = [
  {
    name: "GitHub",
    icon: FiGithub,
    href: "https://github.com/",
  },
  {
    name: "LinkedIn",
    icon: FiLinkedin,
    href: "https://linkedin.com/",
  },
  {
    name: "Email",
    icon: FiMail,
    href: "mailto:your@email.com",
  },
];

const quickLinks = [
  { name: "About", href: "/#about" },
  { name: "Projects", href: "/#projects" },
  { name: "Contact", href: "/#contact" },
];

export default function Footer() {
  return (
    <footer className="relative isolate mt-auto overflow-hidden border-t border-border bg-card/50 text-foreground">

      {/* Animated Grid Background */}
      <div
        aria-hidden="true"
        className="footer-grid pointer-events-none absolute inset-0 -z-10"
      />

      {/* Footer Container */}
      <div className="relative mx-auto max-w-7xl px-4 py-8 sm:px-8 md:px-10 lg:py-10">

        {/* Footer Content */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">

          {/* Personal Information */}
          <div className="space-y-3">
            <Link
              href="/"
              className="font-mono text-base font-semibold tracking-tight"
            >
              Web-mdridwan
              <span className="text-primary">.</span>
            </Link>

            <p className="text-sm font-medium text-foreground">
              Full-Stack Developer
            </p>

            <p className="max-w-xs text-sm leading-6 text-muted-foreground">
              Building modern, reliable and user-friendly
              web applications.
            </p>
          </div>

          {/* Social Links */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold">
              Connect with me
            </h3>

            <div className="flex flex-wrap items-center gap-2">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target={
                    social.name === "Email"
                      ? undefined
                      : "_blank"
                  }
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="group flex size-10 items-center justify-center rounded-lg border border-border bg-background/70 text-muted-foreground backdrop-blur-sm transition-[color,background-color,border-color,translate] duration-300 hover:border-primary/40 hover:bg-primary/5 hover:text-primary motion-safe:hover:-translate-y-1"
                >
                  <social.icon
                    size={17}
                    className="transition-transform duration-300 motion-safe:group-hover:scale-110"
                  />
                </a>
              ))}
            </div>

            <p className="text-xs leading-6 text-muted-foreground">
              Let&apos;s build something together.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold">
              Quick Links
            </h3>

            <div className="flex flex-wrap gap-x-5 gap-y-3">
              {quickLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-sm text-muted-foreground transition-colors duration-200 hover:text-primary"
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Download CV */}
            <a
              href="/resume.pdf"
              download
              className="group inline-flex min-h-10 items-center gap-2 rounded-lg border border-border bg-background/70 px-4 py-2 text-xs font-medium backdrop-blur-sm transition-colors duration-300 hover:border-primary/40 hover:bg-primary/5 hover:text-primary"
            >
              <FiDownload
                size={15}
                className="transition-transform duration-300 motion-safe:group-hover:translate-y-0.5"
              />

              Download CV
            </a>
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="mt-8 flex flex-col gap-4 border-t border-border pt-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">

          <p>
            © 2026 Web-mdridwan. All rights reserved.
          </p>

          {/* Back to Top */}
          <Link
            href="/#home"
            className="group inline-flex w-fit items-center gap-2 transition-colors duration-300 hover:text-primary"
          >
            Back to top

            <FiArrowUp
              size={15}
              className="transition-transform duration-300 motion-safe:group-hover:-translate-y-1"
            />
          </Link>

        </div>
      </div>
    </footer>
  );
}