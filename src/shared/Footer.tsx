import Link from "next/link";
import {
  FiGithub,
  FiLinkedin,
  FiMail,
  FiDownload,
  FiArrowUp,
} from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-secondary/50 text-foreground">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* Personal Information */}
          <div className="space-y-2">
            <Link href="/" className="font-semibold tracking-tight">
              Web-mdridwan
              <span className="text-primary">.</span>
            </Link>

            <p className="text-sm text-muted">Full Stack Developer</p>

            <p className="max-w-xs text-xs leading-relaxed text-muted">
              Building modern, scalable and user-friendly web applications.
            </p>
          </div>

          {/* Social Links */}
          <div className="space-y-3">
            <h3 className="text-sm font-medium">Connect with me</h3>

            <div className="flex items-center gap-2">
              <a
                href="https://github.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="rounded-md border border-border p-2 shadow-xs transition-colors hover:bg-hover"
              >
                <FiGithub size={17} />
              </a>

              <a
                href="https://linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="rounded-md border border-border p-2 shadow-xs transition-colors hover:bg-hover"
              >
                <FiLinkedin size={17} />
              </a>

              <a
                href="mailto:your@email.com"
                aria-label="Email"
                className="rounded-md border border-border p-2 shadow-xs transition-colors hover:bg-hover"
              >
                <FiMail size={17} />
              </a>
            </div>

            <p className="text-xs text-muted">
              Let&apos;s build something together.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h3 className="text-sm font-medium">Quick Links</h3>

            <div className="flex flex-wrap gap-4 text-xs text-muted">
              <Link href="#about" className="hover:text-foreground">
                About
              </Link>

              <Link href="#projects" className="hover:text-foreground">
                Projects
              </Link>

              <Link href="#contact" className="hover:text-foreground">
                Contact
              </Link>
            </div>

            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center gap-2 rounded-md border border-border px-3 py-2 text-xs shadow-xs transition-colors hover:bg-hover"
            >
              <FiDownload size={14} />
              Download CV
            </a>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="mt-8 flex flex-col gap-4 border-t border-border pt-5 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Web-mdridwan. All rights reserved.</p>

          <Link
            href="#home"
            className="flex items-center gap-2 transition-colors hover:text-foreground"
          >
            Back to top
            <FiArrowUp size={14} />
          </Link>
        </div>
      </div>
    </footer>
  );
}
