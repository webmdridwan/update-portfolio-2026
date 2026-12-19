"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";

import {
  FiGithub,
  FiArrowUpRight,
  FiArrowRight,
  FiClock,
} from "react-icons/fi";

import AccessGate from "../AccessGate";

interface ProjectItem {
  id: number;
  title: string;
  category: string;
  description: string;
  image: string;
  technologies: string[];
  github: string;
  live: string;
  status?: "Live" | "Coming Soon";
}

const projects: ProjectItem[] = [
  {
    id: 1,
    title: "ShopVibe",
    category: "Full-Stack E-Commerce",
    description:
      "Modern e-commerce storefront and admin dashboard built with structured product workflows and responsive UI.",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&auto=format&fit=crop&q=85",
    technologies: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Tailwind CSS"],
    github: "",
    live: "",
    status: "Coming Soon",
  },
  {
    id: 2,
    title: "Blog API",
    category: "Backend Development",
    description:
      "REST API with authentication, post management, and relational database integration.",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&auto=format&fit=crop&q=85",
    technologies: ["Node.js", "Express.js", "Prisma", "PostgreSQL"],
    github: "",
    live: "",
    status: "Coming Soon",
  },
  {
    id: 3,
    title: "Task Manager",
    category: "Full-Stack Development",
    description:
      "Project and task management application with role-based access and RESTful backend endpoints.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&auto=format&fit=crop&q=85",
    technologies: ["React", "TypeScript", "Node.js", "PostgreSQL"],
    github: "",
    live: "",
    status: "Coming Soon",
  },
  {
    id: 4,
    title: "Personal Portfolio",
    category: "Frontend & Next.js",
    description:
      "Responsive developer portfolio with smooth motion transitions, modular components, and clean architecture.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&auto=format&fit=crop&q=85",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Motion"],
    github: "",
    live: "",
    status: "Coming Soon",
  },
];

const Projects = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="projects"
      className="scroll-mt-20 border-t border-border bg-background"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-8 md:px-10 lg:py-20">
        {/* Section Heading */}
        <div className="mb-8 space-y-3 sm:mb-10">
          <div className="flex items-center gap-3">
            <span className="h-0.5 w-6 bg-primary" />

            <span className="text-xs uppercase tracking-widest text-muted-foreground">
              Portfolio
            </span>
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Featured Projects
            <span className="text-primary">.</span>
          </h2>

          <p className="text-sm leading-6 text-muted-foreground">
            A selection of projects I&apos;ve built and worked on. Live links and
            repositories are being connected progressively.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:gap-6">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: reduceMotion ? 0 : 0.6,
                delay: reduceMotion ? 0 : (index % 2) * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group flex min-w-0 flex-col overflow-hidden rounded-0 border border-border bg-card/50 transition-[translate,border-color,box-shadow] duration-500 ease-out hover:border-primary/40 hover:shadow-md motion-safe:hover:-translate-y-1"
            >
              {/* Project Image */}
              <div className="relative aspect-video overflow-hidden border-b border-border bg-hover">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover object-top transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.04]"
                />
              </div>

              {/* Project Content */}
              <div className="flex flex-1 flex-col gap-4 p-4 sm:p-5">
                {/* Project Information */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
                      {project.category}
                    </span>

                    {project.status === "Coming Soon" && !project.live && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-border bg-background/70 px-2 py-0.5 text-[10px] text-muted-foreground">
                        <FiClock size={10} />
                        Links Soon
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg font-semibold tracking-tight text-foreground transition-colors duration-300 group-hover:text-primary sm:text-xl">
                    {project.title}
                  </h3>

                  <p className="text-xs leading-6 text-muted-foreground sm:text-sm">
                    {project.description}
                  </p>
                </div>

                {/* Technology Stack */}
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-0 border border-border bg-background/50 px-2.5 py-1 text-[10px] text-muted-foreground transition-colors duration-300 hover:border-primary/40 hover:text-primary sm:text-xs"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                {/* Project Links */}
                <div className="mt-auto flex items-center justify-between gap-3 border-t border-border pt-4">
                  {/* Source Code */}
                  <AccessGate
                    url={project.github}
                    title={`${project.title} - Source Code`}
                  >
                    <button
                      type="button"
                      className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-muted-foreground transition-colors duration-300 hover:text-foreground sm:text-sm"
                    >
                      <FiGithub size={16} />
                      Source Code
                    </button>
                  </AccessGate>

                  {/* Live Demo */}
                  <AccessGate
                    url={project.live}
                    title={`${project.title} - Live Demo`}
                  >
                    <button
                      type="button"
                      className="group/link inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-primary transition-opacity duration-300 hover:opacity-80 sm:text-sm"
                    >
                      Live Demo

                      <FiArrowUpRight
                        size={16}
                        className="transition-transform duration-300 motion-safe:group-hover/link:-translate-y-0.5 motion-safe:group-hover/link:translate-x-0.5"
                      />
                    </button>
                  </AccessGate>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* View All Projects Button */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.5,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mt-8 flex justify-center sm:mt-10 lg:mt-12"
        >

          <Link
            scroll={true}
            href="/all-projects"
            className="group inline-flex min-h-11 w-full items-center justify-center gap-3 border border-border bg-card px-6 py-3 text-sm font-medium text-foreground transition-[background-color,color,border-color,translate,scale] duration-300 ease-out hover:border-primary hover:bg-primary hover:text-primary-foreground motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-[0.97] sm:w-auto"
          >
            View All Projects

            <FiArrowRight
              size={17}
              className="transition-transform duration-300 ease-out motion-safe:group-hover:translate-x-1"
            />
          </Link>

          




        </motion.div>
      </div>
    </section>
  );
};

export default Projects;