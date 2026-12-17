import { useEffect, useRef, type CSSProperties } from "react";

const heroTemple = {
  url: "https://images.pexels.com/photos/31268064/pexels-photo-31268064.jpeg?auto=compress&cs=tinysrgb&w=2000",
};
const hill = {
  url: "https://images.pexels.com/photos/10725327/pexels-photo-10725327.jpeg?auto=compress&cs=tinysrgb&w=1600",
};

const LETTERS = [
  { char: "Y", speed: 70, delay: 0 },
  { char: "O", speed: 110, delay: 120 },
  { char: "R", speed: 85, delay: 240 },
  { char: "U", speed: 130, delay: 360 },
];

const CHAPTERS = [
  { n: "01", href: "#cancello", label: "Il cancello nascosto" },
  { n: "02", href: "#cancello", label: "Cipresso bruciato" },
  { n: "03", href: "#giardino", label: "Luce di lanterna" },
  { n: "04", href: "#giardino", label: "Il giardino dormiente" },
  { n: "05", href: "#dopo-la-luce", label: "Dopo la luce" },
];

/**
 * Pinned opening scene. Scroll progress (--p, 0..1) and pointer position (--mx, --my, -1..1)
 * are written as CSS variables on the section; every layer moves from those.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let mx = 0;
    let my = 0;
    let cx = 0;
    let cy = 0;

    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const range = rect.height - window.innerHeight;
      const p = range > 0 ? Math.min(Math.max(-rect.top / range, 0), 1) : 0;
      el.style.setProperty("--p", p.toFixed(4));
      cx += (mx - cx) * 0.08;
      cy += (my - cy) * 0.08;
      el.style.setProperty("--mx", cx.toFixed(4));
      el.style.setProperty("--my", cy.toFixed(4));
      if (Math.abs(mx - cx) > 0.001 || Math.abs(my - cy) > 0.001) schedule();
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const onMove = (e: PointerEvent) => {
      if (reduce || e.pointerType !== "mouse") return;
      mx = (e.clientX / window.innerWidth - 0.5) * 2;
      my = (e.clientY / window.innerHeight - 0.5) * 2;
      schedule();
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <section
      ref={ref}
      id="inizio"
      className="relative h-[240vh]"
      style={{ "--p": 0, "--mx": 0, "--my": 0 } as CSSProperties}
    >
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* temple + moon */}
        <img
          src={heroTemple.url}
          alt="Un tempio giapponese nella nebbia, davanti a una grande luna rossa"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover will-change-transform"
          style={{
            transform:
              "translate3d(calc(var(--mx) * -14px), calc(var(--my) * -10px + var(--p) * -6vh), 0) scale(calc(1.08 + var(--p) * 0.3))",
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-b from-background/70 via-transparent to-background"
        />

        {/* giant name */}
        <h1
          aria-label="YORU"
          className="absolute inset-x-0 bottom-[19vh] flex justify-between px-[4vw] font-wide text-[20vw] font-extrabold text-foreground sm:bottom-[14vh] sm:text-[23vw]"
          style={{
            transform: "translate3d(calc(var(--mx) * 10px), calc(var(--my) * 6px), 0)",
          }}
        >
          {LETTERS.map((l) => (
            <span
              key={l.char}
              aria-hidden="true"
              className="inline-block will-change-transform"
              style={{
                transform: `translate3d(0, calc(var(--p) * -${l.speed}vh), 0)`,
                opacity: "calc(1 - var(--p) * 1.1)",
              }}
            >
              <span
                className="hero-letter inline-block drop-shadow-2xl"
                style={{ animationDelay: `${l.delay + 300}ms` }}
              >
                {l.char}
              </span>
            </span>
          ))}
        </h1>

        {/* grass in front of the letters */}
        <img
          src={hill.url}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[6vh] left-1/2 h-[32vh] w-[220vw] sm:w-[120vw] max-w-none object-cover object-top will-change-transform sm:h-[44vh]"
          style={{
            transform:
              "translate3d(calc(-50% + var(--mx) * 26px), calc(var(--my) * 8px + var(--p) * 30vh), 0)",
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[22vh] bg-linear-to-t from-background to-transparent"
        />

        {/* copy */}
        <div
          className="absolute left-[5vw] top-[16vh] max-w-xs sm:top-[18vh] sm:max-w-md"
          style={{
            opacity: "calc(1 - var(--p) * 3)",
            transform: "translate3d(0, calc(var(--p) * -12vh), 0)",
          }}
        >
          <p className="eyebrow fade-up text-moon" style={{ animationDelay: "900ms" }}>
            Capitolo 00 — Il sentiero della notte
          </p>
          <p
            className="fade-up mt-4 font-wide text-2xl font-bold text-foreground sm:text-4xl"
            style={{ animationDelay: "1050ms" }}
          >
            Dove il silenzio rivela l&rsquo;invisibile.
          </p>
          <p
            className="fade-up mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground"
            style={{ animationDelay: "1200ms" }}
          >
            Entra nel giardino dopo il tramonto: cinque capitoli da attraversare a piedi, tra
            cipressi, pietra e luce di lanterna.
          </p>
        </div>

        <p
          aria-hidden="true"
          className="vertical-jp absolute right-[4vw] top-[46vh] text-lg sm:top-[18vh] text-foreground/80 sm:text-xl"
          style={{ opacity: "calc(1 - var(--p) * 2)" }}
        >
          夜の道
        </p>

        {/* chapter index */}
        <nav
          aria-label="Capitoli"
          className="absolute bottom-[4vh] left-[5vw] flex items-center gap-6"
          style={{ opacity: "calc(1 - var(--p) * 2)" }}
        >
          {CHAPTERS.map((c) => (
            <a
              key={c.n}
              href={c.href}
              aria-label={`${c.n} ${c.label}`}
              className="group relative font-display text-lg text-foreground/80 transition-colors hover:text-moon"
            >
              {c.n}
              <span className="pointer-events-none absolute -top-6 left-0 whitespace-nowrap text-[0.65rem] uppercase tracking-[0.2em] text-foreground opacity-0 transition-opacity group-hover:opacity-100">
                {c.label}
              </span>
            </a>
          ))}
        </nav>
        <p
          className="eyebrow absolute bottom-[4.5vh] right-[5vw] text-muted-foreground"
          style={{ opacity: "calc(1 - var(--p) * 4)" }}
        >
          Scorri ↓
        </p>
      </div>
    </section>
  );
}
