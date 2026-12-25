import { useMemo, useState, type FormEvent, type ReactNode } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Loader2, Calculator, SearchCheck, Bot, ArrowRight } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { Reveal, Eyebrow, PillButton } from "@/components/site";
import { PageShell } from "@/components/site";
import { CONTACT } from "@/data/site";

/* ---------------- Shared bits ---------------- */
function Field({ label, children, hint }: { label: string; children: ReactNode; hint?: string }) {
  return (
    <label className="block">
      <span className="mb-2 block text-[11px] font-medium uppercase tracking-[0.22em] text-white/55">{label}</span>
      {children}
      {hint && <span className="mt-1.5 block text-xs text-white/40">{hint}</span>}
    </label>
  );
}

function Honeypot({ value, set }: { value: string; set: (v: string) => void }) {
  return (
    <input
      type="text"
      name="website"
      value={value}
      onChange={(e) => set(e.target.value)}
      tabIndex={-1}
      autoComplete="off"
      aria-hidden="true"
      className="absolute -left-[9999px] h-0 w-0 opacity-0"
    />
  );
}

function FormShell({ title, lead, children, footer }: { title: string; lead: string; children: ReactNode; footer?: ReactNode }) {
  return (
    <div className="glass rounded-[2rem] p-7 md:p-10">
      <h2 className="font-display text-2xl font-medium uppercase md:text-3xl">{title}</h2>
      <p className="mt-2 text-sm leading-relaxed text-white/60">{lead}</p>
      <div className="mt-8">{children}</div>
      {footer}
    </div>
  );
}

function SuccessBox({ title, message }: { title: string; message: string }) {
  return (
    <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }} className="rounded-3xl border border-emerald-300/30 bg-emerald-300/10 p-8 text-center">
      <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-emerald-300 text-black"><Check className="h-7 w-7" /></span>
      <h3 className="mt-5 font-display text-2xl font-medium">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-white/70">{message}</p>
    </motion.div>
  );
}

function ErrorBox({ message }: { message: string }) {
  return (
    <div className="rounded-2xl border border-red-400/40 bg-red-500/10 px-5 py-4 text-sm text-red-200" role="alert">
      {message} You can also reach us directly at <a href={`tel:${CONTACT.tel1}`} className="underline">{CONTACT.phone1}</a> or <a href={`mailto:${CONTACT.email}`} className="underline">{CONTACT.email}</a>.
    </div>
  );
}

const submitCls = "group inline-flex items-center justify-center gap-3 rounded-full bg-white px-8 py-4 text-sm font-medium text-black transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/90 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 w-full sm:w-auto";

/* ---------------- Contact form ---------------- */
const PROJECT_TYPES = ["Custom Website", "Web Application", "eCommerce Store", "Business Automation", "SEO", "Website Maintenance", "Other"];
const BUDGETS = ["Under ₹50,000", "₹50,000 – ₹1,50,000", "₹1,50,000 – ₹5,00,000", "₹5,00,000+", "Not sure yet"];
const TIMELINES = ["ASAP", "Within 1 month", "1–3 months", "3+ months", "Flexible"];

