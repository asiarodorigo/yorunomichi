import { createFileRoute } from "@tanstack/react-router";

const petalsImg = {
  url: "https://images.pexels.com/photos/11216401/pexels-photo-11216401.jpeg?auto=compress&cs=tinysrgb&w=1200",
};
const gate = {
  url: "https://images.pexels.com/photos/7107625/pexels-photo-7107625.jpeg?auto=compress&cs=tinysrgb&w=1600",
};
const lantern = {
  url: "https://images.pexels.com/photos/41269639/pexels-photo-41269639.jpeg?auto=compress&cs=tinysrgb&w=1200",
};
const torii = {
  url: "https://images.pexels.com/photos/32510084/pexels-photo-32510084.jpeg?auto=compress&cs=tinysrgb&w=1600",
};
import { Hero } from "@/components/yoru/Hero";
import { Lanterns } from "@/components/yoru/Lanterns";
import { Petals } from "@/components/yoru/Petals";
import { Reveal } from "@/components/yoru/Reveal";
import { TiltCard } from "@/components/yoru/TiltCard";

const TITLE = "YORU — Il sentiero della notte";
const DESCRIPTION =
  "Un'esperienza notturna giapponese in cinque capitoli: novanta minuti tra cipressi, pietra e luce di lanterna.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const NAV = [
  { href: "#cancello", label: "Cancello" },
  { href: "#giardino", label: "Giardino" },
  { href: "#capitoli", label: "Capitoli" },
  { href: "#dopo-la-luce", label: "Dopo la luce" },
];

const CHAPTERS = [
  {
    n: "01",
    name: "Il cancello nascosto",
    text: "Si lascia la strada. Le voci si abbassano da sole.",
  },
  {
    n: "02",
    name: "Cipresso bruciato",
    text: "Legno nero, profumo di resina e fumo antico.",
  },
  {
    n: "03",
    name: "Luce di lanterna",
    text: "Un sentiero di pietra, una fiamma ogni dieci passi.",
  },
  {
    n: "04",
    name: "Il giardino dormiente",
    text: "Aceri rossi, acqua ferma, la luna sopra il tetto.",
  },
  {
    n: "05",
    name: "Dopo la luce",
    text: "L'ultima sala. Si esce più lenti di come si è entrati.",
  },
];

