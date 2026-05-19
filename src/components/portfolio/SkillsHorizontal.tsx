import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

type Skill = { name: string; tag: string; desc: string; accent: "gold" | "cyan" | "violet" };

const skills: Skill[] = [
  { name: "Next.js", tag: "Framework", desc: "SSR, RSC, edge-ready full-stack apps with elegant DX.", accent: "gold" },
  { name: "React", tag: "Frontend", desc: "Composable UI architecture with hooks, suspense and motion.", accent: "cyan" },
  { name: "React Native", tag: "Mobile", desc: "Cross-platform mobile apps with native feel and performance.", accent: "violet" },
  { name: "Node.js", tag: "Backend", desc: "Scalable, event-driven services and APIs at speed.", accent: "gold" },
  { name: "Express.js", tag: "API", desc: "Minimal, fast HTTP routing and middleware pipelines.", accent: "cyan" },
  { name: "PHP · Laravel", tag: "Backend", desc: "Elegant MVC backends, queues and eloquent data.", accent: "violet" },
  { name: "Python · Django", tag: "Backend", desc: "Batteries-included server apps with ORM and admin.", accent: "gold" },
  { name: "GitHub Workflows", tag: "DevOps", desc: "CI/CD pipelines, automation and release engineering.", accent: "cyan" },
  { name: "Tailwind CSS", tag: "Styling", desc: "Design-system driven utility CSS at lightspeed.", accent: "violet" },
  { name: "Bootstrap", tag: "Styling", desc: "Rapid, responsive UI scaffolding when needed.", accent: "gold" },
];

export function SkillsHorizontal() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  // Translate the inner track horizontally as the user scrolls.
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-78%"]);

  return (
    <section id="skills" ref={ref} className="relative" style={{ height: `${skills.length * 55}vh` }}>
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
          <div className="absolute left-1/2 top-1/2 h-[60vh] w-[60vh] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--gradient-aurora)] opacity-10 blur-3xl" />
        </div>

        <div className="absolute left-0 right-0 top-10 z-10 mx-auto max-w-6xl px-6">
          <p className="text-xs uppercase tracking-[0.4em] text-primary">// discoverability</p>
          <h2 className="mt-2 text-3xl font-bold md:text-5xl" style={{ fontFamily: "Orbitron, sans-serif" }}>
            Skills, <span className="text-gradient-gold">in orbit</span>
          </h2>
          <p className="mt-2 max-w-md text-sm text-muted-foreground">Scroll to traverse the constellation. Each card is a node in my tech galaxy.</p>
        </div>

        <motion.div style={{ x }} className="flex gap-6 pl-[8vw] pr-[8vw] will-change-transform">
          {skills.map((s, i) => (
            <SkillCard key={s.name} s={s} i={i} />
          ))}
        </motion.div>

        <div className="absolute bottom-8 right-8 z-10 text-[10px] uppercase tracking-[0.4em] text-muted-foreground">
          → horizontal
        </div>
      </div>
    </section>
  );
}

function SkillCard({ s, i }: { s: Skill; i: number }) {
  const accent =
    s.accent === "gold"
      ? "var(--gold)"
      : s.accent === "cyan"
        ? "var(--cyan)"
        : "var(--violet)";
  return (
    <motion.article
      whileHover={{ y: -10, rotateX: 6, rotateY: -6 }}
      transition={{ type: "spring", stiffness: 200, damping: 18 }}
      className="perspective relative h-[60vh] min-h-[420px] w-[80vw] max-w-[380px] shrink-0"
    >
      <div
        className="glass-strong relative h-full w-full overflow-hidden rounded-3xl p-8 preserve-3d"
        style={{ boxShadow: `0 30px 80px -20px ${accent}55, 0 0 1px ${accent}66 inset` }}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full blur-3xl"
          style={{ background: accent, opacity: 0.35 }}
        />
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">{s.tag}</span>
            <span className="text-xs text-muted-foreground" style={{ fontFamily: "Orbitron, sans-serif" }}>
              0{i + 1}
            </span>
          </div>
          <h3
            className="mt-auto text-4xl font-bold leading-tight"
            style={{ fontFamily: "Orbitron, sans-serif", color: accent }}
          >
            {s.name}
          </h3>
          <p className="mt-4 text-sm text-muted-foreground">{s.desc}</p>
          <div className="mt-6 h-px w-full" style={{ background: `linear-gradient(90deg, ${accent}, transparent)` }} />
        </div>
      </div>
    </motion.article>
  );
}