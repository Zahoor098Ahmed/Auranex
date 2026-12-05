import React, { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Menu, Quote, X } from "lucide-react";
import { site } from "./site.js";

const primary = "inline-flex items-center gap-1.5 rounded-lg bg-navy px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-2";

export function MenuButton({ open, setOpen }) {
  const Icon = open ? X : Menu;
  return (
    <button type="button" aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? "Close menu" : "Open menu"}
      className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border text-ink transition-colors hover:bg-surface-2 lg:hidden"
      onClick={() => setOpen(!open)}>
      <Icon className="h-5 w-5" aria-hidden="true" />
    </button>
  );
}

export function MobileNav({ open, close }) {
  return (
    <nav id="mobile-nav" hidden={!open} aria-label="Mobile" className="border-t border-border bg-surface lg:hidden"
      onKeyDown={(event) => { if (event.key === "Escape") close(); }}>
      <div className="shell flex flex-col py-3">
        {site.nav.map(({ href, label }) => (
          <a key={href} href={href} onClick={close} className="rounded-md px-1 py-3 text-base font-medium text-ink/80 hover:text-ink">{label}</a>
        ))}
        <a href="#contact" onClick={close} className="mt-2 inline-flex items-center justify-center rounded-lg bg-navy px-4 py-3 text-sm font-semibold text-white">Start a project</a>
      </div>
    </nav>
  );
}

export function ProjectFilters({ filter, setFilter }) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by type">
      {site.work.filters.map((category) => (
        <button key={category} type="button" aria-pressed={filter === category} onClick={() => setFilter(category)}
          className={"rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors " +
            (filter === category ? "border-navy bg-navy text-white" : "border-border bg-card text-ink/70 hover:border-navy/30 hover:text-ink")}>
          {category}
        </button>
      ))}
    </div>
  );
}

function ProjectCard({ project }) {
  const dialog = useRef(null);
  const titleId = project.slug + "-title";
  const summaryId = project.slug + "-summary";
  return (
    <>
      <button type="button" aria-haspopup="dialog" onClick={() => dialog.current.showModal()}
        className="group flex w-full flex-col overflow-hidden rounded-xl border border-border bg-card text-left shadow-card transition duration-300 hover:-translate-y-1 hover:border-gold/40 hover:shadow-lift">
        <span className="relative block aspect-[16/10] overflow-hidden bg-navy project-image">
          <img src={project.image} alt={project.name + " interface"} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
          <span className="absolute left-3 top-3 rounded-full bg-navy/85 px-2.5 py-1 font-mono text-[0.55rem] uppercase tracking-[0.16em] text-white/85">{project.type}</span>
        </span>
        <span className="flex flex-1 flex-col p-5">
          <span className="flex items-baseline justify-between gap-3">
            <span className="font-heading text-lg font-bold text-ink">{project.name}</span>
            <span className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-muted-foreground">{project.year}</span>
          </span>
          <span className="mt-2 block text-sm leading-relaxed text-muted-foreground">{project.summary}</span>
          <span className="mt-4 flex flex-wrap gap-1.5">
            {project.stack.map((item) => <span key={item} className="rounded-md bg-surface-2 px-2 py-1 font-mono text-[0.58rem] uppercase tracking-[0.12em] text-ink/65">{item}</span>)}
          </span>
          <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-ink">Read case study <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" /></span>
        </span>
      </button>
      <dialog ref={dialog} className="case-dialog rounded-lg border border-border bg-card p-6 shadow-lift" aria-labelledby={titleId} aria-describedby={summaryId}
        onClick={(event) => { if (event.target === event.currentTarget) dialog.current.close(); }}>
        <div className="relative">
          <button type="button" className="case-close rounded-md bg-card p-2 text-ink" aria-label="Close case study" onClick={() => dialog.current.close()}><X className="h-4 w-4" /></button>
          <div className="overflow-hidden rounded-lg bg-navy">
            <img src={project.image} alt={project.name + " interface"} loading="lazy" className="h-52 w-full object-cover sm:h-64" />
          </div>
          <span className="eyebrow mt-4 block text-gold-ink">{project.type} · {project.year}</span>
          <h2 id={titleId} className="mt-2 font-heading text-2xl font-extrabold text-ink">{project.name}</h2>
          <p id={summaryId} className="mt-2 text-sm leading-relaxed text-muted-foreground">{project.summary}</p>
          <dl className="mt-4 grid gap-3 rounded-lg bg-surface-2 p-4 text-sm sm:grid-cols-2">
            {[["Client", project.client], ["Duration", project.duration]].map(([label, value]) => (
              <div key={label}><dt className="eyebrow text-muted-foreground">{label}</dt><dd className="mt-1 text-ink">{value}</dd></div>
            ))}
          </dl>
          <div className="mt-5 space-y-4">
            {["Problem", "Approach", "Result"].map((label) => (
              <div key={label}><h3 className="eyebrow text-gold-ink">{label}</h3><p className="mt-1.5 text-sm leading-relaxed text-ink/80">{project[label.toLowerCase()]}</p></div>
            ))}
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {project.metrics.map(({ label, value }) => (
              <div key={label} className="rounded-lg border border-border p-3"><p className="font-heading text-xl font-bold text-ink">{value}</p><p className="mt-1 text-xs leading-snug text-muted-foreground">{label}</p></div>
            ))}
          </div>
          <a href="#contact" onClick={() => dialog.current.close()} className={"mt-6 " + primary}>Start a similar project <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" /></a>
        </div>
      </dialog>
    </>
  );
}