function Mark() {
  return (
    <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
      <circle cx="16" cy="14" r="9" className="fill-moon" />
      <path d="M4 25h24" className="stroke-foreground" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function Index() {
  return (
    <div className="relative bg-background text-foreground">
      <Petals />

      <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-[5vw] py-5 bg-linear-to-b from-background/85 to-transparent">
        <a href="#inizio" className="flex items-center gap-3" aria-label="YORU, torna all'inizio">
          <Mark />
          <span className="leading-none">
            <span className="block font-wide text-sm font-bold">Yoru</span>
            <span className="eyebrow mt-1 block text-[0.55rem] text-muted-foreground">
              Sentiero della notte
            </span>
          </span>
        </a>
        <nav aria-label="Sezioni" className="hidden items-center gap-8 md:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="eyebrow text-foreground/80 transition-colors hover:text-moon"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      <main>
        <Hero />

        {/* 01 — the gate */}
        <section id="cancello" className="relative flex min-h-screen items-center overflow-hidden">
          <img
            src={gate.url}
            alt="Un vecchio cancello di cipresso bruciato lasciato socchiuso nella nebbia"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-linear-to-b from-background via-background/20 to-background"
          />
          <div className="relative mx-auto grid w-full max-w-6xl gap-10 px-[5vw] py-28 md:grid-cols-2">
            <Reveal>
              <p className="eyebrow text-moon">Capitoli 01 — 02</p>
              <h2 className="mt-4 font-wide text-4xl font-extrabold sm:text-6xl">
                Cipresso bruciato, pietra consumata, un cancello lasciato aperto.
              </h2>
            </Reveal>
            <Reveal delay={200} className="self-end md:pl-16">
              <p className="text-sm leading-relaxed text-foreground/80 sm:text-base">
                Nessuna insegna, nessuna biglietteria. Solo un cancello socchiuso e un sentiero che
                scompare nella nebbia. Da qui in poi non c&rsquo;è niente da capire: si cammina, si
                ascolta, si lascia che gli occhi si abituino al buio.
              </p>
              <a
                href="#giardino"
                className="eyebrow mt-8 inline-flex items-center gap-3 border-b border-moon pb-2 text-foreground transition-colors hover:text-moon"
              >
                Attraversa il cancello <span aria-hidden="true">→</span>
              </a>
            </Reveal>
          </div>
        </section>

        {/* 02 — the garden gallery */}
        <section id="giardino" className="relative mx-auto max-w-7xl px-[5vw] py-28 sm:py-36">
          <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow text-moon">Capitoli 03 — 04</p>
              <h2 className="mt-4 font-wide text-4xl font-extrabold sm:text-6xl">
                Il giardino dormiente
              </h2>
            </div>
            <p className="max-w-xs text-sm text-muted-foreground">
              Passa sopra le immagini: il giardino si muove con te.
            </p>
          </Reveal>
          <div className="grid gap-4 md:grid-cols-3 md:grid-rows-2">
            <Reveal className="md:col-span-2 md:row-span-2">
              <TiltCard
                src={torii.url}
                alt="Un portale torii rosso sotto la luna, con rami di acero e ciliegio in primo piano"
                label="Il portale"
                index="01"
                className="aspect-3/2 h-full md:aspect-auto"
              />
            </Reveal>
            <Reveal delay={120}>
              <TiltCard
                src={lantern.url}
                alt="Una lanterna di pietra coperta di muschio che illumina un sentiero"
                label="Lanterna"
                index="02"
                className="aspect-4/3"
              />
            </Reveal>
            <Reveal delay={240}>
              <TiltCard
                src={petalsImg.url}
                alt="Foglie d'acero e petali che cadono davanti alla luna rossa"
                label="Momiji"
                index="03"
                className="aspect-4/3"
              />
            </Reveal>
          </div>
        </section>

        {/* 03 — the five chapters */}
        <section id="capitoli" className="relative border-y border-border bg-card/40 py-28 sm:py-36">
          <div className="mx-auto max-w-6xl px-[5vw]">
            <Reveal>
              <p className="eyebrow text-moon">Il percorso</p>
              <h2 className="mt-4 max-w-4xl font-wide text-4xl font-extrabold sm:text-6xl">
                Cinque capitoli, novanta minuti, una mente quieta.
              </h2>
            </Reveal>
            <ol className="mt-14">
              {CHAPTERS.map((c, i) => (
                <li key={c.n}>
                  <Reveal delay={i * 80}>
                    <div className="group grid grid-cols-[auto_minmax(0,1fr)] items-baseline gap-x-5 gap-y-1 border-t border-border py-6 transition-[padding,background-color] duration-500 hover:bg-moon/10 hover:px-4 sm:gap-x-10">
                      <span className="eyebrow text-moon">{c.n}</span>
                      <div className="min-w-0">
                        <h3 className="font-wide text-xl font-bold transition-colors group-hover:text-moon sm:text-3xl">
                          {c.name}
                        </h3>
                        <p className="mt-2 text-sm text-muted-foreground">{c.text}</p>
                      </div>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <Lanterns />
      </main>

      <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-border px-[5vw] py-8">
        <div className="flex items-center gap-3">
          <Mark />
          <span className="font-wide text-sm font-bold">Yoru</span>
        </div>
        <p className="font-mincho text-sm text-muted-foreground">夜の道</p>
        <a href="#inizio" className="eyebrow text-foreground/80 transition-colors hover:text-moon">
          Torna all&rsquo;inizio ↑
        </a>
      </footer>
    </div>
  );
}
