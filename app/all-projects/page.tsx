"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";

import { FiArrowUpRight, FiGithub, FiClock } from "react-icons/fi";
import AccessGate from "@/src/components/AccessGate";

type Category = "All" | "Frontend" | "Backend" | "Full-Stack";

interface ProjectItem {
  id: number;
  title: string;
  category: Exclude<Category, "All">;
  description: string;
  image: string;
  technologies: string[];
  github: string;
  live: string;
  status?: "Live" | "Links Soon";
}

const categories: Category[] = ["All", "Frontend", "Backend", "Full-Stack"];

const projects: ProjectItem[] = [
  {
    id: 1,
    title: "ShopVibe",
    category: "Full-Stack",
    description:
      "Modern e-commerce platform with a storefront and admin dashboard.",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&q=85",
    technologies: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Tailwind CSS"],
    github: "",
    live: "",
    status: "Links Soon",
  },
  {
    id: 2,
    title: "Blog API",
    category: "Backend",
    description:
      "REST API with authentication, post management and database integration.",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&q=85",
    technologies: ["Express.js", "Prisma", "PostgreSQL"],
    github: "",
    live: "",
    status: "Links Soon",
  },
  {
    id: 3,
    title: "Task Manager",
    category: "Full-Stack",
    description: "Project and task management system with role-based access.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=85",
    technologies: ["React", "Node.js", "TypeScript", "PostgreSQL"],
    github: "",
    live: "",
    status: "Links Soon",
  },
  {
    id: 4,
    title: "Personal Portfolio",
    category: "Frontend",
    description:
      "Minimal developer portfolio with responsive design and smooth animations.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&q=85",
    technologies: ["Next.js", "Tailwind CSS", "Motion"],
    github: "",
    live: "",
    status: "Links Soon",
  },
  {
    id: 5,
    title: "Fashion Store",
    category: "Frontend",
    description:
      "Responsive fashion storefront with a clean shopping experience.",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200&q=85",
    technologies: ["React", "Tailwind CSS", "TypeScript"],
    github: "",
    live: "",
    status: "Links Soon",
  },
  {
    id: 6,
    title: "Todo API",
    category: "Backend",
    description:
      "Task management REST API with CRUD operations and database integration.",
    image:
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=1200&q=85",
    technologies: ["Express.js", "PostgreSQL", "TypeScript"],
    github: "",
    live: "",
    status: "Links Soon",
  },
  {
    id: 7,
    title: "Admin Dashboard",
    category: "Frontend",
    description:
      "Responsive dashboard for analytics, reports and data management.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=85",
    technologies: ["React", "TypeScript", "Tailwind CSS"],
    github: "",
    live: "",
    status: "Links Soon",
  },
  {
    id: 8,
    title: "Authentication API",
    category: "Backend",
    description:
      "Authentication system with session management and role-based access.",
    image:
      "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=1200&q=85",
    technologies: ["Better Auth", "Prisma", "Node.js"],
    github: "",
    live: "",
    status: "Links Soon",
  },
  {
    id: 9,
    title: "Inventory System",
    category: "Full-Stack",
    description:
      "Inventory management application for products, stock and orders.",
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1200&q=85",
    technologies: ["Next.js", "Prisma", "PostgreSQL"],
    github: "",
    live: "",
    status: "Links Soon",
  },
];