export function ContactForm() {
  const [hp, setHp] = useState("");
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", email: "", phone: "", business: "", projectType: "Custom Website", budget: "", timeline: "", description: "" });
  const mutation = trpc.leads.submitInquiry.useMutation();
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    if (form.name.trim().length < 2) return setError("Please tell us your name.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return setError("Please enter a valid email address.");
    if (form.phone.replace(/\D/g, "").length < 7) return setError("Please enter a valid phone / WhatsApp number.");
    if (form.description.trim().length < 10) return setError("Please describe your project in a sentence or two.");
    try {
      await mutation.mutateAsync({ ...form, website: hp });
      setDone(true);
    } catch {
      setError("We couldn't send that just now. Please try again, or reach us on WhatsApp / email.");
    }
  };

  if (done) {
    return (
      <FormShell title="Start a project" lead="Tell us about your project.">
        <SuccessBox title="Thank you — your inquiry is in." message="We've received your project details and will reply within one working day with clear next steps. Want a faster answer? WhatsApp us anytime." />
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <PillButton href={CONTACT.whatsapp1}>WhatsApp Us</PillButton>
          <PillButton href="/estimator" variant="outline">Estimate Your Project</PillButton>
        </div>
      </FormShell>
    );
  }

  return (
    <FormShell title="Start a project" lead="Tell us where your business is today and where you want it to be. We reply within one working day." footer={<p className="mt-4 text-xs text-white/40">Prefer email? <a href={`mailto:${CONTACT.email}`} className="underline hover:text-white">{CONTACT.email}</a></p>}>
      <form onSubmit={submit} noValidate className="relative grid gap-5 sm:grid-cols-2">
        <Honeypot value={hp} set={setHp} />
        <Field label="Full name *"><input className="field" value={form.name} onChange={set("name")} placeholder="Your name" autoComplete="name" required /></Field>
        <Field label="Phone / WhatsApp *"><input className="field" value={form.phone} onChange={set("phone")} placeholder="+91 ..." type="tel" autoComplete="tel" required /></Field>
        <Field label="Email *"><input className="field" value={form.email} onChange={set("email")} placeholder="you@company.com" type="email" autoComplete="email" required /></Field>
        <Field label="Business name"><input className="field" value={form.business} onChange={set("business")} placeholder="Company / brand" autoComplete="organization" /></Field>
        <Field label="Project type *">
          <select className="field" value={form.projectType} onChange={set("projectType")}>
            {PROJECT_TYPES.map((t) => <option key={t}>{t}</option>)}
          </select>
        </Field>
        <Field label="Expected timeline">
          <select className="field" value={form.timeline} onChange={set("timeline")}>
            <option value="">Select timeline</option>
            {TIMELINES.map((t) => <option key={t}>{t}</option>)}
          </select>
        </Field>
        <Field label="Project budget">
          <select className="field" value={form.budget} onChange={set("budget")}>
            <option value="">Select a range</option>
            {BUDGETS.map((b) => <option key={b}>{b}</option>)}
          </select>
        </Field>
        <div className="sm:col-span-2">
          <Field label="Project description *">
            <textarea className="field min-h-32 resize-y" value={form.description} onChange={set("description")} placeholder="What are you building? What does success look like?" required />
          </Field>
        </div>
        {error && <div className="sm:col-span-2"><ErrorBox message={error} /></div>}
        <div className="sm:col-span-2">
          <button type="submit" disabled={mutation.isPending} className={submitCls}>
            {mutation.isPending ? <><Loader2 className="h-4 w-4 animate-spin" /> Sending…</> : <>Send Project Inquiry <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></>}
          </button>
        </div>
      </form>
    </FormShell>
  );
}

/* ---------------- Estimator ---------------- */
const EST_TYPES: Record<string, { base: number; perPage: number; label: string }> = {
  "Business / corporate website": { base: 45000, perPage: 3500, label: "Business / corporate website" },
  "eCommerce store": { base: 90000, perPage: 4500, label: "eCommerce store" },
  "Custom web application": { base: 180000, perPage: 12000, label: "Custom web application" },
  "Business automation": { base: 60000, perPage: 8000, label: "Business automation" },
  "Landing page / campaign site": { base: 25000, perPage: 5000, label: "Landing page / campaign site" },
};
const EST_PAGES: Record<string, number> = {
  "1–5 pages": 5, "6–15 pages": 15, "16–40 pages": 40, "41–100 pages": 100, "100+ pages / many products": 160,
};
const EST_FEATURES: Record<string, number> = {
  "Contact / enquiry forms": 6000, "Blog / CMS": 12000, "Payments (Razorpay / Stripe / UPI)": 25000,
  "User accounts & login": 30000, "Search & filtering": 18000, "Booking / appointments": 25000,
  "CRM integration": 30000, "AI chatbot": 35000, "Multi-language": 30000, "Advanced animations / 3D": 40000,
};
const EST_INTEGRATIONS: Record<string, number> = {
  "CRM (Zoho / HubSpot / custom)": 30000, "WhatsApp API": 20000, "Payment gateway": 20000,
  "Google Analytics & Search Console": 8000, "Email marketing": 15000, "Third-party APIs": 25000,
};
const EST_DESIGN: Record<string, number> = {
  "Clean standard design": 0, "Premium custom design": 40000, "Bespoke / award-level design": 100000,
};
const EST_TIMELINE: Record<string, number> = {
  "Flexible (2–3+ months)": 1, "Standard (1–2 months)": 1.05, "Fast (3–5 weeks)": 1.15, "Urgent (under 3 weeks)": 1.3,
};

const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");