export function ProjectGrid({ filter }) {
  const projects = site.work.items.filter(({ category }) => filter === "All" || category === filter);
  return <div className="mt-10 grid gap-6 sm:grid-cols-2">{projects.map((project) => <ProjectCard key={project.slug} project={project} />)}</div>;
}

export function TestimonialArrows({ change }) {
  const style = "inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card text-ink transition-colors hover:border-navy/30 hover:bg-surface-2";
  return <div className="flex gap-2">
    <button type="button" aria-label="Previous testimonial" className={style} onClick={() => change(-1)}><ArrowLeft className="h-4 w-4" aria-hidden="true" /></button>
    <button type="button" aria-label="Next testimonial" className={style} onClick={() => change(1)}><ArrowRight className="h-4 w-4" aria-hidden="true" /></button>
  </div>;
}

export function TestimonialQuote({ index }) {
  const { name, quote, role } = site.testimonials.items[index];
  return <figure className="mt-8 rounded-xl border border-border bg-card p-7 shadow-card md:p-10">
    <Quote className="h-7 w-7 text-gold" aria-hidden="true" />
    <blockquote aria-live="polite" className="mt-4 font-heading text-[1.25rem] font-semibold leading-snug text-ink md:text-[1.5rem]">{quote}</blockquote>
    <figcaption className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-border pt-5">
      <span className="text-sm font-semibold text-ink">{name}</span><span className="text-sm text-muted-foreground">{role}</span>
    </figcaption>
  </figure>;
}

export function TestimonialDots({ index, setIndex }) {
  const { items } = site.testimonials;
  return <div className="mt-5 flex gap-2">
    {items.map(({ role }, position) => (
      <button key={role} type="button" aria-label={`Testimonial ${position + 1} of ${items.length}`} aria-current={index === position}
        className={"h-1.5 w-8 rounded-full " + (index === position ? "bg-gold" : "bg-border transition-colors hover:bg-navy/30")} onClick={() => setIndex(position)} />
    ))}
  </div>;
}

