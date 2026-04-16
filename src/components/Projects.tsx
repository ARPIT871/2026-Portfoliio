"use client";

import { motion } from "framer-motion";
import DotNetwork from "./DotNetwork";

const projects = [
  {
    title: "AutoTest",
    description:
      "AI-powered testing automation tool that crawls your website, detects UI elements, and generates smart test cases using Claude, OpenAI, or Gemini. Executes everything with Playwright — full test suite from a single command.",
    stack: ["TypeScript", "Playwright", "Claude API", "MCP Server"],
    color: "#2563EB",
    github: "https://github.com/ARPIT871/Auto-Test",
  },
  {
    title: "Tina — Voice-to-Text",
    description:
      "Fully offline desktop transcriber powered by Whisper. Click to record, auto-paste text at your cursor. Supports global hotkeys, system tray, history, and dark mode — runs on CPU, no GPU needed.",
    stack: ["Python", "Whisper AI", "Desktop App", "Offline"],
    color: "#00ED64",
    github: "https://github.com/ARPIT871/No-to-type",
  },
  {
    title: "SolveAI",
    description:
      "AI-powered problem-solving platform that helps users break down complex questions and get structured, intelligent solutions through a clean conversational interface.",
    stack: ["React", "AI Integration", "Netlify"],
    color: "#D97706",
    live: "https://solveai.netlify.app/",
  },
  {
    title: "StudyNotion",
    description:
      "Full-stack EdTech platform — browse and purchase courses, instructor dashboards for content management, user authentication, and payment integration. Built for a seamless learning experience.",
    stack: ["MERN Stack", "REST API", "Auth", "Payments"],
    color: "#F6821F",
    live: "https://study-notion-mohan.vercel.app/",
  },
  {
    title: "ChatFlow",
    description:
      "Designed and built the full system architecture — message routing, AI response pipelines, webhook ingestion, and MongoDB persistence layer. Handles thousands of concurrent conversations with graceful failover.",
    stack: ["System Design", "WhatsApp API", "MongoDB", "AI Pipeline"],
    color: "#25D366",
    live: "http://chatflow.pabbly.com/",
  },
];

export default function Projects() {
  return (
    <section id="work" className="relative py-24 bg-dark-bg">
      {/* Subtle connecting dots background */}
      <div className="absolute inset-0 opacity-[0.15]">
        <DotNetwork />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-[60px] md:text-[100px] font-black leading-none tracking-tighter">
            WORK
          </h2>
          <p className="text-foreground/50 text-lg mt-4 max-w-xl">
            Systems I&apos;ve architected, designed, and built end-to-end — from
            database schema to deployment pipeline.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative bg-dark-card border border-dark-border hover:border-electric/50 transition-all duration-300 p-6 md:p-8"
            >
              {/* Project number */}
              <div
                className="absolute top-4 right-4 text-5xl font-black opacity-10"
                style={{ color: project.color }}
              >
                {String(i + 1).padStart(2, "0")}
              </div>

              {/* Color accent bar */}
              <div
                className="w-12 h-1 mb-6"
                style={{ backgroundColor: project.color }}
              />

              <h3 className="text-xl md:text-2xl font-bold mb-3 group-hover:text-electric transition-colors">
                {project.title}
              </h3>

              <p className="text-foreground/60 text-sm leading-relaxed mb-6">
                {project.description}
              </p>

              {/* Tech stack tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs font-mono px-2.5 py-1 bg-electric/10 text-electric border border-electric/20 rounded"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="flex gap-4">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold tracking-wider text-foreground/40 hover:text-electric transition-colors flex items-center gap-1.5"
                  >
                    <svg
                      className="w-4 h-4"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                    </svg>
                    GITHUB
                  </a>
                )}
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold tracking-wider text-foreground/40 hover:text-electric transition-colors flex items-center gap-1.5"
                  >
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                      />
                    </svg>
                    LIVE
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