export function EstimatorPage() {
  const [hp, setHp] = useState("");
  const [projectType, setProjectType] = useState(Object.keys(EST_TYPES)[0]);
  const [pages, setPages] = useState(Object.keys(EST_PAGES)[1]);
  const [features, setFeatures] = useState<string[]>(["Contact / enquiry forms"]);
  const [integrations, setIntegrations] = useState<string[]>([]);
  const [designLevel, setDesignLevel] = useState(Object.keys(EST_DESIGN)[1]);
  const [timeline, setTimeline] = useState(Object.keys(EST_TIMELINE)[1]);
  const [budget, setBudget] = useState("");
  const [lead, setLead] = useState({ name: "", email: "", phone: "" });
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const mutation = trpc.leads.submitEstimator.useMutation();

  const toggle = (list: string[], setList: (v: string[]) => void, item: string) =>
    setList(list.includes(item) ? list.filter((x) => x !== item) : [...list, item]);

  const { low, high } = useMemo(() => {
    const t = EST_TYPES[projectType];
    let cost = t.base + EST_PAGES[pages] * t.perPage;
    features.forEach((f) => (cost += EST_FEATURES[f] ?? 0));
    integrations.forEach((f) => (cost += EST_INTEGRATIONS[f] ?? 0));
    cost += EST_DESIGN[designLevel] ?? 0;
    cost *= EST_TIMELINE[timeline] ?? 1;
    return { low: Math.max(5000, Math.floor((cost * 0.85) / 5000) * 5000), high: Math.ceil((cost * 1.25) / 5000) * 5000 };
  }, [projectType, pages, features, integrations, designLevel, timeline]);

  const submitLead = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    if (lead.name.trim().length < 2) return setError("Please tell us your name so we can send the estimate.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) return setError("Please enter a valid email address.");
    try {
      await mutation.mutateAsync({
        name: lead.name, email: lead.email, phone: lead.phone, projectType, pages,
        features, integrations, designLevel, timeline, budget,
        estimateLow: low, estimateHigh: high, website: hp,
      });
      setSent(true);
    } catch {
      setError("We couldn't save that just now. Please try again, or email us your details.");
    }
  };

  const chip = (on: boolean) =>
    `cursor-pointer rounded-full border px-4 py-2.5 text-sm transition-all duration-300 ${on ? "border-white bg-white text-black" : "border-white/20 text-white/70 hover:border-white/50 hover:text-white"}`;

  return (
    <PageShell>
      <section className="container-x pb-4 pt-40 md:pt-48">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
          <Eyebrow>Free Project Cost Estimator</Eyebrow>
          <h1 className="mt-6 max-w-4xl font-display text-5xl font-medium uppercase leading-[1.0] md:text-7xl">What will your project cost?</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70">Answer a few questions about your project and get an indicative range instantly. No email needed to see your estimate.</p>
        </motion.div>
      </section>

      <section className="container-x grid gap-8 pb-28 pt-10 lg:grid-cols-[1.5fr_1fr]">
        <Reveal>
          <div className="glass rounded-[2rem] p-7 md:p-10">
            <div className="space-y-9">
              <div>
                <h2 className="flex items-center gap-3 font-display text-lg font-medium uppercase"><span className="grid h-8 w-8 place-items-center rounded-full bg-white font-display text-xs text-black">1</span> Type of project</h2>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  {Object.keys(EST_TYPES).map((t) => (
                    <button key={t} type="button" onClick={() => setProjectType(t)} className={chip(projectType === t)}>{t}</button>
                  ))}
                </div>
              </div>
              <div>
                <h2 className="flex items-center gap-3 font-display text-lg font-medium uppercase"><span className="grid h-8 w-8 place-items-center rounded-full bg-white font-display text-xs text-black">2</span> Pages / major modules</h2>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  {Object.keys(EST_PAGES).map((p) => (
                    <button key={p} type="button" onClick={() => setPages(p)} className={chip(pages === p)}>{p}</button>
                  ))}
                </div>
              </div>
              <div>
                <h2 className="flex items-center gap-3 font-display text-lg font-medium uppercase"><span className="grid h-8 w-8 place-items-center rounded-full bg-white font-display text-xs text-black">3</span> Functionality</h2>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  {Object.keys(EST_FEATURES).map((f) => (
                    <button key={f} type="button" onClick={() => toggle(features, setFeatures, f)} className={chip(features.includes(f))}>{f}</button>
                  ))}
                </div>
              </div>
              <div>
                <h2 className="flex items-center gap-3 font-display text-lg font-medium uppercase"><span className="grid h-8 w-8 place-items-center rounded-full bg-white font-display text-xs text-black">4</span> Integrations</h2>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  {Object.keys(EST_INTEGRATIONS).map((f) => (
                    <button key={f} type="button" onClick={() => toggle(integrations, setIntegrations, f)} className={chip(integrations.includes(f))}>{f}</button>
                  ))}
                </div>
              </div>
              <div className="grid gap-8 sm:grid-cols-2">
                <div>
                  <h2 className="flex items-center gap-3 font-display text-lg font-medium uppercase"><span className="grid h-8 w-8 place-items-center rounded-full bg-white font-display text-xs text-black">5</span> Design level</h2>
                  <div className="mt-4 space-y-2.5">
                    {Object.keys(EST_DESIGN).map((d) => (
                      <button key={d} type="button" onClick={() => setDesignLevel(d)} className={`block w-full rounded-2xl border px-4 py-3 text-left text-sm transition-all ${designLevel === d ? "border-white bg-white text-black" : "border-white/20 text-white/70 hover:border-white/50"}`}>{d}</button>
                    ))}
                  </div>
                </div>
                <div>
                  <h2 className="flex items-center gap-3 font-display text-lg font-medium uppercase"><span className="grid h-8 w-8 place-items-center rounded-full bg-white font-display text-xs text-black">6</span> Timeline</h2>
                  <div className="mt-4 space-y-2.5">
                    {Object.keys(EST_TIMELINE).map((t) => (
                      <button key={t} type="button" onClick={() => setTimeline(t)} className={`block w-full rounded-2xl border px-4 py-3 text-left text-sm transition-all ${timeline === t ? "border-white bg-white text-black" : "border-white/20 text-white/70 hover:border-white/50"}`}>{t}</button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="sticky top-28 space-y-5">
            <div className="glass rounded-[2rem] p-8">
              <p className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.28em] text-white/50"><Calculator className="h-4 w-4" /> Indicative estimate</p>
              <AnimatePresence mode="wait">
                <motion.p key={`${low}-${high}`} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.35 }} className="mt-4 font-display text-3xl font-medium leading-tight md:text-4xl">
                  {inr(low)} <span className="text-white/40">–</span> {inr(high)}
                </motion.p>
              </AnimatePresence>
              <p className="mt-3 text-xs leading-relaxed text-white/45">
                Indicative range for planning only — not a quotation. Your formal proposal follows a short discovery conversation, with scope, timeline and cost broken down transparently.
              </p>
              <ul className="mt-5 space-y-1.5 border-t border-white/10 pt-5 text-xs text-white/55">
                <li>{projectType} · {pages}</li>
                <li>{features.length} feature(s) · {integrations.length} integration(s)</li>
                <li>{designLevel} · {timeline}</li>
              </ul>
            </div>

            <div className="glass rounded-[2rem] p-8">
              {sent ? (
                <SuccessBox title="Estimate saved." message="Thank you — we've recorded your estimate and project details. We'll reach out with clear next steps. For a formal quote, book a short discovery call." />
              ) : (
                <form onSubmit={submitLead} noValidate className="relative space-y-4">
                  <Honeypot value={hp} set={setHp} />
                  <h3 className="font-display text-xl font-medium">Get this estimate as a proposal</h3>
                  <Field label="Full name *"><input className="field" value={lead.name} onChange={(e) => setLead({ ...lead, name: e.target.value })} placeholder="Your name" autoComplete="name" required /></Field>
                  <Field label="Email *"><input className="field" value={lead.email} onChange={(e) => setLead({ ...lead, email: e.target.value })} placeholder="you@company.com" type="email" autoComplete="email" required /></Field>
                  <Field label="Phone / WhatsApp"><input className="field" value={lead.phone} onChange={(e) => setLead({ ...lead, phone: e.target.value })} placeholder="+91 ..." type="tel" autoComplete="tel" /></Field>
                  <Field label="Approximate budget">
                    <select className="field" value={budget} onChange={(e) => setBudget(e.target.value)}>
                      <option value="">Select a range</option>
                      {BUDGETS.map((b) => <option key={b}>{b}</option>)}
                    </select>
                  </Field>
                  {error && <ErrorBox message={error} />}
                  <button type="submit" disabled={mutation.isPending} className={submitCls}>
                    {mutation.isPending ? <><Loader2 className="h-4 w-4 animate-spin" /> Sending…</> : <>Request Consultation <ArrowRight className="h-4 w-4" /></>}
                  </button>
                  <p className="text-center text-xs text-white/40">No spam, ever. One reply with next steps.</p>
                </form>
              )}
            </div>
          </div>
        </Reveal>
      </section>
    </PageShell>
  );
}

