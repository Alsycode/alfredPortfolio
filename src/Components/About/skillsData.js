import {
  FaCode,
  FaReact,
  FaNodeJs,
  FaLayerGroup,
  FaGitAlt,
  FaFigma,
  FaDocker,
} from "react-icons/fa";
import {
  SiJavascript,
  SiNextdotjs,
  SiMongodb,
  SiTypescript,
  SiExpress,
  SiTailwindcss,
  SiSass,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";

export const stats = [
  { id: "years", value: "3+", label: ["Years", "Experience"], Icon: FaCode },
  { id: "projects", value: "20+", label: ["Projects", "Completed"], Icon: FaLayerGroup },
];

export const techStack = [
  { id: "react", name: "React", Icon: FaReact, color: "#61dafb" },
  { id: "next", name: "Next.js", Icon: SiNextdotjs, color: "#eae7f4" },
  { id: "node", name: "Node.js", Icon: FaNodeJs, color: "#5fa04e" },
  { id: "javascript", name: "JavaScript", Icon: SiJavascript, color: "#f7df1e" },
  { id: "typescript", name: "TypeScript", Icon: SiTypescript, color: "#3178c6" },
  { id: "mongodb", name: "MongoDB", Icon: SiMongodb, color: "#13aa52" },
  { id: "express", name: "Express.js", Icon: SiExpress, color: "#eae7f4" },
  { id: "tailwind", name: "Tailwind CSS", Icon: SiTailwindcss, color: "#38bdf8" },
  { id: "sass", name: "Sass", Icon: SiSass, color: "#cf649a" },
  { id: "git", name: "Git", Icon: FaGitAlt, color: "#f1502f" },
  { id: "figma", name: "Figma", Icon: FaFigma, color: "#a259ff" },
  { id: "vscode", name: "VS Code", Icon: VscVscode, color: "#22a7f0" },
  { id: "docker", name: "Docker", Icon: FaDocker, color: "#2496ed" },
];

export const aboutParagraphs = [
  "I'm a Full Stack Developer with 3 years of professional experience building and shipping web applications. Throughout my career, I've had the privilege of collaborating with prestigious organizations, contributing to their success and growth.",
  "My passion for development goes beyond just code. I enjoy solving real-world problems, creating modern and intuitive user experiences, and continuously learning new technologies.",
];
