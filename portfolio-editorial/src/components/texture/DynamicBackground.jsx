import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion.js";

// Each theme's palette drifts gently as the page scrolls (top -> bottom).
// Light: warm cream that slowly turns a touch warmer (apricot, honey, sand).
// Dark: a soft, lifted slate drifting through dusk blue, lavender, sage,
// sand and mauve. All kept low-saturation so the page stays calm.
const PALETTES = {
  light: {
    base: ["#faf7f2", "#f9f4ed", "#f8f2e9", "#f7efe4", "#f6ece0"],
    orb1: [
      "rgba(240, 200, 168, 0.30)", // Peach
      "rgba(238, 206, 170, 0.28)", // Apricot
      "rgba(232, 208, 160, 0.26)", // Honey
      "rgba(234, 196, 168, 0.28)", // Warm sand
      "rgba(232, 188, 170, 0.28)", // Rose clay
    ],
    orb2: [
      "rgba(226, 210, 190, 0.30)", // Oat
      "rgba(232, 202, 184, 0.26)", // Blush
      "rgba(228, 210, 176, 0.26)", // Wheat
      "rgba(230, 196, 172, 0.28)", // Caramel cream
      "rgba(226, 192, 178, 0.28)", // Terracotta mist
    ],
    orb3: [
      "rgba(255, 250, 242, 0.55)", // Warm white highlight
      "rgba(255, 244, 230, 0.5)",
      "rgba(255, 240, 222, 0.5)",
      "rgba(255, 236, 216, 0.5)",
    ],
    vignette: "radial-gradient(ellipse at 50% 50%, transparent 60%, rgba(176, 140, 104, 0.12) 100%)",
  },
  dark: {
    base: ["#12151c", "#14141d", "#11171a", "#16161a", "#15141a"],
    orb1: [
      "rgba(96, 118, 168, 0.22)", // Dusk Blue
      "rgba(124, 114, 176, 0.20)", // Soft Lavender
      "rgba(96, 146, 134, 0.18)", // Sage
      "rgba(166, 146, 120, 0.14)", // Warm Sand
      "rgba(150, 116, 142, 0.16)", // Dusty Mauve
    ],
    orb2: [
      "rgba(74, 94, 126, 0.22)", // Mist Blue
      "rgba(98, 94, 144, 0.18)", // Periwinkle
      "rgba(72, 124, 124, 0.18)", // Soft Teal
      "rgba(112, 102, 96, 0.16)", // Warm Stone
      "rgba(112, 92, 124, 0.18)", // Heather
    ],
    orb3: [
      "rgba(156, 186, 214, 0.08)", // Pale sky highlight
      "rgba(176, 166, 214, 0.08)", // Pale lilac highlight
      "rgba(156, 204, 188, 0.07)", // Pale mint highlight
      "rgba(214, 194, 164, 0.07)", // Pale sand highlight
    ],
    vignette: "radial-gradient(ellipse at 50% 50%, transparent 55%, rgba(10, 11, 15, 0.3) 100%)",
  },
};

/**
 * DynamicBackground renders a fixed ambient canvas that subtly shifts its
 * base palette and luminous mesh orbs as the user scrolls through the portfolio.
 *
 * It uses GPU-accelerated transforms, Framer Motion spring physics for liquid
 * responsiveness, and blends underneath the film-grain overlay and editorial type.
 */
export default function DynamicBackground({ theme = "light" }) {
  const prefersReduced = usePrefersReducedMotion();

  // Track global scroll progress (0 at top of document, 1 at bottom)
  const { scrollYProgress } = useScroll();

  // Gentle spring physics so rapid scrolling or flicking glides smoothly
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 26,
    restDelta: 0.001,
  });

  const palette = PALETTES[theme] ?? PALETTES.light;
  const baseBg = useTransform(smoothProgress, [0, 0.25, 0.5, 0.75, 1], palette.base);
  const orb1Color = useTransform(smoothProgress, [0, 0.25, 0.5, 0.75, 1], palette.orb1);
  const orb2Color = useTransform(smoothProgress, [0, 0.25, 0.5, 0.75, 1], palette.orb2);
  const orb3Color = useTransform(smoothProgress, [0, 0.33, 0.66, 1], palette.orb3);

  // Scroll-reactive orb movements
  const orb1Y = useTransform(smoothProgress, [0, 1], ["-12%", "52%"]);
  const orb1X = useTransform(smoothProgress, [0, 0.5, 1], ["-8%", "18%", "-4%"]);
  const orb1Scale = useTransform(smoothProgress, [0, 0.5, 1], [1.05, 1.25, 0.95]);

  const orb2Y = useTransform(smoothProgress, [0, 1], ["65%", "8%"]);
  const orb2X = useTransform(smoothProgress, [0, 0.5, 1], ["58%", "38%", "66%"]);
  const orb2Scale = useTransform(smoothProgress, [0, 0.5, 1], [1.1, 0.95, 1.2]);

  const orb3Y = useTransform(smoothProgress, [0, 1], ["25%", "65%"]);
  const orb3X = useTransform(smoothProgress, [0, 1], ["35%", "25%"]);

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      style={{ backgroundColor: baseBg }}
    >
      {/* Orb 1: Primary glowing aura */}
      <motion.div
        className="absolute w-[65vw] h-[65vw] min-w-[520px] min-h-[520px] rounded-full filter blur-[100px] md:blur-[150px] will-change-transform"
        style={{
          top: orb1Y,
          left: orb1X,
          scale: orb1Scale,
          backgroundColor: orb1Color,
        }}
        animate={
          prefersReduced
            ? undefined
            : {
                x: [0, 32, -24, 0],
                y: [0, -28, 22, 0],
              }
        }
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Orb 2: Secondary counter-balancing aura */}
      <motion.div
        className="absolute w-[60vw] h-[60vw] min-w-[460px] min-h-[460px] rounded-full filter blur-[110px] md:blur-[160px] will-change-transform"
        style={{
          top: orb2Y,
          left: orb2X,
          scale: orb2Scale,
          backgroundColor: orb2Color,
        }}
        animate={
          prefersReduced
            ? undefined
            : {
                x: [0, -36, 26, 0],
                y: [0, 32, -26, 0],
              }
        }
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Orb 3: Soft ambient center luminescence */}
      <motion.div
        className="absolute w-[45vw] h-[45vw] min-w-[340px] min-h-[340px] rounded-full filter blur-[90px] md:blur-[120px] will-change-transform"
        style={{
          top: orb3Y,
          left: orb3X,
          backgroundColor: orb3Color,
        }}
        animate={
          prefersReduced
            ? undefined
            : {
                scale: [1, 1.18, 0.95, 1],
                opacity: [0.6, 0.85, 0.6],
              }
        }
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Vignette overlay: a light edge falloff for focus, kept gentle so the page doesn't feel heavy */}
      <div
        className="absolute inset-0"
        style={{
          background:
            palette.vignette,
        }}
      />
    </motion.div>
  );
}
