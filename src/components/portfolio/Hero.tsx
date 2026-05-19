import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "motion/react";
import planetGold from "@/assets/planet-gold.png";
import planetCyan from "@/assets/planet-cyan.png";

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yPlanet = useTransform(scrollYProgress, [0, 1], [0, 240]);
  const yPlanet2 = useTransform(scrollYProgress, [0, 1], [0, -180]);
  const yTitle = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  // 3D tilt on title from mouse
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-1, 1], [10, -10]), { stiffness: 120, damping: 14 });
  const ry = useSpring(useTransform(mx, [-1, 1], [-12, 12]), { stiffness: 120, damping: 14 });

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <section
      id="top"
      ref={ref}
      onMouseMove={(e) => {
        const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
        mx.set(((e.clientX - r.left) / r.width) * 2 - 1);
        my.set(((e.clientY - r.top) / r.height) * 2 - 1);
      }}
      className="perspective relative flex min-h-[100svh] items-center justify-center overflow-hidden px-4"
    >
      {/* Aurora glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/3 -z-10 h-[60vh] w-[60vh] -translate-x-1/2 -translate-y-1/2 rounded-full animate-pulse-glow"
        style={{ background: "var(--gradient-aurora)", opacity: 0.35 }}
        aria-hidden
      />

      {/* Planets */}
      <motion.img
        src={planetGold}
        alt=""
        aria-hidden
        width={500}
        height={500}
        style={{ y: yPlanet }}
        className="pointer-events-none absolute -right-20 top-24 w-[280px] opacity-90 md:right-10 md:top-32 md:w-[460px] animate-float"
      />
      <motion.img
        src={planetCyan}
        alt=""
        aria-hidden
        width={260}
        height={260}
        style={{ y: yPlanet2 }}
        className="pointer-events-none absolute -left-10 bottom-24 w-[180px] opacity-80 md:left-20 md:w-[260px] animate-float"
      />

      {/* Orbiting ring */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[80vmin] w-[80vmin] -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/15 animate-spin-slow"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[110vmin] w-[110vmin] -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/10 animate-spin-slow"
        style={{ animationDuration: "120s", animationDirection: "reverse" }}
      />

      <motion.div
        style={{ y: yTitle, opacity, rotateX: rx, rotateY: ry }}
        className="preserve-3d relative z-10 mx-auto max-w-4xl text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={mounted ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs uppercase tracking-[0.3em] text-primary"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_10px_var(--gold)]" />
          Available for new universes
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={mounted ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.1 }}
          className="text-5xl font-black leading-[0.95] tracking-tight md:text-7xl lg:text-8xl"
          style={{ fontFamily: "Orbitron, sans-serif" }}
        >
          <span className="block text-foreground">Mohamed</span>
          <span className="block text-gradient-gold">Megahed</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={mounted ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mx-auto mt-6 max-w-xl text-base text-muted-foreground md:text-lg"
        >
          Full Stack Mobile & Web Developer crafting cosmic-grade digital experiences across the React, Node, Laravel & Django galaxies.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={mounted ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href="#skills"
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-105 hover:shadow-[var(--shadow-glow-gold)]"
          >
            Explore the orbit
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </a>
          <a
            href="#cv"
            className="inline-flex items-center gap-2 rounded-full border border-primary/40 px-7 py-3 text-sm font-semibold text-foreground transition-all hover:border-primary hover:bg-primary/10"
          >
            View CV
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-xs uppercase tracking-[0.4em] text-muted-foreground">
        <div className="flex flex-col items-center gap-2">
          <span>Scroll</span>
          <div className="h-10 w-px bg-gradient-to-b from-primary to-transparent" />
        </div>
      </div>
    </section>
  );
}