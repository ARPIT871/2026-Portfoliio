"use client";

import { motion } from "framer-motion";

const skills = [
  "SYSTEM DESIGN",
  "SCALABLE ARCHITECTURE",
  "MERN STACK",
  "CLOUDFLARE WORKERS",
  "MONGODB",
  "REDIS",
  "EVENT-DRIVEN",
  "API DESIGN",
  "DOCKER",
  "NGINX",
  "AI PIPELINES",
  "NODE.JS",
  "REACT",
  "NEXT.JS",
  "INFRASTRUCTURE",
  "HANDS-ON CODE",
];

export default function Marquee() {
  return (
    <div className="bg-black border-y-2 border-electric py-4 overflow-hidden">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="flex whitespace-nowrap"
      >
        <div className="animate-marquee flex">
          {[...skills, ...skills].map((skill, i) => (
            <span
              key={i}
              className="text-electric font-black text-xl md:text-2xl mx-6 tracking-wider"
            >
              {skill} <span className="text-foreground/30 mx-2">/</span>
            </span>
          ))}
        </div>
        <div className="animate-marquee flex" aria-hidden>
          {[...skills, ...skills].map((skill, i) => (
            <span
              key={`dup-${i}`}
              className="text-electric font-black text-xl md:text-2xl mx-6 tracking-wider"
            >
              {skill} <span className="text-foreground/30 mx-2">/</span>
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
