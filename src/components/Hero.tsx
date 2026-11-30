import LetterGlitch from "@/components/LetterGlitch";
import DeveloperTerminal from "./DeveloperTerminal";
import {
  FiArrowRight,
  FiMail,
  FiDownload,
} from "react-icons/fi";

const Hero = () => {
  const technologies = [
    "TypeScript",
    "Next.js",
    "Node.js",
    "PostgreSQL",
    "Prisma",
  ];

  return (
    <section className="relative isolate overflow-hidden bg-background">

      {/* Letter Glitch Background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <LetterGlitch
          baseColor="#71717a"
          glitchColors={["#059669", "#34d399", "#a1a1aa"]}
          fontSize={14}
          spacing={0.6}
          density={0.9}
          speed={0.5}
          baseOpacity={0.08}
          glitchAmount={0.2}
          centerFade={0.8}
          smooth={true}
          interactive={false}
          clickEffect="none"
          lightMode={true}
        />
      </div>

      {/* Hero Content */}
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:gap-12 sm:px-8 sm:py-16 md:px-10 lg:min-h-[85vh] lg:grid-cols-2 lg:gap-10 lg:py-20 xl:gap-16 xl:py-24">

        {/* Left Side - Text Content */}
        <div className="min-w-0 space-y-5 sm:space-y-6">

          {/* Current Working Status */}
          <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-border px-3 py-1.5 text-[10px] leading-relaxed text-muted-foreground sm:text-xs">

            <span className="size-2 shrink-0 animate-pulse rounded-full bg-emerald-500 motion-reduce:animate-none" />

            <span>
              Currently working as a Frontend Developer
            </span>

          </div>

          {/* Main Heading */}
          <h1 className="text-[clamp(2rem,8vw,3.75rem)] font-bold leading-[1.12] tracking-tight text-foreground lg:text-5xl xl:text-6xl">
            Full-Stack
            <br />
            Developer
          </h1>

          {/* Subtitle */}
          <h2 className="max-w-xl text-base font-medium leading-relaxed text-muted-foreground sm:text-lg xl:text-xl">
            Building modern, scalable web applications.
          </h2>

          {/* Description */}
          <p className="max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            I build modern, scalable web applications from responsive frontend
            interfaces to backend APIs, authentication, databases and production
            deployment.
          </p>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-2 pt-2 sm:flex sm:flex-wrap sm:items-center sm:gap-3">

            {/* View Projects */}
            <a
              href="#projects"
              className="group inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg bg-primary px-2 py-3 text-xs font-medium text-primary-foreground transition-all duration-200 hover:opacity-90 active:scale-95 sm:gap-2 sm:px-5 sm:text-sm"
            >
              View My Work

              <FiArrowRight className="shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
            </a>

            {/* Contact Button */}
            <a
              href="#contact"
              className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg border border-border bg-card px-2 py-3 text-xs font-medium text-foreground transition-all duration-200 hover:bg-hover active:scale-95 sm:gap-2 sm:px-5 sm:text-sm"
            >
              <FiMail className="shrink-0" />

              Contact Me
            </a>

          </div>



        </div>

        {/* Right Side - Developer Terminal */}
        <div className="mx-auto w-full min-w-0 max-w-xl lg:mx-0 lg:max-w-none">
          <DeveloperTerminal />
        </div>

      </div>
    </section>
  );
};

export default Hero;