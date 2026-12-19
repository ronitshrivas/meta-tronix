"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type FadeInSectionProps = {
  children: ReactNode;
  className?: string;
  id?: string;
};

/**
 * Section wrapper that gently eases its contents up into view the first time
 * the section is scrolled near. Safe to render from server components: it's a
 * client island with a static server-rendered fallback, so content is always
 * present in the HTML (good for SEO) and simply animates on hydration.
 *
 * Respects `prefers-reduced-motion`.
 */
export function FadeInSection({ children, className, id }: FadeInSectionProps) {
  const reduce = useReducedMotion();

  if (reduce) {
    return (
      <section id={id} className={className}>
        {children}
      </section>
    );
  }

  return (
    <motion.section
      id={id}
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-90px" }}
      transition={{ duration: 0.65, ease: [0.21, 0.47, 0.32, 1] }}
    >
      {children}
    </motion.section>
  );
}
