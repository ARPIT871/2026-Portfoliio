"use client";

import { motion } from "framer-motion";

const roster = [
  "Distributed System Design",
  "Event-Driven Architectures",
  "Database Schema & Optimization",
  "Cloud Infrastructure at Scale",
  "API Design & Integration",
  "AI-Powered System Pipelines",
  "Production Deployment Strategy",
];

export default function About() {
  return (
    <section id="about" className="relative py-0">
      {/* Stadium background */}
      <div className="relative">
        {/* Field background with stripes */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#1a0a4e] via-[#0a0a2e] to-[#0d3d0d]">
          {/* Stadium stripes */}
          {Array.from({ length: 20 }).map((_, i) => (
            <div
              key={i}
              className="absolute left-0 right-0 h-[2px]"
              style={{
                top: `${i * 5}%`,
                background:
                  i < 10
                    ? `rgba(37, 99, 235, ${0.15 - i * 0.01})`
                    : `rgba(0, 200, 0, ${0.1 - (i - 10) * 0.01})`,
              }}
            />
          ))}
        </div>

        {/* Soccer field markings at bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-[200px] bg-gradient-to-t from-[#1a5c1a]/30 to-transparent">
          {/* Center circle */}
          <div className="absolute bottom-[-60px] left-1/2 -translate-x-1/2 w-[120px] h-[120px] border-2 border-white/10 rounded-full" />
          {/* Center line */}
          <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-white/10" />
          {/* Goal area */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[200px] h-[60px] border-2 border-b-0 border-white/10" />
        </div>

        <div className="relative z-10 max-w-[1400px] mx-auto px-6 py-24">
          {/* Scoreboard style card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="bg-light-card border-2 border-black p-8 md:p-12"
          >
            <div className="grid md:grid-cols-[1fr_1.5fr_1fr] gap-8 md:gap-12">
              {/* Title */}
              <div>
                <h2 className="text-[60px] md:text-[80px] font-thin text-black leading-none tracking-tight">
                  ABOUT
                </h2>
              </div>

              {/* Bio */}
              <div>
                <h3 className="text-sm font-bold text-black tracking-widest mb-4">
                  BIO
                </h3>
                <p className="text-black/80 leading-relaxed">
                  Software Architect & Full Stack Engineer with 2+ years of
                  experience designing and building production systems from the
                  ground up. I don&apos;t just write code — I design how systems
                  talk to each other, how data flows, and how infrastructure
                  scales under real load.
                </p>
                <p className="text-black/80 leading-relaxed mt-4">
                  From database schema design to event-driven architectures,
                  from Cloudflare Workers handling millions of webhooks to
                  AI-integrated pipelines — I architect the system, then I
                  build it myself.
                </p>
              </div>

              {/* Roster */}
              <div>
                <h3 className="text-sm font-bold text-black tracking-widest mb-4">
                  ROSTER
                </h3>
                <ul className="space-y-2">
                  {roster.map((item) => (
                    <li key={item} className="text-black/70 text-sm">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Scoreboard ticker */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-6 flex items-center gap-4"
          >
            {/* Score display */}
            <div className="flex items-center bg-black border border-white/20 px-4 py-2 gap-4 shrink-0">
              <div className="text-center">
                <div className="text-[8px] text-white/60 tracking-wider">
                  HOME
                </div>
                <div className="text-2xl font-black text-white">0</div>
              </div>
              <span className="text-white/40 text-2xl">-</span>
              <div className="text-center">
                <div className="text-[8px] text-white/60 tracking-wider">
                  AWAY
                </div>
                <div className="text-2xl font-black text-white">0</div>
              </div>
            </div>

            {/* Achievements ticker */}
            <div className="overflow-hidden bg-black border border-white/20 flex-1 py-3">
              <div className="animate-marquee flex whitespace-nowrap">
                {[
                  "SOFTWARE ARCHITECT",
                  "SYSTEM DESIGNER",
                  "FULL STACK ENGINEER",
                  "INFRASTRUCTURE BUILDER",
                  "SCALE SPECIALIST",
                  "AI ARCHITECT",
                  "DATABASE DESIGNER",
                  "HANDS-ON CODER",
                ].map((text, i) => (
                  <span
                    key={i}
                    className="text-white font-bold text-lg mx-6 tracking-wider"
                  >
                    {text} <span className="text-electric mx-2">/</span>
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
