import type { Variants } from "framer-motion";

// Same soft easing curve used by the CSS design tokens.
export const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

// Fade content up when it enters the viewport.
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: EASE_OUT },
  },
};
