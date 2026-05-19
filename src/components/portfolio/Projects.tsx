import { motion } from "motion/react";

type Project = {
  name: string;
  tagline: string;
  desc: string;
  tags: string[];
  accent: string;
};

const projects: Project[] = [
  {
    name: "Nebula UI",
    tagline: "Galactic component library",
    desc: "A comprehensive component library crafted with galactic aesthetics and built for modern React applications. Full TypeScript support and an interactive Storybook.",
    tags: ["React", "TypeScript", "Storybook"],
    accent: "var(--gold)",
  },
  {
    name: "Orbit",
    tagline: "Real-time collaboration",
    desc: "A real-time visual collaboration platform designed for remote teams. Implements conflict-free replicated data types for seamless multi-user editing.",
    tags: ["CRDT", "WebSockets", "Canvas"],
    accent: "var(--cyan)",
  },
  {
    name: "Stellar CMS",
    tagline: "AI-augmented headless CMS",
    desc: "A headless content management system augmented with AI content generation. Blazingly fast edge-rendered frontend.",
    tags: ["Next.js", "Edge", "AI"],
    accent: "var(--violet)",
  },
  {
    name: "Pulsar",
    tagline: "Developer analytics dashboard",
    desc: "Advanced developer analytics tracking deployment metrics, build times, and runtime performance across global edge networks.",
    tags: ["Analytics", "Edge", "Metrics"],
    accent: "var(--gold)",
  },
];

export function Projects() {
  return (
    <section id="projects" className="relative mx-auto max-w-6xl px-6 py-32">
      <div className="mb-12 max-w-2xl">
        <p className="text-xs uppercase tracking-[0.4em] text-primary">// missions</p>
        <h2
          className="mt-2 text-4xl font-bold md:text-5xl"
          style={{ fontFamily: "Orbitron, sans-serif" }}
        >
          Selected <span className="text-gradient-gold">projects</span>
        </h2>
        <p className="mt-4 text-muted-foreground">
          A handful of products from across the constellation.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <motion.article
            key={p.name}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: (i % 2) * 0.1 }}
            whileHover={{ y: -8, rotateX: 3, rotateY: -3 }}
            className="perspective group relative"
          >
            <div
              className="glass-strong relative h-full overflow-hidden rounded-3xl p-8 preserve-3d"
              style={{ boxShadow: `0 30px 80px -20px ${p.accent}55, 0 0 1px ${p.accent}55 inset` }}
            >
              <div
                aria-hidden
                className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full blur-3xl transition-opacity duration-500 group-hover:opacity-60"
                style={{ background: p.accent, opacity: 0.3 }}
              />
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                    {p.tagline}
                  </p>
                  <h3
                    className="mt-2 text-3xl font-bold md:text-4xl"
                    style={{ fontFamily: "Orbitron, sans-serif", color: p.accent }}
                  >
                    {p.name}
                  </h3>
                </div>
                <span
                  className="text-xs text-muted-foreground"
                  style={{ fontFamily: "Orbitron, sans-serif" }}
                >
                  0{i + 1}
                </span>
              </div>
              <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border px-3 py-1 text-[11px] text-foreground/90"
                    style={{ borderColor: `${p.accent}40` }}
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div
                className="mt-8 h-px w-full"
                style={{ background: `linear-gradient(90deg, ${p.accent}, transparent)` }}
              />
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}