export default function AllProjects() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const reduceMotion = useReducedMotion();

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <main className="min-h-screen min-w-0 bg-background">
      {/* ========================================
          PAGE HEADER
      ======================================== */}
      <section className="relative isolate overflow-hidden border-b border-border">
        {/* Grid Background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 opacity-50 bg-size-[40px_40px] bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] mask-[linear-gradient(to_bottom,black,transparent)]"
        />

        <div className="mx-auto max-w-7xl px-4 py-7 sm:px-8 sm:py-12 md:px-10 lg:py-16">
          {/* Page Heading */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 15 }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: reduceMotion ? 0 : 0.5,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="space-y-3 sm:space-y-4"
          >
            <div className="flex items-center gap-3">
              <span className="h-0.5 w-6 bg-primary" />

              <span className="text-[10px] uppercase tracking-widest text-muted-foreground sm:text-xs">
                My Portfolio
              </span>
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              All Projects
              <span className="text-primary">.</span>
            </h1>

            <p className="max-w-xl text-xs leading-6 text-muted-foreground sm:text-sm sm:leading-7 lg:text-base">
              Explore my work across frontend, backend and full-stack
              development. Live links and repositories will be added
              progressively.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ========================================
          PROJECTS SECTION
      ======================================== */}
      <section className="mx-auto max-w-7xl px-4 py-5 sm:px-8 sm:py-8 md:px-10 lg:py-12">
        {/* Category Filters */}
        <div className="mb-5 flex flex-col gap-3 border-b border-border pb-4 sm:mb-8 sm:flex-row sm:items-center sm:justify-between sm:pb-6">
          {/* Filter Buttons */}
          <div className="grid w-full grid-cols-[0.65fr_1fr_1fr_1.2fr] gap-1.5 sm:flex sm:w-auto sm:gap-2">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
                className={`relative isolate flex min-h-10 min-w-0 cursor-pointer items-center justify-center overflow-hidden whitespace-nowrap rounded-md border px-1 py-2 text-[10px] font-medium transition-colors duration-300 min-[380px]:text-xs sm:rounded-lg sm:px-4 sm:text-sm ${
                  activeCategory === category
                    ? "border-primary text-primary-foreground"
                    : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"
                }`}
              >
                {/* Animated Active Background */}
                {activeCategory === category && (
                  <motion.span
                    layoutId={
                      reduceMotion ? undefined : "active-project-filter"
                    }
                    className="absolute inset-0 -z-10 rounded-md bg-primary"
                    transition={{
                      duration: reduceMotion ? 0 : 0.25,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  />
                )}

                {category}
              </button>
            ))}
          </div>

          {/* Project Count */}
          <p
            aria-live="polite"
            className="shrink-0 text-[11px] text-muted-foreground sm:text-sm"
          >
            Showing{" "}
            <span className="font-semibold text-foreground">
              {filteredProjects.length}
            </span>{" "}
            of {projects.length} projects
          </p>
        </div>

        {/* ========================================
            PROJECTS GRID
        ======================================== */}
        <motion.div
          layout={!reduceMotion}
          className="relative grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.article
                layout={!reduceMotion}
                key={project.id}
                initial={reduceMotion ? false : { opacity: 0, y: 15 }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                exit={{
                  opacity: 0,
                  scale: reduceMotion ? 1 : 0.96,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.35,
                  delay: reduceMotion ? 0 : (index % 3) * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group flex min-w-0 flex-col overflow-hidden rounded-xl border border-border bg-card/50 transition-[border-color,box-shadow,translate] duration-300 hover:border-primary/40 hover:shadow-md motion-safe:hover:-translate-y-1"
              >
                {/* Project Image */}
                <div className="relative aspect-video w-full overflow-hidden border-b border-border bg-hover">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                    className="object-cover object-center transition-[scale] duration-700 ease-out motion-safe:group-hover:scale-105"
                  />
                </div>

                {/* Project Content */}
                <div className="flex flex-1 flex-col gap-3 p-4 sm:gap-4 sm:p-5">
                  {/* Project Information */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] uppercase tracking-wider text-primary">
                        {project.category}
                      </span>

                      {project.status === "Links Soon" &&
                        !project.github &&
                        !project.live && (
                          <span className="inline-flex items-center gap-1 rounded-full border border-border bg-background/70 px-2 py-0.5 text-[10px] text-muted-foreground">
                            <FiClock size={10} />
                            Links Soon
                          </span>
                        )}
                    </div>

                    <h2 className="break-words text-base font-semibold tracking-tight text-foreground transition-colors duration-300 group-hover:text-primary sm:text-lg">
                      {project.title}
                    </h2>

                    <p className="text-xs leading-6 text-muted-foreground sm:text-sm">
                      {project.description}
                    </p>
                  </div>

                  {/* Technology Stack */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-md border border-border bg-background/50 px-2 py-1 text-[10px] text-muted-foreground transition-colors duration-300 hover:border-primary/40 hover:text-primary sm:px-2.5"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>

                  {/* Project Links */}
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-x-2 gap-y-3 border-t border-border pt-3 sm:pt-4">
                    {/* Source Code */}
                    <AccessGate
                      url={project.github}
                      title={`${project.title} - Source Code`}
                    >
                      <button
                        type="button"
                        className="inline-flex min-h-8 cursor-pointer items-center gap-1.5 whitespace-nowrap text-[11px] font-medium text-muted-foreground transition-colors hover:text-foreground sm:gap-2 sm:text-xs"
                      >
                        <FiGithub size={15} className="shrink-0" />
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
                        className="group/link inline-flex min-h-8 cursor-pointer items-center gap-1.5 whitespace-nowrap text-[11px] font-medium text-primary transition-opacity hover:opacity-80 sm:text-xs"
                      >
                        Live Demo
                        <FiArrowUpRight
                          size={15}
                          className="shrink-0 transition-transform duration-300 motion-safe:group-hover/link:translate-x-0.5 motion-safe:group-hover/link:-translate-y-0.5"
                        />
                      </button>
                    </AccessGate>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* ========================================
            BOTTOM MESSAGE
        ======================================== */}
        <div className="mt-8 border-t border-border py-6 text-center sm:mt-12 sm:py-8">
          <p className="mb-3 text-xs leading-6 text-muted-foreground sm:mb-4 sm:text-sm">
            More projects are in development.
          </p>

          <Link
            href="/#contact"
            className="group inline-flex items-center gap-2 text-xs font-medium text-primary transition-opacity duration-300 hover:opacity-80 sm:text-sm"
          >
            Let&apos;s work together
            <FiArrowUpRight
              size={16}
              className="transition-transform duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
            />
          </Link>
        </div>
      </section>
    </main>
  );
}