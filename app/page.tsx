"use client";

import { motion, useReducedMotion } from "motion/react";

import LetterGlitch from "@/components/LetterGlitch";
import Hero from "@/src/components/Hero";
import About from "@/src/components/pageSection_Compo/About";
import Contact from "@/src/components/pageSection_Compo/Contact";
import Experience from "@/src/components/pageSection_Compo/Experience";
import Projects from "@/src/components/pageSection_Compo/Projects";
import Services from "@/src/components/pageSection_Compo/Services";
import Skills from "@/src/components/pageSection_Compo/Skills";

export default function Page() {
  const reduceMotion = useReducedMotion();

  const sections = [
    { id: "about", component: About },
    { id: "experience", component: Experience },
    { id: "projects", component: Projects },
    { id: "skills", component: Skills },
    { id: "services", component: Services },
    { id: "contact", component: Contact },
  ];

  return (
    <main>
      {/* Hero Section */}
      <section id="home" className="relative min-h-100 lg-p-0 pb-14  overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <LetterGlitch
            speed={1}
            smooth={true}
            interactive={true}
            lightMode={true}
            centerFade={0.8}
            edgeFade={0.1}
            baseOpacity={0.16}
          />
        </div>

        <Hero />



      </section>

      {/* Animated Page Sections */}
      {sections.map(({ id, component: Component }) => (
        <motion.div
          key={id}
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 20 }
          }
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.05,
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.6,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <Component />
        </motion.div>
      ))}
    </main>
  );
}