/* ---------------- Audits ---------------- */
export function AuditsPage() {
  const [tab, setTab] = useState<"seo" | "automation">("seo");
  const [hp, setHp] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState<"seo" | "automation" | null>(null);
  const seoMut = trpc.leads.submitSeoAudit.useMutation();
  const autoMut = trpc.leads.submitAutomationAudit.useMutation();
  const [seo, setSeo] = useState({ websiteUrl: "", email: "", phone: "", location: "", keywords: "" });
  const [auto, setAuto] = useState({ name: "", email: "", phone: "", tools: "", challenges: "" });
  const pending = seoMut.isPending || autoMut.isPending;

  const submitSeo = async (e: FormEvent) => {
    e.preventDefault(); setError(null);
    if (seo.websiteUrl.trim().length < 4) return setError("Please enter your website URL.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(seo.email)) return setError("Please enter a valid email address.");
    if (seo.phone.replace(/\D/g, "").length < 7) return setError("Please enter a valid phone number.");
    try { await seoMut.mutateAsync({ ...seo, website: hp }); setSent("seo"); }
    catch { setError("We couldn't send that just now. Please try again, or email us your URL directly."); }
  };

  const submitAuto = async (e: FormEvent) => {
    e.preventDefault(); setError(null);
    if (auto.name.trim().length < 2) return setError("Please tell us your name.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(auto.email)) return setError("Please enter a valid email address.");
    if (auto.phone.replace(/\D/g, "").length < 7) return setError("Please enter a valid phone number.");
    if (auto.challenges.trim().length < 10) return setError("Tell us a little about the repetitive work — a sentence or two is enough.");
    try { await autoMut.mutateAsync({ ...auto, website: hp }); setSent("automation"); }
    catch { setError("We couldn't send that just now. Please try again, or email us directly."); }
  };

  return (
    <PageShell>
      <section className="container-x pb-4 pt-40 md:pt-48">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
          <Eyebrow>Free Audits</Eyebrow>
          <h1 className="mt-6 max-w-4xl font-display text-5xl font-medium uppercase leading-[1.0] md:text-7xl">See clearly, before you spend.</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70">Request a free website SEO audit or a free business automation audit. A human engineer reviews your request and replies with honest next steps — no fake scores, no automated verdicts.</p>
        </motion.div>
      </section>

      <section className="container-x pb-28 pt-10">
        <div className="mx-auto max-w-3xl">
          <div className="mb-8 grid grid-cols-2 gap-2 rounded-full border border-white/15 bg-black/40 p-1.5 backdrop-blur-md" role="tablist" aria-label="Choose audit type">
            <button role="tab" aria-selected={tab === "seo"} onClick={() => { setTab("seo"); setError(null); }} className={`flex items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-medium transition-all ${tab === "seo" ? "bg-white text-black" : "text-white/65 hover:text-white"}`}>
              <SearchCheck className="h-4 w-4" /> <span className="hidden sm:inline">Free Website</span> SEO Audit
            </button>
            <button role="tab" aria-selected={tab === "automation"} onClick={() => { setTab("automation"); setError(null); }} className={`flex items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-medium transition-all ${tab === "automation" ? "bg-white text-black" : "text-white/65 hover:text-white"}`}>
              <Bot className="h-4 w-4" /> <span className="hidden sm:inline">Free Business</span> Automation Audit
            </button>
          </div>

          {sent ? (
            <FormShell title={sent === "seo" ? "SEO audit requested" : "Automation audit requested"} lead="Thanks — here's what happens next.">
              <SuccessBox
                title="Request received."
                message={sent === "seo"
                  ? "Our team will review your website and reply by email with what we find — technical health, local presence and a prioritised list of fixes. If you'd like to talk sooner, WhatsApp us."
                  : "Our team will map the workflows you described and reply with the automation opportunities that pay back first, with estimated time saved."}
              />
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <PillButton href={CONTACT.whatsapp1}>WhatsApp Us</PillButton>
                <Link href="/journal" className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm transition-all hover:border-white hover:bg-white/5">Read the Journal</Link>
              </div>
            </FormShell>
          ) : tab === "seo" ? (
            <FormShell title="Free Website SEO Audit" lead="Share your website and targets. We review technical SEO, Core Web Vitals and your local presence, then reply with findings." footer={<p className="mt-4 text-xs text-white/40">This is a human-reviewed audit request — we don't generate automated scores.</p>}>
              <form onSubmit={submitSeo} noValidate className="relative grid gap-5 sm:grid-cols-2">
                <Honeypot value={hp} set={setHp} />
                <div className="sm:col-span-2"><Field label="Website URL *"><input className="field" value={seo.websiteUrl} onChange={(e) => setSeo({ ...seo, websiteUrl: e.target.value })} placeholder="https://yourbusiness.com" type="url" required /></Field></div>
                <Field label="Email *"><input className="field" value={seo.email} onChange={(e) => setSeo({ ...seo, email: e.target.value })} placeholder="you@company.com" type="email" autoComplete="email" required /></Field>
                <Field label="Phone number *"><input className="field" value={seo.phone} onChange={(e) => setSeo({ ...seo, phone: e.target.value })} placeholder="+91 ..." type="tel" autoComplete="tel" required /></Field>
                <Field label="Target location" hint="City / neighbourhood you serve"><input className="field" value={seo.location} onChange={(e) => setSeo({ ...seo, location: e.target.value })} placeholder="e.g. Anna Nagar, Chennai" /></Field>
                <Field label="Target keywords" hint="Optional — services or searches that matter"><input className="field" value={seo.keywords} onChange={(e) => setSeo({ ...seo, keywords: e.target.value })} placeholder="e.g. dentist Adyar, dental clinic near me" /></Field>
                {error && <div className="sm:col-span-2"><ErrorBox message={error} /></div>}
                <div className="sm:col-span-2">
                  <button type="submit" disabled={pending} className={submitCls}>
                    {pending ? <><Loader2 className="h-4 w-4 animate-spin" /> Sending…</> : <>Request Free SEO Audit <ArrowRight className="h-4 w-4" /></>}
                  </button>
                </div>
              </form>
            </FormShell>
          ) : (
            <FormShell title="Free Business Automation Audit" lead="Tell us the tools you run and where repetitive work eats your week. We'll identify the workflows worth automating first." footer={<p className="mt-4 text-xs text-white/40">The reply is a consultation summary from our team — not an automated report.</p>}>
              <form onSubmit={submitAuto} noValidate className="relative grid gap-5 sm:grid-cols-2">
                <Honeypot value={hp} set={setHp} />
                <Field label="Full name *"><input className="field" value={auto.name} onChange={(e) => setAuto({ ...auto, name: e.target.value })} placeholder="Your name" autoComplete="name" required /></Field>
                <Field label="Phone number *"><input className="field" value={auto.phone} onChange={(e) => setAuto({ ...auto, phone: e.target.value })} placeholder="+91 ..." type="tel" autoComplete="tel" required /></Field>
                <div className="sm:col-span-2"><Field label="Work email *"><input className="field" value={auto.email} onChange={(e) => setAuto({ ...auto, email: e.target.value })} placeholder="you@company.com" type="email" autoComplete="email" required /></Field></div>
                <div className="sm:col-span-2"><Field label="Current tools" hint="CRM, billing, spreadsheets, WhatsApp, accounting — whatever you use today"><input className="field" value={auto.tools} onChange={(e) => setAuto({ ...auto, tools: e.target.value })} placeholder="e.g. Zoho CRM, Tally, Google Sheets, WhatsApp" /></Field></div>
                <div className="sm:col-span-2">
                  <Field label="Workflow challenges *">
                    <textarea className="field min-h-32 resize-y" value={auto.challenges} onChange={(e) => setAuto({ ...auto, challenges: e.target.value })} placeholder="Which tasks repeat every week? Where does data get copied, chased or re-typed?" required />
                  </Field>
                </div>
                {error && <div className="sm:col-span-2"><ErrorBox message={error} /></div>}
                <div className="sm:col-span-2">
                  <button type="submit" disabled={pending} className={submitCls}>
                    {pending ? <><Loader2 className="h-4 w-4 animate-spin" /> Sending…</> : <>Request Automation Audit <ArrowRight className="h-4 w-4" /></>}
                  </button>
                </div>
              </form>
            </FormShell>
          )}
        </div>
      </section>
    </PageShell>
  );
}
