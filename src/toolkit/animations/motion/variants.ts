import type { Transition, Variants } from "motion/react";

/**
 * Motion (motion.dev) presets for component-level UI animation: menus, dropdowns, toggles,
 * layout changes, presence. Use GSAP for scroll-driven/timeline work, Motion for state-driven UI.
 */
export const easeOutExpo = [0.16, 1, 0.3, 1] as const;
export const easeInOutQuart = [0.76, 0, 0.24, 1] as const;

export const spring: Transition = { type: "spring", stiffness: 380, damping: 32, mass: 0.8 };
export const softSpring: Transition = { type: "spring", stiffness: 160, damping: 24 };

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: easeOutExpo } },
};

export const fade: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.6, ease: easeOutExpo } },
};

export const stagger = (staggerChildren = 0.06, delayChildren = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren, delayChildren } },
});

/** Dropdown / popover: scale from origin with a quick fade. */
export const popover: Variants = {
  hidden: { opacity: 0, y: -6, scale: 0.98, transition: { duration: 0.15 } },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.35, ease: easeOutExpo } },
};

/** Masked line reveal: put on a child of an overflow-hidden wrapper. */
export const maskUp: Variants = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 0.9, ease: easeOutExpo } },
};