const fields = [
  { id: "name", label: "Name", type: "text", autoComplete: "name", placeholder: "Ayesha Khan", maxLength: 120 },
  { id: "email", label: "Email", type: "email", autoComplete: "email", placeholder: "you@company.com", maxLength: 254 },
  { id: "project", label: "Project", options: site.contact.projectTypes },
  { id: "budget", label: "Budget", options: site.contact.budgets },
  { id: "message", label: "What is slow or broken?", placeholder: "We quote by hand from a price sheet and it takes a day to answer a customer.", maxLength: 5000 },
];

function ContactField({ field, error }) {
  const { id, label, options, ...input } = field;
  const props = {
    id, name: id, required: true,
    "aria-invalid": Boolean(error),
    "aria-describedby": error ? id + "-error" : undefined,
    className: "w-full rounded-lg border bg-card px-3.5 py-2.5 text-sm text-ink transition-colors placeholder:text-ink/35 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/25 " +
      (error ? "border-destructive " : "border-input ") + (options ? "cursor-pointer" : id === "message" ? "resize-y" : ""),
  };
  return <div>
    <label htmlFor={id} className="eyebrow mb-1.5 block text-muted-foreground">{label}</label>
    {options ? <select {...props} defaultValue="">
      <option value="" disabled>Select one</option>
      {options.map((option) => <option key={option}>{option}</option>)}
    </select> : id === "message" ? <textarea {...props} {...input} rows={4} /> : <input {...props} {...input} />}
    {error && <p id={id + "-error"} role="alert" className="mt-1.5 text-xs text-destructive">{error}</p>}
  </div>;
}

export function ContactForm() {
  const [pending, setPending] = useState(false);
  const [sentName, setSentName] = useState("");
  const [errors, setErrors] = useState({});
  const [failure, setFailure] = useState("");

  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries([...new FormData(form)].map(([key, value]) => [key, value.trim()]));
    const invalid = {};
    if (values.name.length < 2) invalid.name = "Please tell us your name";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email)) invalid.email = "Enter a valid email address";
    if (!values.project) invalid.project = "Choose a project type";
    if (!values.budget) invalid.budget = "Choose a budget range";
    if (values.message.length < 20) invalid.message = "A little more detail helps. Enter 20 characters or more.";
    setErrors(invalid);
    setFailure("");
    const firstError = Object.keys(invalid)[0];
    if (firstError) {
      form.elements.namedItem(firstError).focus();
      return;
    }
    setPending(true);
    try {
      const response = await fetch((import.meta.env.VITE_API_URL || "").replace(/\/$/, "") + "/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!response.ok) throw new Error("Contact request failed");
      setSentName(values.name);
    } catch {
      setFailure("That did not send. Please try again, or email hello@auranex.com directly.");
    } finally {
      setPending(false);
    }
  }

  if (sentName) return <div role="status" className="flex h-full flex-col justify-center">
    <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-gold/15 text-gold-ink"><Check className="h-5 w-5" aria-hidden="true" /></span>
    <h3 className="mt-5 font-heading text-xl font-bold text-ink">Message received, {sentName.split(" ")[0]}.</h3>
    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">One of us will reply within a working day. If it is urgent, message the WhatsApp number and we will pick it up sooner.</p>
    <button type="button" className="mt-6 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-gold-ink hover:underline" onClick={() => setSentName("")}>Send another message <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></button>
  </div>;

  return <form noValidate className="space-y-5" onSubmit={submit}>
    {[fields.slice(0, 2), fields.slice(2, 4)].map((row) => (
      <div key={row[0].id} className="grid gap-5 sm:grid-cols-2">
        {row.map((field) => <ContactField key={field.id} field={field} error={errors[field.id]} />)}
      </div>
    ))}
    <ContactField field={fields[4]} error={errors.message} />
    {failure && <p role="alert" className="text-sm text-destructive">{failure}</p>}
    <button type="submit" disabled={pending} className="inline-flex items-center gap-2 rounded-lg bg-navy px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-2 disabled:cursor-not-allowed disabled:opacity-60">
      {pending ? "Sending…" : "Send enquiry"} <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </button>
  </form>;
}
