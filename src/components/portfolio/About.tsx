import { motion } from "motion/react";

export function About() {
  return (
    <section id="about" className="relative mx-auto max-w-6xl px-6 py-32">
      <div className="grid items-center gap-12 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8 }}
        >
          <p className="mb-3 text-xs uppercase tracking-[0.4em] text-primary">// concept</p>
          <h2
            className="text-4xl font-bold leading-tight md:text-5xl"
            style={{ fontFamily: "Orbitron, sans-serif" }}
          >
            Engineering at the edge of the <span className="text-gradient-aurora">known universe</span>
          </h2>
          <p className="mt-6 text-muted-foreground">
            I build performant full-stack apps and motion-rich interfaces. From real-time mobile experiences to scalable backends, my work blends engineering precision with creative direction — design, marketing and 3D fluency in one orbit.
          </p>

          <div className="mt-8 grid grid-cols-3 gap-4">
            {[
              { k: "5+", v: "Stacks" },
              { k: "∞", v: "Curiosity" },
              { k: "360°", v: "Skillset" },
            ].map((s) => (
              <div key={s.v} className="glass rounded-2xl p-4 text-center">
                <div className="text-2xl font-bold text-gradient-gold" style={{ fontFamily: "Orbitron, sans-serif" }}>{s.k}</div>
                <div className="mt-1 text-[10px] uppercase tracking-widest text-muted-foreground">{s.v}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="perspective"
        >
          <div className="glass-strong relative rounded-3xl p-8 preserve-3d" style={{ boxShadow: "var(--shadow-elevated)" }}>
            <div className="absolute -inset-px rounded-3xl bg-[var(--gradient-aurora)] opacity-20 blur-xl" aria-hidden />
            <div className="relative">
              <div className="text-xs uppercase tracking-[0.3em] text-primary">Identity</div>
              <h3 className="mt-2 text-2xl font-semibold">Mohamed Megahed Mohamed Abbas</h3>
              <p className="mt-1 text-sm text-muted-foreground">Full Stack Mobile & Web Developer</p>
              <div className="mt-6 grid gap-3 text-sm">
                <Row label="Location" value="Kuwait" />
                <Row label="Mobile" value="+965 41160444" />
                <Row label="Focus" value="Web · Mobile · Motion" />
                <Row label="Languages" value="EN · AR" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between border-b border-border/60 pb-2 last:border-0">
      <span className="text-xs uppercase tracking-widest text-muted-foreground">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}