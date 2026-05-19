import { useEffect, useState } from "react";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#toolbelt", label: "Tools" },
  { href: "#projects", label: "Projects" },
  { href: "#creative", label: "Creative" },
  { href: "#cv", label: "CV" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    fn();
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "py-2" : "py-5"
      }`}
    >
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-full px-5 py-3 transition-all duration-500 ${
          scrolled ? "glass-strong glow-gold/30 mx-4 md:mx-auto" : "mx-4 md:mx-auto"
        }`}
      >
        <a href="#top" className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-full border border-primary/40 bg-primary/10 font-bold text-primary" style={{ fontFamily: "Orbitron, sans-serif" }}>
            M
          </span>
          <span className="hidden text-sm font-medium tracking-widest text-muted-foreground sm:inline">
            MEGAHED<span className="text-primary">.</span>DEV
          </span>
        </a>
        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-full px-4 py-2 text-sm text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-all hover:shadow-[var(--shadow-glow-gold)]"
        >
          Hire me
        </a>
      </nav>
    </header>
  );
}