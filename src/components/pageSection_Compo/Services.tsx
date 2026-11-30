"use client";

import { motion, useReducedMotion } from "motion/react";

import {
  FiMonitor,
  FiServer,
  FiLayers,
  FiShoppingCart,
  FiDatabase,
  FiZap,
  FiArrowRight,
} from "react-icons/fi";

const services = [
  {
    icon: FiMonitor,
    title: "Frontend Development",
    description: "Responsive, accessible and modern web interfaces.",
  },
  {
    icon: FiServer,
    title: "Backend Development",
    description: "Reliable APIs, authentication and server-side solutions.",
  },
  {
    icon: FiLayers,
    title: "Full-Stack Development",
    description: "End-to-end web applications built for scalability.",
  },
  {
    icon: FiShoppingCart,
    title: "E-Commerce Development",
    description: "Modern online stores and admin dashboards.",
  },
  {
    icon: FiDatabase,
    title: "API & Database Integration",
    description: "Structured databases and seamless API integration.",
  },
  {
    icon: FiZap,
    title: "Website Optimization",
    description: "Faster, smoother and more responsive websites.",
  },
];

const Services = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="services"
      className="scroll-mt-20 border-t border-border bg-background"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-8 md:px-10 lg:py-20">

        {/* Section Heading */}
        <div className="mb-8 space-y-3 sm:mb-10">
          <div className="flex items-center gap-3">
            <span className="h-0.5 w-6 bg-primary" />

            <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              What I Offer
            </span>
          </div>

          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Services<span className="text-primary">.</span>
          </h2>

          <p className="text-sm text-muted-foreground">
            Practical solutions for modern web applications.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">

          {services.map((service, index) => (
            <motion.article
              key={service.title}
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, y: 12 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: reduceMotion ? 0 : 0.5,
                delay: reduceMotion ? 0 : (index % 3) * 0.08,
              }}
              className="group relative overflow-hidden rounded-xl border border-border bg-card/50 p-5 transition-[border-color,background-color,translate] duration-300 hover:border-primary/40 hover:bg-primary/5 motion-safe:hover:-translate-y-1"
            >

              <div className="mb-4 flex size-11 items-center justify-center rounded-lg border border-border bg-primary/5 text-primary">
                <service.icon
                  size={21}
                  className="transition-transform duration-300 motion-safe:group-hover:scale-110"
                />
              </div>

              <h3 className="mb-2 text-sm font-semibold sm:text-base">
                {service.title}
              </h3>

              <p className="text-sm leading-6 text-muted-foreground">
                {service.description}
              </p>

            </motion.article>
          ))}

        </div>

        {/* Contact CTA */}
        <div className="mt-8 flex flex-col gap-4 rounded-xl border border-border bg-card/50 p-5 sm:flex-row sm:items-center sm:justify-between">

          <div className="space-y-1">
            <h3 className="text-base font-semibold">
              Have a project in mind?
            </h3>

            <p className="text-sm text-muted-foreground">
              Let&apos;s build something together.
            </p>
          </div>

          <a
            href="#contact"
            className="group inline-flex items-center justify-center gap-3 rounded-lg bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            Let&apos;s Talk

            <FiArrowRight
              size={17}
              className="transition-transform duration-300 motion-safe:group-hover:translate-x-1"
            />
          </a>

        </div>
      </div>
    </section>
  );
};

export default Services;