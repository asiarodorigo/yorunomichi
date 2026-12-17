import { useState } from "react";

const hall = {
  url: "https://images.pexels.com/photos/31410986/pexels-photo-31410986.jpeg?auto=compress&cs=tinysrgb&w=1600",
};
import { cn } from "@/lib/utils";

import { Reveal } from "./Reveal";

const COUNT = 9;

/** Closing scene: the visitor lights the hall's lanterns one by one. */
export function Lanterns() {
  const [lit, setLit] = useState<boolean[]>(() => Array.from({ length: COUNT }, () => false));
  const total = lit.filter(Boolean).length;
  const all = total === COUNT;

  const toggle = (i: number) => setLit((prev) => prev.map((v, j) => (j === i ? !v : v)));

  return (
    <section id="dopo-la-luce" className="relative overflow-hidden py-28 sm:py-40">
      <img
        src={hall.url}
        alt="Una lunga sala del tempio con le finestre di carta illuminate"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-[filter] duration-1000"
        style={{ filter: `brightness(${0.35 + (total / COUNT) * 0.65})` }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-b from-background via-background/40 to-background"
      />

      <div className="relative mx-auto max-w-6xl px-[5vw]">
        <Reveal>
          <p className="eyebrow text-moon">Capitolo 05</p>
          <h2 className="mt-4 font-wide text-5xl font-extrabold text-foreground sm:text-8xl">
            Dopo la luce
          </h2>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
            L&rsquo;ultima sala è buia finché non la svegli tu. Accendi le lanterne, una alla volta.
          </p>
        </Reveal>

        <Reveal delay={150}>
          <div className="mt-14 grid grid-cols-3 gap-3 sm:grid-cols-9 sm:gap-4">
            {lit.map((on, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Lanterna ${i + 1}`}
                aria-pressed={on}
                onClick={() => toggle(i)}
                className={cn(
                  "aspect-3/4 rounded-sm border transition-all duration-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                  on
                    ? "lantern-lit border-lantern bg-lantern shadow-(--shadow-lantern)"
                    : "border-border bg-background/60 backdrop-blur-sm hover:border-lantern/60 hover:bg-lantern/15",
                )}
              />
            ))}
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <p className="eyebrow text-foreground" aria-live="polite">
              {total} / {COUNT} lanterne accese
            </p>
            <p
              className={cn(
                "text-sm text-lantern transition-opacity duration-700",
                all ? "opacity-100" : "opacity-0",
              )}
            >
              {all ? "La sala è sveglia. Resta quanto vuoi." : "\u00a0"}
            </p>
          </div>
        </Reveal>
      </div>

      <p
        aria-hidden="true"
        className="vertical-jp absolute right-[3vw] top-28 hidden text-xl text-foreground/70 lg:block"
      >
        光のあと
      </p>
    </section>
  );
}
