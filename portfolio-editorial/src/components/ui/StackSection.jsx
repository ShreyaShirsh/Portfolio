import { useLayoutEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

/**
 * One "page" of the scrolling overlapping-sections effect.
 *
 * Each page is sticky: it scrolls normally until its bottom edge meets the
 * bottom of the screen (or its top meets the top, for short pages), then
 * stays pinned while the next page slides up over it. While it is being
 * covered it shrinks slightly and dims, so the layers read as a stack.
 *
 * `id` is placed on a zero-height anchor in normal flow, so nav links like
 * /#work always scroll to the page's real start, even while it is pinned.
 */
export default function StackSection({ id, index, tone, glow, sticky = true, rounded = true, children }) {
  const ref = useRef(null);
  const sentinel = useRef(null);
  const [top, setTop] = useState(0);
  const [origin, setOrigin] = useState("50% 0px");

  // Pages taller than the screen pin with a negative top, so their whole
  // content scrolls past before the next page starts to cover them.
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const measure = () => {
      const t = Math.min(0, window.innerHeight - el.offsetHeight);
      setTop(t);
      // Shrink toward the middle of what is actually on screen.
      setOrigin(`50% ${Math.round(-t + window.innerHeight / 2)}px`);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  // 0 when the next page's top enters the bottom of the screen, 1 when it
  // reaches the top (this page is fully covered).
  const { scrollYProgress } = useScroll({ target: sentinel, offset: ["start end", "start start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.93]);
  const dim = useTransform(scrollYProgress, [0, 1], [0, 0.6]);

  const background = tone
    ? glow
      ? `radial-gradient(ellipse 80% 60% at 85% 0%, ${glow}, transparent 70%), ${tone}`
      : tone
    : undefined;

  return (
    <>
      <div id={id} aria-hidden="true" className="relative h-0" />
      <motion.div
        ref={ref}
        style={{
          top: sticky ? top : undefined,
          scale: sticky ? scale : 1,
          transformOrigin: origin,
          zIndex: index + 1,
          background,
        }}
        className={`${sticky ? "sticky" : "relative"} ${
          rounded
            ? "rounded-t-[2rem] border-t border-line shadow-[0_-24px_60px_var(--stack-shadow)] sm:rounded-t-[3rem]"
            : ""
        } overflow-hidden`}
      >
        {children}
        {sticky && (
          <motion.div
            aria-hidden="true"
            style={{ opacity: dim }}
            className="pointer-events-none absolute inset-0 bg-[var(--stack-dim)]"
          />
        )}
      </motion.div>
      <div ref={sentinel} aria-hidden="true" className="h-0" />
    </>
  );
}
