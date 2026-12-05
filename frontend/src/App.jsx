import React, { useEffect, useState } from "react";
import { site } from "./site.js";
import { ContactForm, MobileNav, MenuButton, ProjectFilters, ProjectGrid, TestimonialArrows, TestimonialQuote, TestimonialDots } from "./Interactions.jsx";

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <header className={"sticky top-0 z-40 border-b bg-surface/85 backdrop-blur transition-colors" + (scrolled ? " border-border" : " border-transparent")}>
      <div className="shell flex h-16 items-center justify-between gap-6 md:h-[4.5rem]">
        <a href="#top" aria-label="Auranex — home" className="shrink-0" onClick={() => setOpen(false)}>
          <span className="inline-flex items-center gap-3">
            <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" role="img" aria-label="Auranex" focusable="false">
              <path d="M27.04 7.76 A15 15 0 1 1 12.96 7.76" fill="none" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round" />
              <path d="M20 2.5 L10.5 34" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="square" />
              <path d="M20 2.5 L29.5 34" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="square" />
              <path d="M14.4 27.4 L20 21.6 L25.6 27.4" fill="none" stroke="hsl(var(--gold))" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter" />
            </svg>
            <span className="flex flex-col justify-center">
              <span className="font-body text-[0.8rem] font-medium uppercase leading-none tracking-[0.32em]">{"Auranex"}</span>
              <span className="mt-1.5 flex items-center gap-1.5">
                <span className="h-px w-5 bg-gold" aria-hidden="true" />
                <span className="font-mono text-[0.42rem] uppercase leading-none tracking-[0.3em] opacity-70">{"Technologies"}</span>
              </span>
            </span>
          </span>
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          <a href="#services" className="rounded-md px-3 py-2 text-sm font-medium text-ink/70 transition-colors hover:bg-surface-2 hover:text-ink">{"Services"}</a>
          <a href="#work" className="rounded-md px-3 py-2 text-sm font-medium text-ink/70 transition-colors hover:bg-surface-2 hover:text-ink">{"Work"}</a>
          <a href="#process" className="rounded-md px-3 py-2 text-sm font-medium text-ink/70 transition-colors hover:bg-surface-2 hover:text-ink">{"Process"}</a>
          <a href="#studio" className="rounded-md px-3 py-2 text-sm font-medium text-ink/70 transition-colors hover:bg-surface-2 hover:text-ink">{"Studio"}</a>
          <a href="#contact" className="rounded-md px-3 py-2 text-sm font-medium text-ink/70 transition-colors hover:bg-surface-2 hover:text-ink">{"Contact"}</a>
        </nav>
        <a href="#contact" className="hidden items-center gap-1.5 rounded-lg bg-navy px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-2 lg:inline-flex">
          {"Start a project"}
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-up-right h-3.5 w-3.5" aria-hidden="true">
            <path d="M7 7h10v10" />
            <path d="M7 17 17 7" />
          </svg>
        </a>
        <MenuButton open={open} setOpen={setOpen} />
      </div>
      <MobileNav open={open} close={() => setOpen(false)} />
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="shell py-12 md:py-14">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr_1fr] md:gap-8">
          <div>
            <a href="#top" aria-label="Auranex — home" className="inline-block text-white">
              <span className="inline-flex items-center gap-3 text-white">
                <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" role="img" aria-label="Auranex" focusable="false">
                  <path d="M27.04 7.76 A15 15 0 1 1 12.96 7.76" fill="none" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round" />
                  <path d="M20 2.5 L10.5 34" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="square" />
                  <path d="M20 2.5 L29.5 34" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="square" />
                  <path d="M14.4 27.4 L20 21.6 L25.6 27.4" fill="none" stroke="hsl(var(--gold))" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter" />
                </svg>
                <span className="flex flex-col justify-center">
                  <span className="font-body text-[0.8rem] font-medium uppercase leading-none tracking-[0.32em]">{"Auranex"}</span>
                  <span className="mt-1.5 flex items-center gap-1.5">
                    <span className="h-px w-5 bg-gold" aria-hidden="true" />
                    <span className="font-mono text-[0.42rem] uppercase leading-none tracking-[0.3em] opacity-70">{"Technologies"}</span>
                  </span>
                </span>
              </span>
            </a>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">{"Two engineers, one studio, no account managers."}</p>
            <p className="eyebrow mt-6 text-white/40">{"Karachi, Pakistan · est. 2021"}</p>
          </div>
          <nav aria-label="Footer">
            <p className="eyebrow text-white/45">{"Pages"}</p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a href="#services" className="text-sm text-white/70 transition-colors hover:text-gold">{"Services"}</a>
              </li>
              <li>
                <a href="#work" className="text-sm text-white/70 transition-colors hover:text-gold">{"Work"}</a>
              </li>
              <li>
                <a href="#process" className="text-sm text-white/70 transition-colors hover:text-gold">{"Process"}</a>
              </li>
              <li>
                <a href="#studio" className="text-sm text-white/70 transition-colors hover:text-gold">{"Studio"}</a>
              </li>
              <li>
                <a href="#contact" className="text-sm text-white/70 transition-colors hover:text-gold">{"Contact"}</a>
              </li>
            </ul>
          </nav>
          <div>
            <p className="eyebrow text-white/45">{"Elsewhere"}</p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a href="https://www.linkedin.com/company/auranex" target="_blank" rel="noopener noreferrer" className="text-sm text-white/70 transition-colors hover:text-gold">{"LinkedIn"}</a>
              </li>
              <li>
                <a href="https://github.com/auranex" target="_blank" rel="noopener noreferrer" className="text-sm text-white/70 transition-colors hover:text-gold">{"GitHub"}</a>
              </li>
              <li>
                <a href="mailto:hello@auranex.com" className="text-sm text-white/70 transition-colors hover:text-gold">{"Email"}</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="eyebrow text-white/40">{"© 2026 Auranex Technologies"}</p>
          <p className="eyebrow text-white/40">{"Built in-house"}</p>
        </div>
      </div>
    </footer>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-navy text-white">
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-70" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-24 -top-40 h-[540px] w-[540px] rounded-full bg-gold/20 blur-[130px]" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-56 left-1/4 h-[420px] w-[420px] rounded-full bg-[hsl(200_80%_45%/0.14)] blur-[130px]" aria-hidden="true" />
      <div className="shell relative grid gap-14 py-16 md:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
        <div>
          <span className="eyebrow inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-white/80">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
            {"Available for new projects from March 2027"}
          </span>
          <h1 className="mt-6 font-heading text-[clamp(2.4rem,5.2vw,4.1rem)] font-extrabold leading-[1.04] text-white">{"We build the software that runs your business."}</h1>
          <p className="mt-6 max-w-xl text-[1.05rem] leading-relaxed text-white/70">{"Auranex is two engineers. We design, build and maintain the systems companies actually work in: dispatch boards, billing engines, order flows, the tools nobody sees but everyone depends on."}</p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#contact" className="inline-flex items-center gap-2 rounded-lg bg-gold px-5 py-3 text-sm font-semibold text-navy transition-colors hover:bg-gold/90">
              {"Start a project"}
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4" aria-hidden="true">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </a>
            <a href="#work" className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-white/10">{"See the work"}</a>
          </div>
          <dl className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-white/10 pt-7">
            <div>
              <dt className="font-heading text-2xl font-bold text-white">{"5"}</dt>
              <dd className="mt-1 text-xs leading-snug text-white/55">{"projects shipped"}</dd>
            </div>
            <div>
              <dt className="font-heading text-2xl font-bold text-white">{"2021"}</dt>
              <dd className="mt-1 text-xs leading-snug text-white/55">{"studio since"}</dd>
            </div>
            <div>
              <dt className="font-heading text-2xl font-bold text-white">{"3"}</dt>
              <dd className="mt-1 text-xs leading-snug text-white/55">{"projects at a time"}</dd>
            </div>
          </dl>
        </div>
        <div className="relative">
          <div className="rounded-2xl border border-white/12 bg-white/[0.045] p-4 shadow-2xl backdrop-blur-sm sm:p-5">
            <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <p className="font-heading text-sm font-semibold text-white">{"Dispatch board"}</p>
                <p className="mt-0.5 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-white/45">{"Live · 3 shipments"}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-2.5 py-1 font-mono text-[0.55rem] uppercase tracking-[0.16em] text-white/60">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                {"Live"}
              </span>
            </div>
            <ul className="divide-y divide-white/[0.07]">
              <li className="flex items-center justify-between gap-3 py-3.5">
                <div className="min-w-0">
                  <p className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-white/45">{"AX-2481"}</p>
                  <p className="mt-1 truncate text-sm text-white/85">{"Karachi → Lahore"}</p>
                </div>
                <span className="shrink-0 rounded-full border px-2.5 py-1 font-mono text-[0.55rem] uppercase tracking-[0.14em] border-emerald-400/25 bg-emerald-400/10 text-emerald-200">{"On time"}</span>
              </li>
              <li className="flex items-center justify-between gap-3 py-3.5">
                <div className="min-w-0">
                  <p className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-white/45">{"AX-2493"}</p>
                  <p className="mt-1 truncate text-sm text-white/85">{"Qasim → Multan"}</p>
                </div>
                <span className="shrink-0 rounded-full border px-2.5 py-1 font-mono text-[0.55rem] uppercase tracking-[0.14em] border-gold/30 bg-gold/15 text-gold">{"Delayed"}</span>
              </li>
              <li className="flex items-center justify-between gap-3 py-3.5">
                <div className="min-w-0">
                  <p className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-white/45">{"AX-2504"}</p>
                  <p className="mt-1 truncate text-sm text-white/85">{"Lahore → Islamabad"}</p>
                </div>
                <span className="shrink-0 rounded-full border px-2.5 py-1 font-mono text-[0.55rem] uppercase tracking-[0.14em] border-emerald-400/25 bg-emerald-400/10 text-emerald-200">{"On time"}</span>
              </li>
            </ul>
            <div className="mt-2 border-t border-white/10 pt-4">
              <div className="flex items-center justify-between text-xs">
                <span className="text-white/55">{"Late legs flagged automatically"}</span>
                <span className="font-heading text-sm font-bold text-gold">{"92%"}</span>
              </div>
              <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-[92%] rounded-full bg-gold" />
              </div>
            </div>
          </div>
          <div className="absolute -inset-x-6 -bottom-6 -z-10 h-24 rounded-2xl bg-gold/10 blur-2xl" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="scroll-mt-24 border-b border-border py-16 md:py-24">
      <div className="shell">
        <div className="max-w-2xl">
          <span className="eyebrow text-gold-ink">{"Services"}</span>
          <h2 className="mt-3 font-heading text-[clamp(1.85rem,3.5vw,2.75rem)] font-extrabold leading-[1.12] text-ink">{"Four things, done properly"}</h2>
          <p className="mt-4 text-[1.02rem] leading-relaxed text-muted-foreground">{"We keep the offer narrow on purpose. Every project we take is one of these four, built by the people who scoped it."}</p>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <article className="group rounded-xl border border-border bg-card p-6 shadow-card transition duration-300 hover:-translate-y-1 hover:border-gold/40 hover:shadow-lift">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-gold/12 text-gold-ink">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-code-xml h-5 w-5" aria-hidden="true">
                <path d="m18 16 4-4-4-4" />
                <path d="m6 8-4 4 4 4" />
                <path d="m14.5 4-5 16" />
              </svg>
            </span>
            <h3 className="mt-5 font-heading text-lg font-bold text-ink">{"Custom software"}</h3>
            <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{"Internal tools and customer-facing products, scoped in writing and built so the next engineer can maintain them."}</p>
          </article>
          <article className="group rounded-xl border border-border bg-card p-6 shadow-card transition duration-300 hover:-translate-y-1 hover:border-gold/40 hover:shadow-lift">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-gold/12 text-gold-ink">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-workflow h-5 w-5" aria-hidden="true">
                <rect width="8" height="8" x="3" y="3" rx="2" />
                <path d="M7 11v4a2 2 0 0 0 2 2h4" />
                <rect width="8" height="8" x="13" y="13" rx="2" />
              </svg>
            </span>
            <h3 className="mt-5 font-heading text-lg font-bold text-ink">{"Business automation"}</h3>
            <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{"We replace the manual steps between your tools with jobs that run on schedule and tell you when they fail."}</p>
          </article>
          <article className="group rounded-xl border border-border bg-card p-6 shadow-card transition duration-300 hover:-translate-y-1 hover:border-gold/40 hover:shadow-lift">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-gold/12 text-gold-ink">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shopping-bag h-5 w-5" aria-hidden="true">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                <path d="M3 6h18" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
            </span>
            <h3 className="mt-5 font-heading text-lg font-bold text-ink">{"E-commerce platforms"}</h3>
            <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{"Storefronts and checkout flows for catalogues from 20 SKUs to 20,000, with stock that matches the warehouse."}</p>
          </article>
          <article className="group rounded-xl border border-border bg-card p-6 shadow-card transition duration-300 hover:-translate-y-1 hover:border-gold/40 hover:shadow-lift">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-gold/12 text-gold-ink">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-plug h-5 w-5" aria-hidden="true">
                <path d="M12 22v-5" />
                <path d="M9 8V2" />
                <path d="M15 8V2" />
                <path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z" />
              </svg>
            </span>
            <h3 className="mt-5 font-heading text-lg font-bold text-ink">{"Integrations and APIs"}</h3>
            <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{"Your ERP, CRM, payments and courier accounts, talking to each other once instead of through exports."}</p>
          </article>
        </div>
      </div>
    </section>
  );
}

