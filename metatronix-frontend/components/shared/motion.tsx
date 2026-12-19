"use client";

import {
  motion,
  useReducedMotion,
  type HTMLMotionProps,
  type Variants,
} from "framer-motion";
import type { ElementType, ReactNode } from "react";

/**
 * Shared motion system for Meta Tronix.
 *
 * A small, consistent vocabulary of entrance + stagger animations so every
 * section on the site breathes the same way. All animations respect
 * `prefers-reduced-motion` and only run once as the element scrolls into view.
 *
 * This layer is purely presentational — it never touches data fetching,
 * Sanity content, or any backend logic.
 */

const EASE = [0.21, 0.47, 0.32, 1] as const;

/** Distance (px) elements travel on entrance. Kept subtle on purpose. */
const RISE = 22;

export const revealVariants: Variants = {
  hidden: { opacity: 0, y: RISE },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE },
  },
};

export const containerVariants: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.04,
    },
  },
};

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Seconds to wait before this element animates in. */
  delay?: number;
  /** Direction the element rises from. */
  from?: "up" | "down" | "left" | "right" | "none";
  /** Render as a different element (e.g. "li", "article", "span"). */
  as?: ElementType;
  /** Animate every time it enters the viewport instead of only once. */
  repeat?: boolean;
} & Omit<HTMLMotionProps<"div">, "children">;

/**
 * Reveal — a single element that eases up into place when scrolled into view.
 * Use standalone, or as a child of <Stagger> (then omit `delay`).
 */
export function Reveal({
  children,
  className,
  delay = 0,
  from = "up",
  as = "div",
  repeat = false,
  ...rest
}: RevealProps) {
  const reduce = useReducedMotion();
  const MotionTag = motion(as as ElementType) as typeof motion.div;

  const offset =
    from === "up"
      ? { y: RISE }
      : from === "down"
      ? { y: -RISE }
      : from === "left"
      ? { x: RISE }
      : from === "right"
      ? { x: -RISE }
      : {};

  if (reduce) {
    const Tag = as as ElementType;
    return (
      <Tag className={className} {...(rest as Record<string, unknown>)}>
        {children}
      </Tag>
    );
  }

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: !repeat, margin: "-80px" }}
      transition={{ duration: 0.6, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}

type StaggerProps = {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  /** Seconds between each child's entrance. */
  gap?: number;
  repeat?: boolean;
} & Omit<HTMLMotionProps<"div">, "children">;

/**
 * Stagger — a container that reveals its <StaggerItem> children one after
 * another as it scrolls into view.
 */
export function Stagger({
  children,
  className,
  as = "div",
  gap = 0.09,
  repeat = false,
  ...rest
}: StaggerProps) {
  const reduce = useReducedMotion();
  const MotionTag = motion(as as ElementType) as typeof motion.div;

  if (reduce) {
    const Tag = as as ElementType;
    return (
      <Tag className={className} {...(rest as Record<string, unknown>)}>
        {children}
      </Tag>
    );
  }

  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: !repeat, margin: "-80px" }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: gap, delayChildren: 0.04 } },
      }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}

type StaggerItemProps = {
  children: ReactNode;
  className?: string;
  as?: ElementType;
} & Omit<HTMLMotionProps<"div">, "children">;

/** A child of <Stagger>. Eases up as its turn in the stagger arrives. */
export function StaggerItem({
  children,
  className,
  as = "div",
  ...rest
}: StaggerItemProps) {
  const reduce = useReducedMotion();
  const MotionTag = motion(as as ElementType) as typeof motion.div;

  if (reduce) {
    const Tag = as as ElementType;
    return (
      <Tag className={className} {...(rest as Record<string, unknown>)}>
        {children}
      </Tag>
    );
  }

  return (
    <MotionTag className={className} variants={revealVariants} {...rest}>
      {children}
    </MotionTag>
  );
}
