import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion.js";

/**
 * Gently bobs its children up and down in place, like a heading floating
 * on water. `delay` offsets the cycle so neighbouring headings drift out
 * of sync. Stays still when the visitor prefers reduced motion.
 */
export default function Float({ children, className = "", amplitude = 8, duration = 5.5, delay = 0 }) {
  const reduced = usePrefersReducedMotion();
  if (reduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      animate={{ y: [0, -amplitude, 0], rotate: [0, -0.6, 0] }}
      transition={{ duration, delay, repeat: Infinity, ease: "easeInOut" }}
    >
      {children}
    </motion.div>
  );
}
