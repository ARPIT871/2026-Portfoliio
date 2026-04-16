"use client";

import { motion } from "framer-motion";

const experiments = [
  {
    title: "API Playground",
    description: "Test and explore REST APIs with a beautiful interface",
    tag: "TOOL",
    link: "https://arpit871.github.io/API-playground/",
  },
  {
    title: "Node Visualizer",
    description: "Visual explorer for Node.js internals and event loop",
    tag: "TOOL",
    link: "https://arpit871.github.io/node-visualizer/",
  },
  {
    title: "Linux Terminal",
    description: "Interactive Linux terminal emulator that runs in the browser",
    tag: "EXPERIMENT",
    link: "https://arpit871.github.io/Linux-Terminal/",
  },
];

export default function Lab() {
  return (
    <section id="lab" className="relative py-24 bg-dark-bg">
      <div className="max-w-[1400px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-[60px] md:text-[100px] font-black leading-none tracking-tighter">
            LAB
          </h2>
          <p className="text-foreground/50 text-lg mt-4 max-w-xl">
            Experiments, side projects, and things I build for fun.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {experiments.map((exp, i) => {
            const Wrapper = exp.link ? "a" : "div";
            const linkProps = exp.link
              ? { href: exp.link, target: "_blank" as const, rel: "noopener noreferrer" }
              : {};
            return (
              <motion.div
                key={exp.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Wrapper
                  {...linkProps}
                  className="group block bg-dark-card border border-dark-border p-6 hover:border-neon-green/50 transition-all cursor-pointer h-full"
                >
                  <span className="text-[10px] font-mono text-neon-green bg-neon-green/10 px-2 py-1 tracking-wider">
                    {exp.tag}
                  </span>
                  <h3 className="text-lg font-bold mt-4 mb-2 group-hover:text-neon-green transition-colors">
                    {exp.title}
                  </h3>
                  <p className="text-foreground/50 text-sm">{exp.description}</p>
                  <div className="mt-4 text-xs font-mono text-foreground/30 group-hover:text-neon-green/60 transition-colors">
                    {exp.link ? "→ open ↗" : "→ explore"}
                  </div>
                </Wrapper>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
