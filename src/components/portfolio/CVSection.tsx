import { motion } from "motion/react";

const CV_URL = "/Mohamed-Megahed-CV.pdf";

export function CVSection() {
  return (
    <section id="cv" className="relative mx-auto max-w-6xl px-6 py-32">
      <div className="grid items-stretch gap-8 md:grid-cols-5">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="md:col-span-2"
        >
          <p className="text-xs uppercase tracking-[0.4em] text-primary">// transmission</p>
          <h2 className="mt-2 text-4xl font-bold md:text-5xl" style={{ fontFamily: "Orbitron, sans-serif" }}>
            The <span className="text-gradient-gold">CV</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Preview my complete dossier or beam it down as a PDF.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={CV_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-105 hover:shadow-[var(--shadow-glow-gold)]"
            >
              Preview
            </a>
            <a
              href={CV_URL}
              download
              className="inline-flex items-center gap-2 rounded-full border border-primary/40 px-6 py-3 text-sm font-semibold transition-all hover:border-primary hover:bg-primary/10"
            >
              Download PDF
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 60, rotateX: 8 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9 }}
          className="md:col-span-3"
        >
          <div
            className="glass-strong relative overflow-hidden rounded-3xl p-2"
            style={{ boxShadow: "var(--shadow-elevated)" }}
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -inset-1 -z-10 rounded-3xl opacity-30 blur-2xl"
              style={{ background: "var(--gradient-aurora)" }}
            />
            <object
              data={CV_URL + "#toolbar=0&navpanes=0"}
              type="application/pdf"
              className="h-[560px] w-full rounded-2xl bg-background"
              aria-label="Mohamed Megahed CV preview"
            >
              <div className="p-6 text-sm text-muted-foreground">
                Your browser can't display PDFs inline.{" "}
                <a href={CV_URL} className="text-primary underline" target="_blank" rel="noreferrer">
                  Open the CV
                </a>
              </div>
            </object>
          </div>
        </motion.div>
      </div>
    </section>
  );
}