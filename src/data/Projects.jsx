import projectOne from "../assets/images/image.png";
import projectTwo from "../assets/images/image.png";
import projectThree from "../assets/images/image.png";

// mock data for projects
export const projects = [
  {
    id: 1,
    title: "Pulse Analytics Platform",
    description:
      "Full-stack web telemetry application with real-time event ingestion, custom metrics and accessible data tables.",
    image: projectOne,
    tags: ["React", "Node.js", "SQL"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/your-username/pulse-analytics",
  },
  {
    id: 2,
    title: "DevFlow API Runner",
    description:
      "Developer workflow tool for testing REST endpoints, inspecting payloads and automating team release checklists.",
    image: projectTwo,
    tags: ["JavaScript", "Express", "Tailwind CSS"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/your-username/devflow-api-runner",
  },
  {
    id: 3,
    title: "Slate UI Component Kit",
    description:
      "Accessible component library built with React and Tailwind CSS, with built-in light and dark mode support.",
    image: projectThree,
    tags: ["React", "Tailwind CSS", "Vite"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/your-username/slate-ui",
  },
];