function Work() {
  const [filter, setFilter] = useState("All");
  return (
    <section id="work" className="scroll-mt-24 bg-surface-2/70 py-16 md:py-24">
      <div className="shell">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="eyebrow text-gold-ink">{"Selected work"}</span>
            <h2 className="mt-3 font-heading text-[clamp(1.85rem,3.5vw,2.75rem)] font-extrabold leading-[1.12] text-ink">{"Five projects, 2023–2025"}</h2>
            <p className="mt-4 text-[1.02rem] leading-relaxed text-muted-foreground">{"Operations, commerce and billing systems. Open any project for the problem, what we built, and what changed."}</p>
          </div>
          <ProjectFilters filter={filter} setFilter={setFilter} />
        </div>
        <ProjectGrid filter={filter} />
      </div>
    </section>
  );
}

function Process() {
  return (
    <section id="process" className="relative scroll-mt-24 overflow-hidden bg-navy py-16 text-white md:py-24">
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-60" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-40 top-1/3 h-[420px] w-[420px] rounded-full bg-gold/10 blur-[120px]" aria-hidden="true" />
      <div className="shell relative">
        <div className="max-w-2xl">
          <span className="eyebrow text-gold">{"How we work"}</span>
          <h2 className="mt-3 font-heading text-[clamp(1.85rem,3.5vw,2.75rem)] font-extrabold leading-[1.12] text-white">{"Short projects. Written decisions. No surprises."}</h2>
          <p className="mt-4 text-[1.02rem] leading-relaxed text-white/65">{"Four steps, the same on every engagement. You always know what happens next and what it costs."}</p>
        </div>
        <ol className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          <li className="relative border-t border-white/15 pt-6">
            <span className="absolute -top-px left-0 h-px w-10 bg-gold" aria-hidden="true" />
            <span className="font-mono text-xs tracking-[0.18em] text-gold">{"01"}</span>
            <h3 className="mt-3 font-heading text-lg font-bold text-white">{"First call"}</h3>
            <p className="mt-2 text-sm leading-relaxed text-white/65">{"Forty-five minutes. You describe the problem, we ask the questions a scoping document would ask anyway."}</p>
          </li>
          <li className="relative border-t border-white/15 pt-6">
            <span className="absolute -top-px left-0 h-px w-10 bg-gold" aria-hidden="true" />
            <span className="font-mono text-xs tracking-[0.18em] text-gold">{"02"}</span>
            <h3 className="mt-3 font-heading text-lg font-bold text-white">{"Written scope"}</h3>
            <p className="mt-2 text-sm leading-relaxed text-white/65">{"A fixed-scope proposal: what we will build, what it costs, when it lands, and the assumptions behind both."}</p>
          </li>
          <li className="relative border-t border-white/15 pt-6">
            <span className="absolute -top-px left-0 h-px w-10 bg-gold" aria-hidden="true" />
            <span className="font-mono text-xs tracking-[0.18em] text-gold">{"03"}</span>
            <h3 className="mt-3 font-heading text-lg font-bold text-white">{"Build in weeks"}</h3>
            <p className="mt-2 text-sm leading-relaxed text-white/65">{"A working build every Friday, in your hands. Decisions are written down the week they are made."}</p>
          </li>
          <li className="relative border-t border-white/15 pt-6">
            <span className="absolute -top-px left-0 h-px w-10 bg-gold" aria-hidden="true" />
            <span className="font-mono text-xs tracking-[0.18em] text-gold">{"04"}</span>
            <h3 className="mt-3 font-heading text-lg font-bold text-white">{"Handover"}</h3>
            <p className="mt-2 text-sm leading-relaxed text-white/65">{"Code, documentation and a support window. You own the repository and the infrastructure from day one."}</p>
          </li>
        </ol>
      </div>
    </section>
  );
}

