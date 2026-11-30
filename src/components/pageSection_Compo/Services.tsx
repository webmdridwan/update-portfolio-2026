"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  FiMonitor,
  FiServer,
  FiLayers,
  FiShoppingCart,
  FiDatabase,
  FiZap,
  FiArrowUpRight,
  FiArrowRight,
} from "react-icons/fi";

const services = [
  {
    id: "01",
    icon: FiMonitor,
    title: "Frontend Development",
    description:
      "Modern, responsive and accessible web interfaces with a focus on user experience.",
  },
  {
    id: "02",
    icon: FiServer,
    title: "Backend Development",
    description:
      "Reliable REST APIs, authentication systems and maintainable server-side solutions.",
  },
  {
    id: "03",
    icon: FiLayers,
    title: "Full-Stack Development",
    description:
      "Complete web applications connecting frontend, backend and database systems.",
  },
  {
    id: "04",
    icon: FiShoppingCart,
    title: "E-Commerce Development",
    description:
      "Modern online stores with intuitive shopping experiences and admin dashboards.",
  },
  {
    id: "05",
    icon: FiDatabase,
    title: "Database & API Integration",
    description:
      "Structured databases and seamless integration with internal and external APIs.",
  },
  {
    id: "06",
    icon: FiZap,
    title: "Website Optimization",
    description:
      "Improving website performance, responsiveness and overall user experience.",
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

            <span className="text-xs uppercase tracking-widest text-muted-foreground">
              What I Offer
            </span>
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Services
            <span className="text-primary">.</span>
          </h2>

          <p className="text-sm leading-6 text-muted-foreground">
            Practical solutions for modern web applications.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {services.map((service, index) => (
            <motion.article
              key={service.id}
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, y: 16 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: reduceMotion ? 0 : 0.5,
                delay: reduceMotion ? 0 : (index % 3) * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative flex min-w-0 flex-col overflow-hidden rounded-xl border border-border bg-card/50 p-5 transition-[translate,border-color,box-shadow] duration-300 ease-out hover:border-primary/40 hover:shadow-sm motion-safe:hover:-translate-y-1 sm:p-6"
            >

              {/* Animated Top Border */}
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-primary transition-transform duration-500 ease-out motion-safe:group-hover:scale-x-100" />

              {/* Icon & Number */}
              <div className="mb-5 flex items-center justify-between">

                <div className="flex size-11 items-center justify-center rounded-lg border border-border bg-primary/5 text-primary transition-colors duration-300 group-hover:border-primary/30 group-hover:bg-primary/10">
                  <service.icon
                    size={22}
                    className="transition-transform duration-300 motion-safe:group-hover:scale-110"
                  />
                </div>

                <span className="text-xs text-muted-foreground/60">
                  /{service.id}
                </span>
              </div>

              {/* Service Information */}
              <div className="flex-1 space-y-2">
                <h3 className="text-base font-semibold tracking-tight text-foreground transition-colors duration-300 group-hover:text-primary sm:text-lg">
                  {service.title}
                </h3>

                <p className="text-xs leading-6 text-muted-foreground sm:text-sm">
                  {service.description}
                </p>
              </div>

              {/* Contact Link */}
              <div className="mt-5 flex justify-end">
                <a
                  href="#contact"
                  aria-label={`Contact me about ${service.title}`}
                  className="inline-flex size-9 items-center justify-center rounded-md text-muted-foreground transition-colors duration-300 hover:bg-primary/10 hover:text-primary"
                >
                  <FiArrowUpRight
                    size={19}
                    className="transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
                  />
                </a>
              </div>

            </motion.article>
          ))}
        </div>

        {/* Contact CTA */}
        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 12 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.5,
            ease: "easeOut",
          }}
          className="mt-8 flex flex-col gap-5 rounded-xl border border-border bg-card/50 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6 lg:mt-10"
        >

          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-foreground">
              Have a project in mind?
            </h3>

            <p className="text-sm text-muted-foreground">
              Let&apos;s build something together.
            </p>
          </div>

          <a
            href="#contact"
            className="group inline-flex min-h-11 shrink-0 items-center justify-center gap-3  bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-[opacity,scale] duration-300 hover:opacity-90 motion-safe:active:scale-[0.97]"
          >
            Let&apos;s Talk

            <FiArrowRight
              size={17}
              className="transition-transform duration-300 motion-safe:group-hover:translate-x-1"
            />
          </a>

        </motion.div>
      </div>
    </section>
  );
};

export default Services;