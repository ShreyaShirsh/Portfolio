import { useCallback, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { skillGroups } from "../../data/skills.js";
import TextReveal from "../ui/TextReveal.jsx";
import Float from "../ui/Float.jsx";
import { useTheme } from "../../lib/theme.jsx";

const EASE = [0.22, 1, 0.36, 1];
const LOGO_STEP = 0.09; // seconds between logos floating up

// Whole card slides in the direction of the swipe.
const slide = {
  enter: (dir) => ({ x: dir === 0 ? 0 : dir > 0 ? 140 : -140, opacity: 0 }),
  center: { x: 0, opacity: 1, transition: { duration: 0.5, ease: EASE } },
  exit: (dir) => ({ x: dir > 0 ? -140 : 140, opacity: 0, transition: { duration: 0.28, ease: EASE } }),
};

function SkillTile({ item, i, count, light }) {
  const { Icon, name } = item;
  const color = light ? item.light ?? item.color : item.color;
  return (
    <div className="flex w-[5.25rem] flex-col items-center gap-3 sm:w-28">
      {/* 1. the logo floats up from below… */}
      <motion.div
        initial={{ y: 70, opacity: 0, scale: 0.8 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 130, damping: 14, delay: 0.1 + i * LOGO_STEP }}
      >
        {/* …then keeps bobbing gently on its own rhythm */}
        <motion.div
          animate={{ y: [0, -7, 0] }}
          transition={{ duration: 3 + (i % 3) * 0.7, delay: i * 0.3, repeat: Infinity, ease: "easeInOut" }}
          whileHover={{ scale: 1.12, rotate: -5 }}
          className="grid h-16 w-16 place-items-center rounded-2xl border sm:h-24 sm:w-24 sm:rounded-3xl"
          style={{
            borderColor: `${color}45`,
            background: `radial-gradient(circle at 30% 25%, ${color}30, ${color}0a 70%)`,
            boxShadow: `0 14px 40px -14px ${color}88`,
          }}
        >
          <Icon color={color} aria-hidden="true" className="h-8 w-8 sm:h-10 sm:w-10" />
        </motion.div>
      </motion.div>

      {/* 2. …and the names follow once every logo has landed */}
      <motion.span
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: EASE, delay: 0.35 + count * LOGO_STEP + i * 0.05 }}
        className="text-center text-sm leading-tight text-ink/80 sm:text-base"
      >
        {name}
      </motion.span>
    </div>
  );
}

export default function Skills() {
  const [[index, dir], setSlide] = useState([0, 0]);
  const stageRef = useRef(null);
  const inView = useInView(stageRef, { once: true, amount: 0.3 });
  const count = skillGroups.length;
  const group = skillGroups[index];
  const light = useTheme().theme === "light";
  const accentOf = (g) => (light ? g.accentLight ?? g.accent : g.accent);

  const step = useCallback((d) => setSlide(([i]) => [(i + d + count) % count, d]), [count]);
  const goTo = (j) => setSlide(([i]) => (j === i ? [i, 0] : [j, j > i ? 1 : -1]));

  const onDragEnd = (_e, { offset, velocity }) => {
    if (offset.x < -70 || velocity.x < -500) step(1);
    else if (offset.x > 70 || velocity.x > 500) step(-1);
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") step(1);
    if (e.key === "ArrowLeft") step(-1);
  };

  return (
    <section className="px-6 py-28 sm:px-10 sm:py-36">
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-16 flex items-center gap-4 font-mono text-xs uppercase tracking-widest text-muted">
          <span>03</span>
          <span className="h-px w-10 bg-line" />
          <span>Skills</span>
        </div>

        <h2 className="mb-12 max-w-3xl">
          <Float delay={0.2}>
            <TextReveal text="What I do" className="font-display text-[clamp(2.5rem,7vw,5.5rem)] leading-[1]" />
          </Float>
        </h2>

        {/* Group tabs */}
        <div role="tablist" aria-label="Skill groups" className="mb-10 flex flex-wrap gap-2">
          {skillGroups.map((g, j) => (
            <button
              key={g.title}
              role="tab"
              aria-selected={j === index}
              onClick={() => goTo(j)}
              className={`relative rounded-full px-5 py-2 font-mono text-xs uppercase tracking-widest transition-colors duration-300 ${
                j === index ? "text-paper" : "text-muted hover:text-ink"
              }`}
            >
              {j === index && (
                <motion.span
                  layoutId="skills-tab"
                  className="absolute inset-0 rounded-full"
                  style={{ background: accentOf(g) }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <span className="relative">{g.title}</span>
            </button>
          ))}
        </div>

        <div
          ref={stageRef}
          tabIndex={0}
          onKeyDown={onKeyDown}
          aria-roledescription="carousel"
          aria-label="What I do: swipe or use the arrow keys to see more skills"
          className="relative min-h-[520px] rounded-[2rem] border border-line p-5 outline-none focus-visible:ring-1 focus-visible:ring-ink/40 sm:min-h-[460px] sm:p-10 lg:min-h-[380px]"
          style={{ background: `radial-gradient(ellipse 70% 80% at 0% 0%, ${accentOf(group)}1f, transparent 70%)` }}
        >
          <AnimatePresence mode="wait" custom={dir}>
            {inView && (
              <motion.div
                key={index}
                custom={dir}
                variants={slide}
                initial="enter"
                animate="center"
                exit="exit"
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.25}
                onDragEnd={onDragEnd}
                data-cursor="SWIPE"
                className="swipe-area select-none"
              >
                <div className="mb-10 flex items-end justify-between gap-6">
                  <div>
                    <motion.h3
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, ease: EASE }}
                      className="font-display text-[clamp(1.75rem,4vw,3rem)] leading-none"
                      style={{ color: accentOf(group) }}
                    >
                      {group.title}
                    </motion.h3>
                    <p className="mt-3 text-sm text-muted sm:text-base">{group.blurb}</p>
                  </div>
                  <span className="whitespace-nowrap font-mono text-xs uppercase tracking-widest text-muted">
                    {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
                  </span>
                </div>

                <div className="flex flex-wrap justify-center gap-x-3 gap-y-7 sm:justify-start sm:gap-x-8 sm:gap-y-8">
                  {group.items.map((item, i) => (
                    <SkillTile key={item.name} item={item} i={i} count={group.items.length} light={light} />
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="mt-8 flex items-center justify-between gap-6">
          <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted">
            <motion.span
              animate={{ x: [0, 8, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              className="inline-block"
            >
              ←→
            </motion.span>
            Swipe for {skillGroups[(index + 1) % count].title}
          </p>
          <div className="flex gap-3">
            <button
              onClick={() => step(-1)}
              aria-label="Previous skill group"
              className="grid h-11 w-11 place-items-center rounded-full border border-line transition-colors duration-300 hover:bg-ink hover:text-paper"
            >
              <ArrowLeft size={16} />
            </button>
            <button
              onClick={() => step(1)}
              aria-label="Next skill group"
              className="grid h-11 w-11 place-items-center rounded-full border border-line transition-colors duration-300 hover:bg-ink hover:text-paper"
            >
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
