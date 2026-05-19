import { motion } from "motion/react";

const items = [
  { t: "Digital Marketing", d: "Strategy, funnels and growth across channels." },
  { t: "Media Buyer", d: "Paid acquisition with measurable ROAS." },
  { t: "SEO Specialist", d: "Technical & on-page SEO for sustainable reach." },
  { t: "Graphic Design", d: "Photoshop · Illustrator · InDesign · Canva." },
  { t: "Video Editing", d: "Narrative cuts, color and pacing." },
  { t: "Motion Graphics", d: "After Effects-grade motion language." },
  { t: "Whiteboard Animation", d: "Explainer-style visual storytelling." },
  { t: "Office (IC3)", d: "Word, Excel, PowerPoint, business email." },
  { t: "3D · Curious", d: "Working knowledge of 3D for interactive web." },
];

export function Creative() {
  return (
    <section id="creative" className="relative mx-auto max-w-6xl px-6 py-32">
      <div className="mb-12 max-w-2xl">
        <p className="text-xs uppercase tracking-[0.4em] text-primary">// constellation</p>
        <h2 className="mt-2 text-4xl font-bold md:text-5xl" style={{ fontFamily: "Orbitron, sans-serif" }}>
          A <span className="text-gradient-aurora">multi-discipline</span> orbit
        </h2>
        <p className="mt-4 text-muted-foreground">
          Beyond engineering — creative, marketing and operational stars in the same system.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((it, i) => (
          <motion.div
            key={it.t}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
            whileHover={{ y: -6 }}
            className="group glass relative overflow-hidden rounded-2xl p-6"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              style={{ background: "var(--gradient-aurora)", filter: "blur(40px)", opacity: 0.15 }}
            />
            <div className="flex items-start justify-between">
              <h3 className="text-lg font-semibold text-foreground">{it.t}</h3>
              <span className="text-[10px] text-muted-foreground" style={{ fontFamily: "Orbitron, sans-serif" }}>
                · {String(i + 1).padStart(2, "0")}
              </span>
            </div>
            <p className="mt-3 text-sm text-muted-foreground">{it.d}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}