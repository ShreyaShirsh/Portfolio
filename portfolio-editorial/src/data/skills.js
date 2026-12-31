// "What I do" — one swipeable card per group, shown in this order.
// Each skill gets a logo and a colour; brand logos use (lightened) brand
// colours so they stay readable on the dark background; `light` is a
// deeper shade of the same colour for light mode. Skills without a
// brand logo use a matching line icon instead.
import {
  SiGit,
  SiJavascript,
  SiLangchain,
  SiNumpy,
  SiPandas,
  SiPython,
  SiPytorch,
  SiScikitlearn,
  SiStreamlit,
} from "react-icons/si";
import { FaAws, FaJava } from "react-icons/fa";
import { BrainCircuit, Database, FileSearch, Layers, MessagesSquare, Network } from "lucide-react";

export const skillGroups = [
  {
    title: "AI / ML",
    blurb: "Teaching machines to find the signal.",
    accent: "#9c94cf",
    accentLight: "#7b6fc4",
    items: [
      { name: "Machine Learning", Icon: BrainCircuit, color: "#b9a8f5", light: "#7a62d6" },
      { name: "Deep Learning", Icon: Layers, color: "#f0a3c8", light: "#c95a8f" },
      { name: "LLMs", Icon: MessagesSquare, color: "#f6c97a", light: "#c0821a" },
      { name: "RAG", Icon: FileSearch, color: "#7fd1b2", light: "#2f9c76" },
      { name: "PyTorch", Icon: SiPytorch, color: "#ff6a4d", light: "#e2492f" },
      { name: "scikit-learn", Icon: SiScikitlearn, color: "#f9a03f", light: "#dc7410" },
      { name: "LangChain", Icon: SiLangchain, color: "#4cc9a4", light: "#1f8c6c" },
    ],
  },
  {
    title: "Programming",
    blurb: "The languages I think in.",
    accent: "#7fa6d9",
    accentLight: "#4f7dc0",
    items: [
      { name: "Python", Icon: SiPython, color: "#6fa8dc", light: "#3572a5" },
      { name: "SQL", Icon: Database, color: "#8fd3f4", light: "#2b86b3" },
      { name: "Java", Icon: FaJava, color: "#f89820", light: "#d0700c" },
      { name: "JavaScript", Icon: SiJavascript, color: "#f7df1e", light: "#b38f00" },
      { name: "DSA", Icon: Network, color: "#c4b5fd", light: "#7c63d8" },
    ],
  },
  {
    title: "Tools",
    blurb: "What's always open on my machine.",
    accent: "#7fb8a8",
    accentLight: "#4a9480",
    items: [
      { name: "NumPy", Icon: SiNumpy, color: "#6cc3e8", light: "#2a8cba" },
      { name: "pandas", Icon: SiPandas, color: "#e57ee8", light: "#a937ad" },
      { name: "Streamlit", Icon: SiStreamlit, color: "#ff6b6b", light: "#e0444a" },
      { name: "Git", Icon: SiGit, color: "#f4714f", light: "#de4f2c" },
      { name: "AWS", Icon: FaAws, color: "#ffad33", light: "#dc8500" },
    ],
  },
];