function Stack() {
  return (
    <section id="stack" className="scroll-mt-24 border-b border-border py-16 md:py-24">
      <div className="shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-16">
        <div className="max-w-2xl">
          <span className="eyebrow text-gold-ink">{"Stack"}</span>
          <h2 className="mt-3 font-heading text-[clamp(1.85rem,3.5vw,2.75rem)] font-extrabold leading-[1.12] text-ink">{"Boring tools, chosen on purpose"}</h2>
          <p className="mt-4 text-[1.02rem] leading-relaxed text-muted-foreground">{"We pick technology you can hire for in five years, not whatever shipped this month."}</p>
        </div>
        <dl className="grid gap-6 sm:grid-cols-2">
          <div>
            <dt className="eyebrow text-muted-foreground">{"Front-end"}</dt>
            <dd className="mt-3 flex flex-wrap gap-1.5">
              <span className="rounded-md border border-border bg-card px-2.5 py-1.5 font-mono text-[0.66rem] text-ink/75">{"React"}</span>
              <span className="rounded-md border border-border bg-card px-2.5 py-1.5 font-mono text-[0.66rem] text-ink/75">{"Next.js"}</span>
              <span className="rounded-md border border-border bg-card px-2.5 py-1.5 font-mono text-[0.66rem] text-ink/75">{"TypeScript"}</span>
              <span className="rounded-md border border-border bg-card px-2.5 py-1.5 font-mono text-[0.66rem] text-ink/75">{"Tailwind CSS"}</span>
            </dd>
          </div>
          <div>
            <dt className="eyebrow text-muted-foreground">{"Back-end"}</dt>
            <dd className="mt-3 flex flex-wrap gap-1.5">
              <span className="rounded-md border border-border bg-card px-2.5 py-1.5 font-mono text-[0.66rem] text-ink/75">{"Node.js"}</span>
              <span className="rounded-md border border-border bg-card px-2.5 py-1.5 font-mono text-[0.66rem] text-ink/75">{"Python"}</span>
              <span className="rounded-md border border-border bg-card px-2.5 py-1.5 font-mono text-[0.66rem] text-ink/75">{"FastAPI"}</span>
              <span className="rounded-md border border-border bg-card px-2.5 py-1.5 font-mono text-[0.66rem] text-ink/75">{"PostgreSQL"}</span>
            </dd>
          </div>
          <div>
            <dt className="eyebrow text-muted-foreground">{"Platform"}</dt>
            <dd className="mt-3 flex flex-wrap gap-1.5">
              <span className="rounded-md border border-border bg-card px-2.5 py-1.5 font-mono text-[0.66rem] text-ink/75">{"AWS"}</span>
              <span className="rounded-md border border-border bg-card px-2.5 py-1.5 font-mono text-[0.66rem] text-ink/75">{"Cloudflare"}</span>
              <span className="rounded-md border border-border bg-card px-2.5 py-1.5 font-mono text-[0.66rem] text-ink/75">{"Stripe"}</span>
              <span className="rounded-md border border-border bg-card px-2.5 py-1.5 font-mono text-[0.66rem] text-ink/75">{"Shopify"}</span>
            </dd>
          </div>
          <div>
            <dt className="eyebrow text-muted-foreground">{"Practice"}</dt>
            <dd className="mt-3 flex flex-wrap gap-1.5">
              <span className="rounded-md border border-border bg-card px-2.5 py-1.5 font-mono text-[0.66rem] text-ink/75">{"GitHub Actions"}</span>
              <span className="rounded-md border border-border bg-card px-2.5 py-1.5 font-mono text-[0.66rem] text-ink/75">{"Sentry"}</span>
              <span className="rounded-md border border-border bg-card px-2.5 py-1.5 font-mono text-[0.66rem] text-ink/75">{"Terraform"}</span>
              <span className="rounded-md border border-border bg-card px-2.5 py-1.5 font-mono text-[0.66rem] text-ink/75">{"Figma"}</span>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

function Studio() {
  return (
    <section id="studio" className="scroll-mt-24 bg-surface-2/70 py-16 md:py-24">
      <div className="shell grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
        <div>
          <div className="max-w-2xl">
            <span className="eyebrow text-gold-ink">{"Studio"}</span>
            <h2 className="mt-3 font-heading text-[clamp(1.85rem,3.5vw,2.75rem)] font-extrabold leading-[1.12] text-ink">{"A small studio, deliberately"}</h2>
          </div>
          <div className="mt-5 space-y-4">
            <p className="text-[1.02rem] leading-relaxed text-muted-foreground">{"Auranex is [Founder 1] and [Founder 2]. We met building dispatch software for a freight company in 2021 and have worked together since. Two people means the person who scopes your project writes the code, and the person who writes the code answers your messages."}</p>
            <p className="text-[1.02rem] leading-relaxed text-muted-foreground">{"We take on three projects at a time. That is the most we can do properly, and it is the reason our estimates hold. We say no to work we cannot staff, and we tell you when a cheaper option would do the job."}</p>
          </div>
        </div>
        <ul className="space-y-4">
          <li className="flex items-start gap-4 rounded-xl border border-border bg-card p-5 shadow-card">
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-navy font-heading text-sm font-bold text-gold" aria-hidden="true">{"F1"}</span>
            <div>
              <p className="font-heading text-base font-bold text-ink">{"[Founder 1]"}</p>
              <p className="mt-0.5 text-xs font-semibold uppercase tracking-[0.1em] text-gold-ink">{"Backend and infrastructure"}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{"Eleven years of Python, Postgres and the unglamorous parts of uptime."}</p>
            </div>
          </li>
          <li className="flex items-start gap-4 rounded-xl border border-border bg-card p-5 shadow-card">
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-navy font-heading text-sm font-bold text-gold" aria-hidden="true">{"F2"}</span>
            <div>
              <p className="font-heading text-base font-bold text-ink">{"[Founder 2]"}</p>
              <p className="mt-0.5 text-xs font-semibold uppercase tracking-[0.1em] text-gold-ink">{"Product and front-end"}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{"Turns messy operational workflows into screens a new hire can learn in an afternoon."}</p>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}

function Testimonials() {
  const [index, setIndex] = useState(0);
  const total = site.testimonials.items.length;
  const change = (offset) => setIndex((current) => (current + offset + total) % total);
  return (
    <section id="clients" className="scroll-mt-24 border-b border-border py-16 md:py-24">
      <div className="shell">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="eyebrow text-gold-ink">{"Clients"}</span>
            <h2 className="mt-3 font-heading text-[clamp(1.85rem,3.5vw,2.75rem)] font-extrabold leading-[1.12] text-ink">{"What it is like to work with us"}</h2>
          </div>
          <TestimonialArrows change={change} />
        </div>
        <TestimonialQuote index={index} />
        <TestimonialDots index={index} setIndex={setIndex} />
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 bg-surface-2/70 py-16 md:py-24">
      <div className="shell">
        <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-card">
          <div className="grid lg:grid-cols-[0.95fr_1.05fr]">
            <div className="relative overflow-hidden bg-navy p-7 text-white sm:p-10">
              <div className="pointer-events-none absolute inset-0 grid-lines opacity-50" aria-hidden="true" />
              <div className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-gold/15 blur-[100px]" aria-hidden="true" />
              <div className="relative">
                <span className="eyebrow text-gold">{"Contact"}</span>
                <h2 className="mt-3 font-heading text-[clamp(2rem,3.4vw,2.6rem)] font-extrabold leading-[1.1] text-white">{"Let's talk"}</h2>
                <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/70">{"Tell us what is slow, manual or broken. You will get a reply from one of us within a working day, and an honest answer if we are not the right studio for it."}</p>
                <ul className="mt-9 space-y-5">
                  <li className="flex items-start gap-3">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-mail mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true">
                      <rect width="20" height="16" x="2" y="4" rx="2" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                    <div>
                      <p className="eyebrow text-white/45">{"Email"}</p>
                      <a href="mailto:hello@auranex.com" className="mt-1 block text-sm font-medium text-white hover:text-gold">{"hello@auranex.com"}</a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-message-circle mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true">
                      <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
                    </svg>
                    <div>
                      <p className="eyebrow text-white/45">{"WhatsApp"}</p>
                      <a href="https://wa.me/923000000000" target="_blank" rel="noopener noreferrer" className="mt-1 block text-sm font-medium text-white hover:text-gold">{"+92 300 000 0000"}</a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true">
                      <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    <div>
                      <p className="eyebrow text-white/45">{"Where"}</p>
                      <p className="mt-1 text-sm text-white/80">{"Karachi, Pakistan · remote worldwide"}</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
            <div className="p-7 sm:p-10">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-navy focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white">{"Skip to content"}</a>
      <Header />
      <main id="main" className="flex-1">
        <Hero />
        <Services />
        <Work />
        <Process />
        <Stack />
        <Studio />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
