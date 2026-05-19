import { motion } from "motion/react";

const groups = [
  {
    title: "Frontend",
    accent: "var(--gold)",
    items: ["React", "TypeScript", "Next.js", "Three.js", "Framer Motion"],
  },
  {
    title: "Backend",
    accent: "var(--cyan)",
    items: ["Node.js", "Express", "PostgreSQL", "Drizzle ORM", "REST APIs"],
  },
  {
    title: "Design",
    accent: "var(--violet)",
    items: ["Figma", "UI/UX", "Motion Design", "Design Systems", "Prototyping"],
  },
  {
    title: "Tools",
    accent: "var(--gold)",
    items: ["Git", "Docker", "CI/CD", "Vercel", "AWS"],
  },
];

export function ToolBelt() {
  return (
    <section id="toolbelt" className="relative mx-auto max-w-6xl px-6 py-32">
      <div className="mb-12 max-w-2xl">
        <p className="text-xs uppercase tracking-[0.4em] text-primary">// arsenal</p>
        <h2
          className="mt-2 text-4xl font-bold md:text-5xl"
          style={{ fontFamily: "Orbitron, sans-serif" }}
        >
          The <span className="text-gradient-aurora">tool belt</span>
        </h2>
        <p className="mt-4 text-muted-foreground">
          A categorized map of the technologies and disciplines I navigate daily.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {groups.map((g, gi) => (
          <motion.div
            key={g.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: gi * 0.08 }}
            whileHover={{ y: -6 }}
            className="glass-strong relative overflow-hidden rounded-2xl p-6"
            style={{ boxShadow: `0 20px 60px -20px ${g.accent}40, 0 0 1px ${g.accent}55 inset` }}
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full blur-3xl"
              style={{ background: g.accent, opacity: 0.25 }}
            />
            <div className="flex items-center justify-between">
              <h3
                className="text-lg font-semibold"
                style={{ fontFamily: "Orbitron, sans-serif", color: g.accent }}
              >
                {g.title}
              </h3>
              <span className="text-[10px] text-muted-foreground" style={{ fontFamily: "Orbitron, sans-serif" }}>
                0{gi + 1}
              </span>
            </div>
            <ul className="mt-5 flex flex-wrap gap-2">
              {g.items.map((it) => (
                <li
                  key={it}
                  className="rounded-full border border-border/70 bg-background/40 px-3 py-1.5 text-xs text-foreground/90 transition-colors"
                  style={{ borderColor: `${g.accent}33` }}
                >
                  {it}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}