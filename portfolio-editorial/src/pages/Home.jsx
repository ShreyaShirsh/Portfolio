import { motion } from "framer-motion";
import Hero from "../components/home/Hero.jsx";
import About from "../components/home/About.jsx";
import Work from "../components/home/Work.jsx";
import Skills from "../components/home/Skills.jsx";
import Experience from "../components/home/Experience.jsx";
import Contact from "../components/home/Contact.jsx";
import StackSection from "../components/ui/StackSection.jsx";
import { pageTransition } from "../lib/motion.js";

// The home page is a stack of "pages": each one pins in place while the
// next slides up over it. Tones and glows are colour variables (index.css):
// close shades so the layers stay calm, each with a faint glow of its own.
const page = (id) => ({ tone: `var(--tone-${id})`, glow: `var(--glow-${id})` });
const PAGES = [
  { id: "top", Component: Hero, rounded: false },
  { id: "about", Component: About, ...page("about") },
  { id: "work", Component: Work, ...page("work") },
  { id: "skills", Component: Skills, ...page("skills") },
  { id: "experience", Component: Experience, ...page("experience") },
  { id: "contact", Component: Contact, ...page("contact"), sticky: false },
];

export default function Home() {
  return (
    <motion.div initial="initial" animate="animate" exit="exit" variants={pageTransition}>
      {PAGES.map(({ id, Component, ...page }, i) => (
        <StackSection key={id} id={id} index={i} {...page}>
          <Component />
        </StackSection>
      ))}
    </motion.div>
  );
}
