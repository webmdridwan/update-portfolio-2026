"use client";

import { motion, useReducedMotion } from "motion/react";
import type { IconType } from "react-icons";

import {
  FiCode,
  FiLayout,
  FiServer,
  FiShield,
  FiDatabase,
  FiLayers,
  FiGitBranch,
  FiCloud,
  FiGlobe,
} from "react-icons/fi";

import {
  SiCss,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiJsonwebtokens,
  SiPostgresql,
  SiMysql,
  SiMongodb,
  SiPrisma,
  SiFirebase,
  SiGit,
  SiGithub,
  SiPostman,
  SiDigitalocean,
} from "react-icons/si";

import { FaAws } from "react-icons/fa";

interface TechItem {
  name: string;
  icon: IconType;
  color?: string;
}

interface SkillCategory {
  title: string;
  icon: IconType;
  technologies: TechItem[];
}

const skills: SkillCategory[] = [
  {
    title: "Foundation",
    icon: FiCode,
    technologies: [
      { name: "CSS", icon: SiCss, color: "#1572B6" },
      { name: "JavaScript", icon: SiJavascript, color: "#EAB308" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
    ],
  },
  {
    title: "Frontend",
    icon: FiLayout,
    technologies: [
      { name: "React", icon: SiReact, color: "#0891B2" },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
    ],
  },
  {
    title: "Backend",
    icon: FiServer,
    technologies: [
      { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
      { name: "Express.js", icon: SiExpress },
      { name: "REST APIs", icon: FiGlobe },
    ],
  },
  {
    title: "Authentication",
    icon: FiShield,
    technologies: [
      { name: "Better Auth", icon: FiShield },
      { name: "JWT", icon: SiJsonwebtokens },
    ],
  },
  {
    title: "Database",
    icon: FiDatabase,
    technologies: [
      { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
      { name: "MySQL", icon: SiMysql, color: "#4479A1" },
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
    ],
  },
  {
    title: "ORM / BaaS",
    icon: FiLayers,
    technologies: [
      { name: "Prisma", icon: SiPrisma },
      { name: "Firebase", icon: SiFirebase, color: "#F59E0B" },
    ],
  },
  {
    title: "Development Tools",
    icon: FiGitBranch,
    technologies: [
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "GitHub", icon: SiGithub },
      { name: "Postman", icon: SiPostman, color: "#FF6C37" },
    ],
  },
  {
    title: "Cloud & Deployment",
    icon: FiCloud,
    technologies: [
      { name: "DigitalOcean", icon: SiDigitalocean, color: "#0080FF" },
      { name: "AWS", icon: FaAws, color: "#F59E0B" },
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

            <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              My Tech Stack
            </span>
          </div>

          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Technical Skills
            <span className="text-primary">.</span>
          </h2>

          <p className="text-sm text-muted-foreground">
            Technologies and tools I work with across frontend, backend, and
            databases.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {skills.map((skill, index) => (
            <motion.article
              key={skill.title}
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: reduceMotion ? 0 : 0.5,
                delay: reduceMotion ? 0 : (index % 3) * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group border border-border bg-card/50 p-5 transition-[border-color,box-shadow,translate] duration-300 hover:border-primary/40 hover:shadow-sm motion-safe:hover:-translate-y-1"
            >
              {/* Category */}
              <div className="mb-4 flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-lg border border-border bg-primary/5 text-primary">
                  <skill.icon size={19} />
                </div>

                <h3 className="text-sm font-semibold">{skill.title}</h3>
              </div>

              {/* Technologies */}
              <div className="flex flex-wrap gap-2">
                {skill.technologies.map((tech) => {
                  const IconComponent = tech.icon;

                  return (
                    <div
                      key={tech.name}
                      className="flex cursor-default items-center gap-2 rounded-md border border-border bg-background px-2.5 py-1.5 transition-colors duration-300 hover:border-primary/40 hover:bg-primary/5"
                    >
                      <IconComponent
                        size={14}
                        style={tech.color ? { color: tech.color } : undefined}
                      />

                      <span className="text-xs text-muted-foreground">
                        {tech.name}
                      </span>
                    </div>
                  );
                })}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;