"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const res = await fetch("https://formsubmit.co/ajax/arpitrajput871@gmail.com", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `Portfolio message from ${formData.name}`,
        }),
      });

      if (res.ok) {
        setStatus("sent");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="relative py-24 bg-electric overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-[600px] h-[600px] border border-black/20 rounded-full"
            style={{
              top: `${-200 + i * 60}px`,
              left: `${-100 + i * 100}px`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-[50px] md:text-[80px] lg:text-[100px] font-black leading-none tracking-tighter text-black">
            LET&apos;S BUILD
            <br />
            SOMETHING
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          {/* Links */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-sm font-bold text-black/60 tracking-widest mb-4">
                GET IN TOUCH
              </h3>
              <div className="space-y-4">
                <a
                  href="mailto:arpitrajput871@gmail.com"
                  className="flex items-center gap-3 text-black hover:text-black/70 transition-colors group"
                >
                  <div className="w-10 h-10 bg-black text-white flex items-center justify-center text-sm group-hover:bg-black/80 transition-colors">
                    @
                  </div>
                  <span className="font-bold">arpitrajput871@gmail.com</span>
                </a>
                <a
                  href="https://github.com/ARPIT871"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-black hover:text-black/70 transition-colors group"
                >
                  <div className="w-10 h-10 bg-black text-white flex items-center justify-center group-hover:bg-black/80 transition-colors">
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                    </svg>
                  </div>
                  <span className="font-bold">github.com/ARPIT871</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/arpit-rajput-7420b1217/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-black hover:text-black/70 transition-colors group"
                >
                  <div className="w-10 h-10 bg-black text-white flex items-center justify-center group-hover:bg-black/80 transition-colors">
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                  </div>
                  <span className="font-bold">linkedin.com/in/arpit-rajput</span>
                </a>
              </div>
            </div>

            <div className="bg-black/10 p-6">
              <p className="text-black/70 text-sm font-mono">
                // Available for architecture consulting,
                <br />
                // system design, and full-build projects.
                <br />
                <span className="text-black font-bold">
                  // I design it. I build it. I scale it.
                </span>
              </p>
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            <div>
              <label className="text-xs font-bold text-black/60 tracking-widest block mb-2">
                NAME
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="w-full bg-white/80 border-2 border-black/20 px-4 py-3 text-black placeholder-black/30 focus:border-black focus:outline-none transition-colors"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-black/60 tracking-widest block mb-2">
                EMAIL
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="w-full bg-white/80 border-2 border-black/20 px-4 py-3 text-black placeholder-black/30 focus:border-black focus:outline-none transition-colors"
                placeholder="your@email.com"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-black/60 tracking-widest block mb-2">
                MESSAGE
              </label>
              <textarea
                required
                rows={5}
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                className="w-full bg-white/80 border-2 border-black/20 px-4 py-3 text-black placeholder-black/30 focus:border-black focus:outline-none transition-colors resize-none"
                placeholder="Tell me about your project..."
              />
            </div>
            <button
              type="submit"
              disabled={status === "sending"}
              className="w-full bg-black text-white font-bold py-4 hover:bg-black/80 transition-colors tracking-wider text-sm disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {status === "sending" && "SENDING..."}
              {status === "sent" && "MESSAGE SENT!"}
              {status === "error" && "FAILED — TRY AGAIN"}
              {status === "idle" && "SEND MESSAGE"}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
