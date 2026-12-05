"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useReducedMotion } from "motion/react";
import { FiArrowUpRight, FiMapPin } from "react-icons/fi";

interface ExperienceItem {
  id: number;
  role: string;
  company: string;
  website: string;
  duration: string;
  location: string;
  type: string;
  current: boolean;
  description: string;
  technologies: string[];
}

const experiences: ExperienceItem[] = [
  {
    id: 1,
    role: "Full-Stack Developer",
    company: "Your Previous / Latest Company",
    website: "",
    duration: "2025 - 2026",
    location: "Remote",
    type: "Full-time",
    current: false,
    description:
      "Built responsive Next.js and React interfaces integrated with REST APIs, authentication, and PostgreSQL/Prisma data workflows.",
    technologies: ["React", "Next.js", "TypeScript", "Node.js", "PostgreSQL", "Prisma"],
  },
  {
    id: 2,
    role: "Junior Full-Stack Developer",
    company: "Tech Solutions",
    website: "",
    duration: "2024 - 2025",
    location: "Dhaka, Bangladesh",
    type: "Full-time",
    current: false,
    description:
      "Developed REST APIs, authentication systems, and relational database solutions for web applications.",
    technologies: ["Node.js", "Express.js", "PostgreSQL", "Prisma"],
  },
  {
    id: 3,
    role: "Junior Frontend Developer",
    company: "Digital Studio",
    website: "",
    duration: "2023 - 2024",
    location: "Remote",
    type: "Part-time",
    current: false,
    description: "Built reusable UI components and responsive websites.",
    technologies: ["React", "TypeScript", "Tailwind CSS"],
  },
  {
    id: 4,
    role: "Web Development Intern",
    company: "Creative IT Solutions",
    website: "",
    duration: "2022 - 2023",
    location: "Dhaka, Bangladesh",
    type: "Internship",
    current: false,
    description: "Worked on website layouts, debugging, and core web development tasks.",
    technologies: ["HTML", "CSS", "JavaScript", "Git"],
  },
];

const Experience = () => {
  const timelineRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 70%"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
  });

  return (
    <section
      id="experience"
      className="scroll-mt-20 border-t border-border bg-background"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-8 md:px-10 lg:py-20">
        {/* Section Heading */}
        <div className="mb-8 space-y-3 sm:mb-10">
          <div className="flex items-center gap-3">
            <span className="h-0.5 w-6 bg-primary" />

            <span className="text-xs uppercase tracking-widest text-muted-foreground">
              Professional Journey
            </span>
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Work Experience
            <span className="text-primary">.</span>
          </h2>
        </div>

        {/* Timeline Container */}
        <div ref={timelineRef} className="relative">
          {/* Static Timeline */}
          <div className="pointer-events-none absolute bottom-0 left-[5px] top-2 w-px bg-border" />

          {/* Animated Tracing Beam */}
          <motion.div
            style={{ scaleY }}
            className="pointer-events-none absolute bottom-0 left-[5px] top-2 w-px origin-top bg-linear-to-b from-primary via-primary to-primary/30 motion-reduce:hidden"
          />

          {/* Experience Items */}
          <div className="space-y-6 sm:space-y-8">
            {experiences.map((experience) => (
              <div key={experience.id} className="relative pl-7 sm:pl-9">
                {/* Timeline Indicator */}
                <div
                  className={`absolute left-0 top-2 z-10 size-[11px] rounded-full border-2 bg-background ${
                    experience.current
                      ? "border-primary"
                      : "border-muted-foreground/50"
                  }`}
                >
                  {experience.current && (
                    <span className="absolute -inset-1 animate-ping rounded-full border border-primary/50 motion-reduce:animate-none" />
                  )}
                </div>

                {/* Experience Content */}
                <motion.article
                  initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.35,
                    ease: "easeOut",
                  }}
                  className="group space-y-3 border-b border-border pb-6 sm:pb-8"
                >
                  {/* Duration & Employment Type */}
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[11px] text-muted-foreground sm:text-xs">
                    <span className="font-medium">{experience.duration}</span>

                    <span className="size-1 rounded-full bg-muted-foreground/50" />

                    <span>{experience.type}</span>

                    {experience.current && (
                      <span className="inline-flex items-center gap-1.5 text-primary">
                        <span className="size-1.5 animate-pulse rounded-full bg-primary motion-reduce:animate-none" />
                        Current
                      </span>
                    )}
                  </div>

                  {/* Position & Company */}
                  <div className="space-y-1.5">
                    <h3 className="text-base font-semibold tracking-tight text-foreground sm:text-xl">
                      {experience.role}
                    </h3>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                      {experience.website ? (
                        <a
                          href={experience.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                        >
                          {experience.company}

                          <FiArrowUpRight size={14} />
                        </a>
                      ) : (
                        <span className="text-sm font-medium text-primary">
                          {experience.company}
                        </span>
                      )}

                      <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                        <FiMapPin size={12} />

                        {experience.location}
                      </span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="max-w-3xl text-xs leading-relaxed text-muted-foreground sm:text-sm sm:leading-7">
                    {experience.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-1.5 pt-1 sm:gap-2">
                    {experience.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-md border border-border bg-card/50 px-2.5 py-1 text-[10px] text-muted-foreground transition-colors duration-200 hover:border-primary/40 hover:text-primary sm:text-xs"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </motion.article>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;