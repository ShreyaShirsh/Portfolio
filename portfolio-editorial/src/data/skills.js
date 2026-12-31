// "What I do" — one swipeable card per group, shown in this order.
// Each skill gets a logo and a colour; brand logos use slightly deepened
// brand colours so they stay readable on the cream background. Skills
// without a brand logo use a matching line icon instead.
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
    accent: "#7b6fc4",
    items: [
      { name: "Machine Learning", Icon: BrainCircuit, color: "#7a62d6" },
      { name: "Deep Learning", Icon: Layers, color: "#c95a8f" },
      { name: "LLMs", Icon: MessagesSquare, color: "#c0821a" },
      { name: "RAG", Icon: FileSearch, color: "#2f9c76" },
      { name: "PyTorch", Icon: SiPytorch, color: "#e2492f" },
      { name: "scikit-learn", Icon: SiScikitlearn, color: "#dc7410" },
      { name: "LangChain", Icon: SiLangchain, color: "#1f8c6c" },
    ],
  },
  {
    title: "Programming",
    blurb: "The languages I think in.",
    accent: "#4f7dc0",
    items: [
      { name: "Python", Icon: SiPython, color: "#3572a5" },
      { name: "SQL", Icon: Database, color: "#2b86b3" },
      { name: "Java", Icon: FaJava, color: "#d0700c" },
      { name: "JavaScript", Icon: SiJavascript, color: "#b38f00" },
      { name: "DSA", Icon: Network, color: "#7c63d8" },
    ],
  },
  {
    title: "Tools",
    blurb: "What's always open on my machine.",
    accent: "#4a9480",
    items: [
      { name: "NumPy", Icon: SiNumpy, color: "#2a8cba" },
      { name: "pandas", Icon: SiPandas, color: "#a937ad" },
      { name: "Streamlit", Icon: SiStreamlit, color: "#e0444a" },
      { name: "Git", Icon: SiGit, color: "#de4f2c" },
      { name: "AWS", Icon: FaAws, color: "#dc8500" },
    ],
  },
];
