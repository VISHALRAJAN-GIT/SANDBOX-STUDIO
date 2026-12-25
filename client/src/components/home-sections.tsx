import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronDown, Globe, ShoppingBag,
  TrendingUp, Workflow, Wrench, Calculator, SearchCheck, Bot,
} from "lucide-react";
import { Reveal, Eyebrow, PillButton, CircleArrow } from "./site";
import { SERVICES, PROCESS, PROJECTS, FAQS, INDUSTRIES, WHY, CARE_PLANS, type Project } from "@/data/site";

/* ---------------- Hero ---------------- */
const HERO_LINES = ["WE BUILD DIGITAL", "EXPERIENCES THAT", "MOVE BUSINESSES", "FORWARD."];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yTitle = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 90]);
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  const onMouse = (e: React.MouseEvent) => {
    if (reduce) return;
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    setMouse({ x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5 });
  };

  return (
    <section ref={ref} onMouseMove={onMouse} className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden px-5 pb-24 pt-36 md:px-10">
      <motion.div style={{ y: yTitle, opacity }} className="mx-auto w-full max-w-[1440px]">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.7 }}
          className="mb-8 inline-flex items-center gap-3 rounded-full glass px-5 py-2.5 text-[10px] font-medium uppercase tracking-[0.32em] text-white/75 md:text-[11px]"
          style={{ transform: reduce ? undefined : `translate(${mouse.x * -8}px, ${mouse.y * -6}px)` }}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
          Independent Digital Studio · Chennai, India
        </motion.p>

        <h1 className="h-display font-display font-medium uppercase" aria-label="We build digital experiences that move businesses forward.">
          {HERO_LINES.map((line, i) => (
            <span key={line} className="block overflow-hidden pb-[0.06em]">
              <motion.span
                className={`block text-[12vw] leading-[1.02] sm:text-[9.5vw] lg:text-[6.9rem] xl:text-[7.9rem] ${i === 3 ? "iridescent-text" : "text-white"}`}
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ delay: 0.45 + i * 0.13, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                style={{ transform: reduce ? undefined : `translateX(${mouse.x * (i + 1) * 4}px)` }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <div className="mt-10 flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.05, duration: 0.8 }}
            className="max-w-xl text-base leading-relaxed text-white/70 md:text-lg"
          >
            From custom websites and powerful web applications to intelligent business automation, we create digital solutions that help businesses grow, connect and operate better.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="flex flex-wrap items-center gap-4"
          >
            <PillButton href="/contact">Start a Project</PillButton>
            <PillButton href="/#work" variant="glass">Explore Our Work</PillButton>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-white/50"
        aria-hidden="true"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <span className="h-10 w-px bg-white/60 animate-scrollpulse" />
      </motion.div>
    </section>
  );
}

/* ---------------- Marquee strip ---------------- */
export function Marquee() {
  const words = ["Custom Websites", "eCommerce", "Business Automation", "SEO", "Web Applications", "Maintenance", "Chennai · India"];
  const row = [...words, ...words];
  return (
    <div className="relative overflow-hidden border-y border-white/12 py-5" aria-hidden="true">
      <div className="flex w-max animate-marquee gap-0">
        {[0, 1].map((half) => (
          <div key={half} className="flex shrink-0 items-center">
            {row.map((w, i) => (
              <span key={`${half}-${i}`} className="flex items-center gap-8 pr-8 font-display text-sm uppercase tracking-[0.3em] text-white/50">
                {w} <span className="text-white/30">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------- About ---------------- */
export function About() {
  return (
    <section id="about" className="container-x py-24 md:py-36">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
        <Reveal>
          <Eyebrow>About Sandbox</Eyebrow>
          <h2 className="mt-6 font-display text-4xl font-medium uppercase leading-[1.02] md:text-6xl">
            More than just a website development studio.
          </h2>
        </Reveal>
        <div className="space-y-6 text-base leading-relaxed text-white/70 md:text-lg">
          <Reveal delay={0.1}>
            <p>Sandbox Web Studio is a Chennai-based digital agency helping businesses transform ideas into powerful digital experiences.</p>
          </Reveal>
          <Reveal delay={0.18}>
            <p>We bring together thoughtful design, modern development and intelligent automation to create digital solutions that solve real business problems.</p>
          </Reveal>
          <Reveal delay={0.26}>
            <p>From establishing an online presence to building complex digital platforms, our focus is on creating experiences that are functional, scalable and built for growth.</p>
          </Reveal>
          <Reveal delay={0.34}>
            <div className="grid gap-4 pt-4 sm:grid-cols-3">
              {[
                ["Who we are", "A Chennai studio combining strategy, design, development and automation."],
                ["What we do", "Websites, eCommerce, automation, SEO and long-term care — under one roof."],
                ["How we work", "Documented scope, honest timelines and builds measured against real outcomes."],
              ].map(([t, d]) => (
                <div key={t} className="glass-soft rounded-3xl p-5">
                  <h3 className="font-display text-base font-medium text-white">{t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">{d}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Services ---------------- */
const SERVICE_ICONS: Record<string, typeof Globe> = {
  "custom-website-development": Globe,
  "business-automation": Workflow,
  "ecommerce-development": ShoppingBag,
  "seo-services": TrendingUp,
  "website-maintenance": Wrench,
};

export function Services() {
  const [open, setOpen] = useState<string | null>(SERVICES[0].slug);
  return (
    <section id="services" className="container-x py-24 md:py-36">
      <Reveal>
        <Eyebrow>Our Services</Eyebrow>
        <h2 className="mt-6 max-w-4xl font-display text-4xl font-medium uppercase leading-[1.02] md:text-6xl">
          Complete digital solutions. One creative studio.
        </h2>
        <p className="mt-5 max-w-xl text-white/65 md:text-lg">Everything your business needs to build, operate and grow in the digital world.</p>
      </Reveal>

      <div className="mt-14 space-y-3">
        {SERVICES.map((s, i) => {
          const Icon = SERVICE_ICONS[s.slug];
          const isOpen = open === s.slug;
          return (
            <Reveal key={s.slug} delay={i * 0.05}>
              <article className={`group overflow-hidden rounded-[1.75rem] border transition-all duration-500 ${isOpen ? "glass border-white/30" : "border-white/12 bg-black/30 backdrop-blur-sm hover:border-white/30"}`}>
                <button
                  className="flex w-full items-center gap-4 px-6 py-6 text-left md:gap-8 md:px-10"
                  onClick={() => setOpen(isOpen ? null : s.slug)}
                  aria-expanded={isOpen}
                >
                  <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-full border font-display text-sm transition-all duration-500 ${isOpen ? "border-white bg-white text-black" : "border-white/25 text-white/70"}`}>
                    {s.num}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-xl font-medium uppercase tracking-tight md:text-3xl">{s.title}</span>
                    <span className="mt-1 block text-sm text-white/55">{s.short} — {s.tagline}</span>
                  </span>
                  <Icon className="hidden h-6 w-6 shrink-0 text-white/40 md:block" />
                  <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/25 transition-transform duration-500 ${isOpen ? "rotate-180 bg-white text-black" : ""}`}>
                    <ChevronDown className="h-5 w-5" />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="grid gap-8 px-6 pb-8 md:grid-cols-[1.1fr_1fr] md:px-10">
                        <div>
                          <p className="leading-relaxed text-white/70">{s.description}</p>
                          <div className="mt-6 flex flex-wrap gap-4">
                            <PillButton href={`/services/${s.slug}`}>Explore Service</PillButton>
                            <PillButton href="/contact" variant="outline">Start a Project</PillButton>
                          </div>
                        </div>
                        <ul className="grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
                          {s.includes.map((inc) => (
                            <li key={inc} className="flex items-start gap-2.5 text-sm text-white/75">
                              <Check className="mt-0.5 h-4 w-4 shrink-0 text-white/60" /> {inc}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

/* ---------------- Process ---------------- */
export function Process() {
  const [active, setActive] = useState(0);
  const step = PROCESS[active];
  const phases = ["Start", "Plan", "Design", "Build", "Launch", "Grow"];
  const go = useCallback((d: number) => setActive((a) => Math.min(PROCESS.length - 1, Math.max(0, a + d))), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = document.getElementById("process");
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (r.top > window.innerHeight * 0.6 || r.bottom < 0) return;
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  return (
    <section id="process" className="container-x py-24 md:py-36">
      <Reveal>
        <Eyebrow>Development Process</Eyebrow>
        <h2 className="mt-6 max-w-4xl font-display text-4xl font-medium uppercase leading-[1.02] md:text-6xl">
          From the first idea to continuous growth.
        </h2>
        <p className="mt-5 max-w-2xl text-white/65 md:text-lg">
          Thirteen steps across six phases take you from the first hello to a product that keeps improving. Tap a node — or use the arrows — and see who does what, at every stop.
        </p>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="glass mt-14 rounded-[2rem] p-6 md:p-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {phases.map((p) => (
                <button
                  key={p}
                  onClick={() => setActive(PROCESS.findIndex((s) => s.phase === p))}
                  className={`rounded-full border px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] transition-all ${step.phase === p ? "border-white bg-white text-black" : "border-white/20 text-white/60 hover:border-white/50 hover:text-white"}`}
                >
                  {p}
                </button>
              ))}
            </div>
            <span className="font-display text-sm text-white/50">
              {String(active + 1).padStart(2, "0")} / {PROCESS.length} — {step.phase}
            </span>
          </div>

          <div className="relative mt-10">
            <div className="absolute left-0 right-0 top-1/2 h-px -translate-y-1/2 bg-white/15" />
            <div className="absolute left-0 top-1/2 h-px -translate-y-1/2 bg-white transition-all duration-700" style={{ width: `${(active / (PROCESS.length - 1)) * 100}%` }} />
            <div className="no-scrollbar relative flex gap-2 overflow-x-auto pb-2 md:justify-between md:overflow-visible">
              {PROCESS.map((s, i) => (
                <button
                  key={s.n}
                  onClick={() => setActive(i)}
                  aria-label={`Step ${s.n}: ${s.title}`}
                  aria-current={i === active}
                  className={`grid h-11 w-11 shrink-0 place-items-center rounded-full border font-display text-xs transition-all duration-300 ${
                    i === active
                      ? "scale-110 border-white bg-white text-black shadow-[0_0_30px_rgba(255,255,255,0.35)]"
                      : i < active
                        ? "border-white/60 bg-white/15 text-white"
                        : "border-white/20 bg-black/50 text-white/50 hover:border-white/50 hover:text-white"
                  }`}
                >
                  {String(s.n).padStart(2, "0")}
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={step.n}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 grid gap-10 lg:grid-cols-[1.2fr_1fr_1fr]"
            >
              <div>
                <p className="text-[11px] uppercase tracking-[0.3em] text-white/45">Step {String(step.n).padStart(2, "0")} · {step.phase}</p>
                <h3 className="mt-3 font-display text-3xl font-medium uppercase md:text-4xl">{step.title}</h3>
                <p className="mt-4 leading-relaxed text-white/70">{step.detail}</p>
                <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm text-white/80">
                  <Check className="h-4 w-4" /> {step.outcome}
                </p>
              </div>
              <div className="rounded-3xl border border-white/12 bg-black/40 p-6">
                <h4 className="text-[11px] font-medium uppercase tracking-[0.28em] text-white/45">Client</h4>
                <ul className="mt-4 space-y-2.5">
                  {step.client.map((c) => (
                    <li key={c} className="flex items-start gap-2.5 text-sm text-white/75"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-white/50" />{c}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-3xl border border-white/25 bg-white/[0.06] p-6">
                <h4 className="text-[11px] font-medium uppercase tracking-[0.28em] text-white/60">Sandbox Studio</h4>
                <ul className="mt-4 space-y-2.5">
                  {step.studio.map((c) => (
                    <li key={c} className="flex items-start gap-2.5 text-sm text-white/85"><Check className="mt-0.5 h-4 w-4 shrink-0 text-white/70" />{c}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-10 flex items-center justify-between">
            <button onClick={() => go(-1)} disabled={active === 0} className="grid h-12 w-12 place-items-center rounded-full border border-white/25 transition-all hover:border-white hover:bg-white hover:text-black disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-white" aria-label="Previous step">
              <ArrowLeft className="h-5 w-5" />
            </button>
            <div className="hidden gap-1.5 md:flex">
              {PROCESS.map((s, i) => (
                <span key={s.n} className={`h-1 rounded-full transition-all duration-500 ${i === active ? "w-8 bg-white" : i < active ? "w-3 bg-white/50" : "w-3 bg-white/20"}`} />
              ))}
            </div>
            <button onClick={() => go(1)} disabled={active === PROCESS.length - 1} className="grid h-12 w-12 place-items-center rounded-full border border-white/25 transition-all hover:border-white hover:bg-white hover:text-black disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-white" aria-label="Next step">
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ---------------- Portfolio slider ---------------- */
export function WorkSlider() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const reduce = useReducedMotion();
  const total = PROJECTS.length;

  const scrollToIdx = useCallback((i: number, smooth = true) => {
    const track = trackRef.current;
    if (!track) return;
    const clamped = Math.max(0, Math.min(total - 1, i));
    const card = track.children[clamped] as HTMLElement | undefined;
    if (card) track.scrollTo({ left: card.offsetLeft - (track.clientWidth - card.clientWidth) / 2, behavior: smooth && !reduce ? "smooth" : "auto" });
  }, [total, reduce]);

  const onScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    setProgress(max > 0 ? track.scrollLeft / max : 0);
    let best = 0, bestD = Infinity;
    Array.from(track.children).forEach((el, i) => {
      const c = el as HTMLElement;
      const d = Math.abs(c.offsetLeft + c.clientWidth / 2 - (track.scrollLeft + track.clientWidth / 2));
      if (d < bestD) { bestD = d; best = i; }
    });
    setIndex(best);
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX) && window.innerWidth >= 1024) {
        e.preventDefault();
        track.scrollBy({ left: e.deltaY, behavior: "smooth" });
      }
    };
    track.addEventListener("wheel", onWheel, { passive: false });
    return () => track.removeEventListener("wheel", onWheel);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = document.getElementById("work");
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (r.top > window.innerHeight * 0.7 || r.bottom < 0) return;
      if (e.key === "ArrowRight") { e.preventDefault(); scrollToIdx(index + 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); scrollToIdx(index - 1); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, scrollToIdx]);

  return (
    <section id="work" className="py-24 md:py-36" aria-label="Our work">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <Reveal>
            <Eyebrow>Selected Work</Eyebrow>
            <h2 className="mt-6 font-display text-4xl font-medium uppercase leading-[1.02] md:text-6xl">Our work. Built with purpose.</h2>
            <p className="mt-5 max-w-xl text-white/65 md:text-lg">Every project is an opportunity to turn an idea into a meaningful digital experience.</p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="flex items-center gap-3">
              <button onClick={() => scrollToIdx(index - 1)} className="grid h-14 w-14 place-items-center rounded-full border border-white/30 bg-white/5 backdrop-blur-md transition-all hover:border-white hover:bg-white hover:text-black" aria-label="Previous project">
                <ArrowLeft className="h-5 w-5" />
              </button>
              <button onClick={() => scrollToIdx(index + 1)} className="grid h-14 w-14 place-items-center rounded-full border border-white/30 bg-white/5 backdrop-blur-md transition-all hover:border-white hover:bg-white hover:text-black" aria-label="Next project">
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          </Reveal>
        </div>
      </div>

      <Reveal delay={0.12}>
        <div
          ref={trackRef}
          onScroll={onScroll}
          tabIndex={0}
          aria-label="Portfolio projects — scroll horizontally, use arrow keys, or swipe"
          className="no-scrollbar mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 md:gap-8 md:px-10 lg:px-[6vw]"
          style={{ scrollbarWidth: "none" }}
        >
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.slug} project={p} i={i} active={i === index} />
          ))}
        </div>
      </Reveal>

      <div className="container-x mt-6 flex items-center gap-6">
        <span className="font-display text-sm text-white/60">{String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}</span>
        <div className="h-px flex-1 bg-white/15">
          <div className="h-full bg-white transition-[width] duration-300" style={{ width: `${8 + progress * 92}%` }} />
        </div>
        <span className="hidden text-xs uppercase tracking-[0.22em] text-white/40 sm:block">Drag · Scroll · Swipe</span>
      </div>
      <p className="container-x mt-3 text-xs text-white/40">Every interface in this showroom was designed and built by us — pixel by pixel, in our own studio. Click a project to open its case study.</p>
    </section>
  );
}

function ProjectCard({ project, i, active }: { project: Project; i: number; active: boolean }) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className={`group relative w-[84vw] shrink-0 snap-center overflow-hidden rounded-[2rem] border transition-all duration-700 sm:w-[70vw] lg:w-[62vw] xl:w-[56vw] ${active ? "border-white/35 shadow-[0_40px_120px_rgba(0,0,0,0.6)]" : "border-white/12 opacity-75"}`}
      aria-label={`${project.name} — ${project.tag}. View case study`}
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-[#101010]">
        <motion.img
          src={project.image}
          alt={`${project.name} website screenshot`}
          loading={i < 3 ? "eager" : "lazy"}
          decoding="async"
          className="h-full w-full object-cover object-top transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          whileInView={{ clipPath: "inset(0 0 0% 0)" }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/10" />
        <span className="absolute left-5 top-5 rounded-full glass px-4 py-2 font-display text-xs tracking-widest text-white/85">
          {String(i + 1).padStart(2, "0")} — {String(PROJECTS.length).padStart(2, "0")}
        </span>
        <span className="absolute right-5 top-5 grid h-12 w-12 place-items-center rounded-full bg-white text-black opacity-0 shadow-lg transition-all duration-500 group-hover:opacity-100">
          <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:rotate-45" />
        </span>
      </div>
      <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-3 p-6 md:p-8">
        <div className="transition-transform duration-500 group-hover:-translate-y-1">
          <h3 className="font-display text-2xl font-medium md:text-4xl">{project.name}</h3>
          <p className="mt-1 text-sm text-white/65">{project.category}</p>
        </div>
        <span className="rounded-full border border-white/30 bg-black/40 px-4 py-2 text-xs uppercase tracking-[0.18em] text-white/80 backdrop-blur-md">
          {project.type}
        </span>
      </div>
    </Link>
  );
}

/* ---------------- Industries + Why ---------------- */
export function IndustriesWhy() {
  return (
    <section className="container-x py-24 md:py-36">
      <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
        <div>
          <Reveal>
            <Eyebrow>Industries We Serve</Eyebrow>
            <h2 className="mt-6 font-display text-3xl font-medium uppercase leading-[1.05] md:text-5xl">Digital solutions for every kind of business.</h2>
            <p className="mt-5 leading-relaxed text-white/65">
              Whether you run a clinic, a school, a store or a services firm, the pattern is the same: a fast, credible website, workflows that don't eat your week, and visibility where your customers search. We adapt that foundation to how your industry actually sells.
            </p>
          </Reveal>
          <div className="mt-8 flex flex-wrap gap-2.5">
            {INDUSTRIES.map((ind, i) => (
              <Reveal key={ind} delay={i * 0.04}>
                <span className="inline-block cursor-default rounded-full border border-white/20 bg-white/[0.04] px-5 py-2.5 text-sm text-white/80 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-white/60 hover:bg-white hover:text-black">
                  {ind}
                </span>
              </Reveal>
            ))}
          </div>
        </div>
        <div>
          <Reveal>
            <Eyebrow>Why Sandbox</Eyebrow>
            <h2 className="mt-6 font-display text-3xl font-medium uppercase leading-[1.05] md:text-5xl">Thoughtful design. Smart development. Real results.</h2>
          </Reveal>
          <div className="mt-8 divide-y divide-white/10 border-y border-white/10">
            {WHY.map((w, i) => (
              <Reveal key={w.n} delay={i * 0.03}>
                <div className="group flex items-baseline gap-5 py-4 transition-colors hover:bg-white/[0.03]">
                  <span className="font-display text-sm text-white/40">{w.n}</span>
                  <div>
                    <h3 className="font-display text-lg font-medium transition-transform duration-300 group-hover:translate-x-1">{w.t}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-white/55">{w.d}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Engagement + Maintenance + Conversion ---------------- */
export function Engagement() {
  const models = [
    { t: "Fixed-Cost Projects", d: "A defined scope, agreed deliverables, fixed project cost and clear milestones. Best for well-defined website or application projects.", tag: "Defined scope" },
    { t: "Monthly Retainer", d: "An ongoing monthly engagement for continuous development, maintenance, improvements or evolving requirements.", tag: "Ongoing support" },
    { t: "Long-Term Digital Partner", d: "A closer working relationship for businesses that need continuous design, development and technical collaboration.", tag: "Continuous collaboration" },
  ];
  return (
    <section className="container-x py-24 md:py-32">
      <Reveal>
        <Eyebrow>Ways To Work With Us</Eyebrow>
        <h2 className="mt-6 max-w-3xl font-display text-4xl font-medium uppercase leading-[1.02] md:text-5xl">Engagement models, honestly framed.</h2>
        <p className="mt-4 max-w-xl text-white/65">The exact scope and price are determined after understanding your project — never before.</p>
      </Reveal>
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {models.map((m, i) => (
          <Reveal key={m.t} delay={i * 0.08}>
            <article className="glass-soft group h-full rounded-[1.75rem] p-8 transition-all duration-500 hover:-translate-y-1.5 hover:border-white/35">
              <span className="rounded-full border border-white/20 px-3.5 py-1.5 text-[10px] uppercase tracking-[0.22em] text-white/60">{m.tag}</span>
              <h3 className="mt-6 font-display text-2xl font-medium uppercase">{m.t}</h3>
              <p className="mt-3 leading-relaxed text-white/65">{m.d}</p>
            </article>
          </Reveal>
        ))}
      </div>

      <div className="mt-20">
        <Reveal>
          <Eyebrow>Website Maintenance Plans</Eyebrow>
          <h2 className="mt-6 font-display text-3xl font-medium uppercase md:text-5xl">Care that continues after launch.</h2>
        </Reveal>
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {CARE_PLANS.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 0.08}>
              <article className={`relative h-full rounded-[1.75rem] p-8 transition-all duration-500 hover:-translate-y-1.5 ${plan.featured ? "glass border-white/40" : "glass-soft"}`}>
                {plan.featured && (
                  <span className="absolute -top-3 right-6 rounded-full bg-white px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-black">Most chosen</span>
                )}
                <h3 className="font-display text-2xl font-medium uppercase tracking-wide">{plan.name}</h3>
                <p className="mt-2 text-sm text-white/55">{plan.for}</p>
                <ul className="mt-6 space-y-2.5">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-white/80"><Check className="mt-0.5 h-4 w-4 shrink-0 text-white/60" />{f}</li>
                  ))}
                </ul>
                <div className="mt-8">
                  <PillButton href="/contact" variant={plan.featured ? "solid" : "outline"}>Discuss a Plan</PillButton>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <p className="mt-4 text-sm text-white/45">Plan pricing is confirmed after a short conversation about your site — reach out and we'll recommend the right tier.</p>
      </div>
    </section>
  );
}

export function ConversionBand() {
  const cards = [
    { icon: Calculator, title: "Project Cost Estimator", d: "Answer a few questions and get an indicative project range instantly — transparent before you ever talk to us.", href: "/estimator", cta: "Estimate My Project" },
    { icon: SearchCheck, title: "Free Website SEO Audit", d: "Send us your URL and we'll review your technical SEO, local presence and Core Web Vitals — with a prioritised fix list.", href: "/audits", cta: "Request SEO Audit" },
    { icon: Bot, title: "Free Automation Audit", d: "Tell us which tools you run and where time disappears. We'll map the workflows worth automating first.", href: "/audits", cta: "Request Automation Audit" },
  ];
  return (
    <section className="container-x py-24 md:py-32">
      <Reveal>
        <Eyebrow>Start With Clarity</Eyebrow>
        <h2 className="mt-6 max-w-3xl font-display text-4xl font-medium uppercase leading-[1.02] md:text-5xl">Know your numbers before you commit.</h2>
      </Reveal>
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {cards.map((c, i) => (
          <Reveal key={c.title} delay={i * 0.08}>
            <article className="glass group flex h-full flex-col rounded-[1.75rem] p-8 transition-all duration-500 hover:-translate-y-1.5 hover:border-white/40">
              <span className="grid h-14 w-14 place-items-center rounded-2xl border border-white/20 bg-white/5">
                <c.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-6 font-display text-2xl font-medium">{c.title}</h3>
              <p className="mt-3 flex-1 leading-relaxed text-white/65">{c.d}</p>
              <div className="mt-7 flex items-center justify-between">
                <PillButton href={c.href} variant="outline">{c.cta}</PillButton>
                <CircleArrow href={c.href} label={c.title} className="!h-12 !w-12" />
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------------- FAQ ---------------- */
export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="container-x py-24 md:py-32">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <Reveal>
          <Eyebrow>FAQ</Eyebrow>
          <h2 className="mt-6 font-display text-4xl font-medium uppercase leading-[1.02] md:text-5xl">Good questions. Clear answers.</h2>
          <p className="mt-5 text-white/65">Something more specific on your mind? Call us, WhatsApp us, or send the contact form — we reply within one working day.</p>
          <div className="mt-8"><PillButton href="/contact">Ask Us Anything</PillButton></div>
        </Reveal>
        <div className="space-y-3">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} delay={i * 0.03}>
                <div className={`overflow-hidden rounded-3xl border transition-all duration-500 ${isOpen ? "glass border-white/30" : "border-white/12 bg-black/30 backdrop-blur-sm hover:border-white/30"}`}>
                  <button className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left" onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen}>
                    <span className="font-display text-base font-medium md:text-lg">{f.q}</span>
                    <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/25 transition-transform duration-500 ${isOpen ? "rotate-180 bg-white text-black" : ""}`}>
                      <ChevronDown className="h-4 w-4" />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}>
                        <p className="px-6 pb-6 leading-relaxed text-white/70">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Final CTA ---------------- */
export function FinalCta() {
  return (
    <section className="container-x py-24 md:py-36">
      <Reveal>
        <div className="glass relative overflow-hidden rounded-[2.5rem] px-6 py-20 text-center md:px-16 md:py-28">
          <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
          <Eyebrow>Have an idea?</Eyebrow>
          <h2 className="mx-auto mt-8 max-w-4xl font-display text-5xl font-medium uppercase leading-[0.98] md:text-7xl">
            Your next big idea <span className="iridescent-text">starts here.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl leading-relaxed text-white/70 md:text-lg">
            Let's build something meaningful. Whether you need a new digital presence, a powerful application or smarter business operations, Sandbox is ready to help.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <PillButton href="/contact">Start a Project</PillButton>
            <PillButton href="/estimator" variant="glass">Estimate Your Project</PillButton>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
