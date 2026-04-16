"use client";

import { motion } from "framer-motion";

const skillGroups = [
  {
    category: "Architecture",
    icon: "🏗",
    skills: [
      { name: "System Design", level: 92 },
      { name: "API Architecture", level: 90 },
      { name: "Event-Driven Design", level: 88 },
      { name: "Scalability Patterns", level: 90 },
    ],
  },
  {
    category: "Backend",
    icon: "⚙",
    skills: [
      { name: "Node.js", level: 95 },
      { name: "Express", level: 90 },
      { name: "REST APIs", level: 92 },
      { name: "TypeScript", level: 80 },
    ],
  },
  {
    category: "Frontend",
    icon: "🖥",
    skills: [
      { name: "React", level: 90 },
      { name: "Next.js", level: 85 },
      { name: "Tailwind", level: 90 },
      { name: "HTML/CSS", level: 95 },
    ],
  },
  {
    category: "Data & Databases",
    icon: "🗄",
    skills: [
      { name: "MongoDB", level: 95 },
      { name: "Schema Design", level: 92 },
      { name: "Redis", level: 80 },
      { name: "MySQL", level: 75 },
    ],
  },
  {
    category: "Infrastructure",
    icon: "☁",
    skills: [
      { name: "Cloudflare", level: 88 },
      { name: "Nginx", level: 85 },
      { name: "PM2", level: 90 },
      { name: "Docker", level: 75 },
      { name: "ZFS", level: 80 },
    ],
  },
  {
    category: "AI & Integration",
    icon: "🤖",
    skills: [
      { name: "AI Pipeline Design", level: 88 },
      { name: "WhatsApp/Meta API", level: 92 },
      { name: "OpenAI/Claude", level: 88 },
      { name: "Webhook Systems", level: 90 },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 bg-dark-bg overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div
          className="w-full h-full"
          style={{
            backgroundImage:
              "linear-gradient(#2563EB 1px, transparent 1px), linear-gradient(90deg, #2563EB 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-[60px] md:text-[100px] font-black leading-none tracking-tighter">
            SKILLS
          </h2>
          <p className="text-foreground/50 text-lg mt-4 max-w-xl">
            I design the architecture, then I build it. From system blueprints
            to production code.
          </p>
        </motion.div>

        {/* AI Edge Callout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 relative border border-electric/30 bg-electric/5 p-6 md:p-8"
        >
          <div className="absolute top-0 left-0 w-1 h-full bg-electric" />
          <div className="flex items-start gap-4">
            <span className="text-3xl shrink-0 mt-1">&#x26A1;</span>
            <div>
              <h3 className="text-lg md:text-xl font-bold text-electric mb-3">
                THE UNFAIR ADVANTAGE
              </h3>
              <p className="text-foreground/70 leading-relaxed">
                I don&apos;t just use AI — I architect with it. While most
                developers copy-paste generated code, I understand every line,
                every pattern, every trade-off behind it. My deep knowledge of
                system architecture means I can take AI-generated output, spot
                what&apos;s wrong, fix what&apos;s fragile, and ship what
                actually works in production. This makes me dangerously fast
                across any stack.
              </p>
            </div>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map((group, gi) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: gi * 0.1 }}
              className="bg-dark-card border border-dark-border p-6 hover:border-electric/30 transition-all"
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="text-2xl">{group.icon}</span>
                <h3 className="text-sm font-bold tracking-widest text-electric uppercase">
                  {group.category}
                </h3>
              </div>

              <div className="space-y-4">
                {group.skills.map((skill, si) => (
                  <div key={skill.name}>
                    <div className="flex justify-between text-sm mb-1.5">
                      <span className="font-mono text-foreground/80">
                        {skill.name}
                      </span>
                      <span className="font-mono text-foreground/40 text-xs">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-2 bg-dark-border rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 1,
                          delay: gi * 0.1 + si * 0.1,
                          ease: "easeOut",
                        }}
                        className="h-full bg-gradient-to-r from-electric to-electric-light rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
