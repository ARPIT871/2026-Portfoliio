"use client";

import { motion } from "framer-motion";
import DotNetwork from "./DotNetwork";
import Sphere3D from "./Sphere3D";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-electric">
      {/* Dot network background */}
      <DotNetwork />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 py-32 w-full grid lg:grid-cols-2 gap-12 items-center">
        {/* Text card */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative"
        >
          <div className="border-2 border-black/30 bg-electric/60 backdrop-blur-sm p-8 md:p-12">
            <h1 className="text-[80px] md:text-[120px] lg:text-[140px] font-black leading-[0.85] tracking-tighter text-black">
              HEY!
            </h1>
            <div className="mt-6 border-t-2 border-dashed border-black/30 pt-6">
              <p className="text-lg md:text-xl text-black/90 leading-relaxed">
                You&apos;ve arrived at the portfolio of{" "}
                <strong className="text-black font-black">Arpit Rajput</strong>{" "}
                — a Software Architect who designs systems, scales infrastructure,
                and writes every line of code. Based in Bhopal, India.
                I don&apos;t just build — I architect.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Animated Architecture Visualization */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="flex justify-center lg:justify-end"
        >
          <div className="relative">
            <Sphere3D />
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10">
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-black/60 text-sm font-mono"
        >
          scroll down
        </motion.div>
      </div>
    </section>
  );
}
