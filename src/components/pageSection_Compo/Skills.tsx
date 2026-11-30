"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  FiCode,
  FiLayout,
  FiServer,
  FiShield,
  FiDatabase,
  FiLayers,
  FiGitBranch,
  FiCloud,
} from "react-icons/fi";

const skills = [
  {
    id: 1,
    title: "Foundation",
    icon: FiCode,
    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
    ],
  },
  {
    id: 2,
    title: "Frontend",
    icon: FiLayout,
    technologies: [
      "React.js",
      "Next.js",
      "Tailwind CSS",
    ],
  },
  {
    id: 3,
    title: "Backend",
    icon: FiServer,
    technologies: [
      "Node.js",
      "Express.js",
      "REST APIs",
    ],
  },
  {
    id: 4,
    title: "Authentication",
    icon: FiShield,
    technologies: [
      "Better Auth",
      "JWT",
    ],
  },
  {
    id: 5,
    title: "Database",
    icon: FiDatabase,
    technologies: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
    ],
  },
  {
    id: 6,
    title: "ORM / BaaS",
    icon: FiLayers,
    technologies: [
      "Prisma",
      "Firebase",
    ],
  },
  {
    id: 7,
    title: "Development Tools",
    icon: FiGitBranch,
    technologies: [
      "Git",
      "GitHub",
      "Postman",
    ],
  },
  {
    id: 8,
    title: "Cloud & Deployment",
    icon: FiCloud,
    technologies: [
      "DigitalOcean",
      "AWS",
    ],
  },
];

const Skills = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="skills"
      className="scroll-mt-20 border-t border-border bg-background"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-8 md:px-10 lg:py-20">

        {/* Section Heading */}
        <div className="mb-8 space-y-3 sm:mb-10">
          <div className="flex items-center gap-3">
            <span className="h-0.5 w-6 bg-primary" />

            <span className="text-xs uppercase tracking-widest text-muted-foreground">
              My Tech Stack
            </span>
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Technical Skills
            <span className="text-primary">.</span>
          </h2>

          <p className="text-sm leading-6 text-muted-foreground">
            Technologies and tools I work with.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">

          {skills.map((skill, index) => (
            <motion.article
              key={skill.id}
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, y: 15 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: reduceMotion ? 0 : 0.5,
                delay: reduceMotion ? 0 : (index % 3) * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group min-w-0 rounded-xl border border-border bg-card/50 p-4 transition-[translate,border-color,box-shadow] duration-300 ease-out hover:border-primary/40 hover:shadow-sm motion-safe:hover:-translate-y-0.5 sm:p-5"
            >

              {/* Category Heading */}
              <div className="mb-4 flex items-center gap-3">

                {/* Category Icon */}
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-border bg-primary/5 text-primary transition-colors duration-300 group-hover:border-primary/30 group-hover:bg-primary/10">
                  <skill.icon
                    size={19}
                    className="transition-transform duration-300 motion-safe:group-hover:scale-110"
                  />
                </div>

                <h3 className="text-sm font-semibold text-foreground sm:text-base">
                  {skill.title}
                </h3>
              </div>

              {/* Technology Tags */}
              <div className="flex flex-wrap gap-2">

                {skill.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="cursor-default rounded-md border border-border bg-hover/50 px-2.5 py-1.5 text-[11px] leading-none text-muted-foreground transition-colors duration-200 hover:border-primary/30 hover:bg-primary/5 hover:text-primary sm:text-xs"
                  >
                    {technology}
                  </span>
                ))}

              </div>
            </motion.article>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Skills;