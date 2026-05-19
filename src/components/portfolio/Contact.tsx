import { motion } from "motion/react";

export function Contact() {
  return (
    <section id="contact" className="relative mx-auto max-w-6xl px-6 py-32">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
        className="glass-strong relative overflow-hidden rounded-[2rem] p-10 text-center md:p-20"
        style={{ boxShadow: "var(--shadow-elevated)" }}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 opacity-40"
          style={{ background: "var(--gradient-aurora)", filter: "blur(80px)" }}
        />
        <p className="text-xs uppercase tracking-[0.4em] text-primary">// signal</p>
        <h2 className="mx-auto mt-3 max-w-3xl text-4xl font-bold leading-tight md:text-6xl" style={{ fontFamily: "Orbitron, sans-serif" }}>
          Let&apos;s build something <span className="text-gradient-gold">stellar</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
          Reach me directly — I respond within a single orbit.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <a
            href="tel:+96541160444"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground hover:shadow-[var(--shadow-glow-gold)]"
          >
            +965 41160444
          </a>
          <a
            href="https://wa.me/96541160444"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-primary/40 px-7 py-3 text-sm font-semibold hover:border-primary hover:bg-primary/10"
          >
            WhatsApp
          </a>
        </div>
      </motion.div>

      <footer className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-border/60 pt-8 text-xs text-muted-foreground md:flex-row">
        <div>© {new Date().getFullYear()} Mohamed Megahed Mohamed Abbas</div>
        <div className="tracking-[0.3em]">KUWAIT · EARTH · MILKY WAY</div>
      </footer>
    </section>
  );
}