import { useEffect } from "react";
import { Link, useParams } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, ArrowLeft, Check, Phone, Mail, MapPin } from "lucide-react";
import { PageShell, Reveal, Eyebrow, PillButton, CircleArrow } from "@/components/site";
import { Hero, Marquee, About, Services, Process, WorkSlider, IndustriesWhy, Engagement, ConversionBand, Faq, FinalCta } from "@/components/home-sections";
import { SERVICES, PROJECTS, ARTICLES, CONTACT } from "@/data/site";
import { ContactForm } from "./forms";

/* ---------------- Home ---------------- */
export function HomePage() {
  return (
    <PageShell>
      <Hero />
      <Marquee />
      <About />
      <Services />
      <Process />
      <WorkSlider />
      <IndustriesWhy />
      <Engagement />
      <ConversionBand />
      <Faq />
      <FinalCta />
    </PageShell>
  );
}

/* ---------------- Page header (subpages) ---------------- */
function SubHeader({ eyebrow, title, lead }: { eyebrow: string; title: string; lead?: string }) {
  return (
    <section className="container-x pb-4 pt-40 md:pt-48">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-6 max-w-5xl font-display text-5xl font-medium uppercase leading-[1.0] md:text-7xl">{title}</h1>
        {lead && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70">{lead}</p>}
      </motion.div>
    </section>
  );
}

/* ---------------- Service detail ---------------- */
export function ServicePage() {
  const { slug } = useParams<{ slug: string }>();
  const service = SERVICES.find((s) => s.slug === slug);
  useEffect(() => {
    if (service) document.title = `${service.title} — Sandbox Web Studio, Chennai`;
  }, [service]);

  if (!service) {
    return (
      <PageShell>
        <section className="container-x pb-32 pt-48 text-center">
          <h1 className="font-display text-5xl font-medium uppercase">Service not found</h1>
          <p className="mt-4 text-white/65">This service page doesn't exist. Explore what we do instead.</p>
          <div className="mt-8 flex justify-center"><PillButton href="/#services">View Services</PillButton></div>
        </section>
      </PageShell>
    );
  }

  const idx = SERVICES.indexOf(service);
  const prev = SERVICES[(idx - 1 + SERVICES.length) % SERVICES.length];
  const next = SERVICES[(idx + 1) % SERVICES.length];

  return (
    <PageShell>
      <SubHeader eyebrow={`Service ${service.num} · Sandbox Web Studio`} title={service.title} lead={service.description} />
      <section className="container-x py-16">
        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="glass h-full rounded-[2rem] p-8 md:p-10">
              <h2 className="font-display text-2xl font-medium uppercase">What's included</h2>
              <ul className="mt-6 space-y-3">
                {service.includes.map((inc) => (
                  <li key={inc} className="flex items-start gap-3 text-white/80"><Check className="mt-0.5 h-5 w-5 shrink-0 text-white/60" />{inc}</li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="glass h-full rounded-[2rem] p-8 md:p-10">
              <h2 className="font-display text-2xl font-medium uppercase">What you walk away with</h2>
              <ul className="mt-6 space-y-3">
                {service.deliverables.map((d) => (
                  <li key={d} className="flex items-start gap-3 text-white/80"><Check className="mt-0.5 h-5 w-5 shrink-0 text-white/60" />{d}</li>
                ))}
              </ul>
              <div className="mt-10 flex flex-wrap gap-4">
                <PillButton href="/contact">Start a Project</PillButton>
                {service.slug === "seo-services" && <PillButton href="/audits" variant="outline">Free SEO Audit</PillButton>}
                {service.slug === "business-automation" && <PillButton href="/audits" variant="outline">Free Automation Audit</PillButton>}
                {service.slug === "custom-website-development" && <PillButton href="/estimator" variant="outline">Estimate Cost</PillButton>}
                {service.slug === "ecommerce-development" && <PillButton href="/estimator" variant="outline">Estimate Cost</PillButton>}
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.08}>
          <div className="mt-6 grid gap-6 rounded-[2rem] border border-white/12 bg-black/30 p-8 backdrop-blur-sm md:grid-cols-3 md:p-10">
            {[
              ["How it starts", "A discovery conversation about your business, goals and audience — then a documented scope and proposal."],
              ["How we work", "Strategy, design, development and testing in the open, against milestones you approve."],
              ["After launch", "SEO setup, analytics, handover — and maintenance plans that keep improving your product."],
            ].map(([t, d]) => (
              <div key={t}>
                <h3 className="font-display text-lg font-medium uppercase">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">{d}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-8">
          <Link href={`/services/${prev.slug}`} className="group inline-flex items-center gap-3 text-sm text-white/60 transition-colors hover:text-white">
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" /> {prev.title}
          </Link>
          <Link href={`/services/${next.slug}`} className="group inline-flex items-center gap-3 text-sm text-white/60 transition-colors hover:text-white">
            {next.title} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
      <FinalCta />
    </PageShell>
  );
}

/* ---------------- Work case study ---------------- */
export function WorkPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = PROJECTS.find((p) => p.slug === slug);
  useEffect(() => {
    if (project) document.title = `${project.name} — ${project.tag} | Sandbox Web Studio`;
  }, [project]);

  if (!project) {
    return (
      <PageShell>
        <section className="container-x pb-32 pt-48 text-center">
          <h1 className="font-display text-5xl font-medium uppercase">Project not found</h1>
          <p className="mt-4 text-white/65">This case study doesn't exist. Browse the full showroom instead.</p>
          <div className="mt-8 flex justify-center"><PillButton href="/#work">View Our Work</PillButton></div>
        </section>
      </PageShell>
    );
  }

  const idx = PROJECTS.indexOf(project);
  const related = [PROJECTS[(idx + 1) % PROJECTS.length], PROJECTS[(idx + 2) % PROJECTS.length], PROJECTS[(idx + 3) % PROJECTS.length]];
  const blocks: [string, string][] = [
    ["The requirement", project.requirements],
    ["The challenge", project.challenges],
    ["Our approach", project.approach],
    ["Design & development", `${project.description} Every interface in our showroom was designed and built by us — pixel by pixel, in our own studio. The build is responsive, performance-tuned and structured so the content can grow without redesign.`],
  ];

  return (
    <PageShell>
      <section className="container-x pt-40 md:pt-48">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
          <Link href="/#work" className="group inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white">
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" /> All work
          </Link>
          <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow>{project.category}</Eyebrow>
              <h1 className="mt-5 font-display text-5xl font-medium uppercase leading-none md:text-8xl">{project.name}</h1>
            </div>
            <div className="flex gap-2.5">
              <span className="rounded-full border border-white/25 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.18em] text-white/75 backdrop-blur-md">{project.type}</span>
              <span className="rounded-full border border-white/25 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.18em] text-white/75 backdrop-blur-md">{String(idx + 1).padStart(2, "0")} / {String(PROJECTS.length).padStart(2, "0")}</span>
            </div>
          </div>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70">{project.description}</p>
        </motion.div>

        <Reveal delay={0.1}>
          <div className="mt-12 overflow-hidden rounded-[2rem] border border-white/20 shadow-[0_40px_120px_rgba(0,0,0,0.55)]">
            <motion.img
              src={project.image}
              alt={`${project.name} — ${project.tag} website screenshot designed and built by Sandbox Web Studio`}
              className="aspect-[16/10] w-full object-cover object-top"
              initial={{ scale: 1.06 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        </Reveal>

        <div className="mt-16 grid gap-12 lg:grid-cols-[1.5fr_1fr]">
          <div className="space-y-12">
            {blocks.map(([t, d], i) => (
              <Reveal key={t} delay={i * 0.05}>
                <div className="border-t border-white/12 pt-8">
                  <h2 className="font-display text-2xl font-medium uppercase md:text-3xl">{t}</h2>
                  <p className="mt-4 leading-relaxed text-white/70 md:text-lg">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="space-y-5">
            <Reveal>
              <div className="glass rounded-[1.75rem] p-7">
                <h3 className="text-[11px] font-medium uppercase tracking-[0.28em] text-white/45">Project facts</h3>
                <dl className="mt-5 space-y-4 text-sm">
                  <div className="flex justify-between gap-4 border-b border-white/10 pb-3"><dt className="text-white/50">Business</dt><dd className="text-right text-white/90">{project.name}</dd></div>
                  <div className="flex justify-between gap-4 border-b border-white/10 pb-3"><dt className="text-white/50">Industry</dt><dd className="text-right text-white/90">{project.category}</dd></div>
                  <div className="flex justify-between gap-4 border-b border-white/10 pb-3"><dt className="text-white/50">Project type</dt><dd className="text-right text-white/90">{project.type}</dd></div>
                  <div><dt className="text-white/50">Technology & approach</dt>
                    <dd className="mt-3 flex flex-wrap gap-2">
                      {project.stack.map((s) => (
                        <span key={s} className="rounded-full border border-white/20 bg-white/5 px-3.5 py-1.5 text-xs text-white/80">{s}</span>
                      ))}
                    </dd>
                  </div>
                </dl>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="rounded-[1.75rem] border border-white/20 bg-white/[0.06] p-7 backdrop-blur-md">
                <h3 className="font-display text-xl font-medium">Want something like this?</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">Tell us about your project — we'll reply within one working day with clear next steps.</p>
                <div className="mt-6"><PillButton href="/contact">Start a Similar Project</PillButton></div>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="mt-24">
          <Reveal>
            <div className="flex items-end justify-between gap-6">
              <h2 className="font-display text-3xl font-medium uppercase md:text-5xl">Related projects</h2>
              <CircleArrow href="/#work" label="Back to all work" />
            </div>
          </Reveal>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {related.map((r, i) => (
              <Reveal key={r.slug} delay={i * 0.07}>
                <Link href={`/work/${r.slug}`} className="group block overflow-hidden rounded-[1.75rem] border border-white/15 transition-all duration-500 hover:-translate-y-1.5 hover:border-white/40">
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#101010]">
                    <img src={r.image} alt={`${r.name} website screenshot`} loading="lazy" className="h-full w-full object-cover object-top transition-transform duration-1000 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                    <div className="absolute bottom-0 p-5">
                      <h3 className="font-display text-xl font-medium">{r.name}</h3>
                      <p className="text-sm text-white/60">{r.tag}</p>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <FinalCta />
    </PageShell>
  );
}

/* ---------------- Contact ---------------- */
export function ContactPage() {
  useEffect(() => { document.title = "Start a Project — Sandbox Web Studio, Chennai"; }, []);
  return (
    <PageShell>
      <SubHeader eyebrow="Start a Project" title="Have an idea? Let's build it." lead="Tell us where your business is today and where you want it to be. Let's figure out how we can get you there." />
      <section className="container-x grid gap-10 pb-24 pt-10 lg:grid-cols-[1fr_1.5fr]">
        <Reveal>
          <div className="space-y-5">
            <div className="glass rounded-[1.75rem] p-7">
              <h2 className="font-display text-xl font-medium uppercase">Talk to us directly</h2>
              <div className="mt-5 space-y-4 text-sm">
                <a href={`tel:${CONTACT.tel1}`} className="flex items-center gap-3 text-white/80 transition-colors hover:text-white"><Phone className="h-5 w-5 shrink-0 text-white/50" /> {CONTACT.phone1}</a>
                <a href={`tel:${CONTACT.tel2}`} className="flex items-center gap-3 text-white/80 transition-colors hover:text-white"><Phone className="h-5 w-5 shrink-0 text-white/50" /> {CONTACT.phone2}</a>
                <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-3 break-all text-white/80 transition-colors hover:text-white"><Mail className="h-5 w-5 shrink-0 text-white/50" /> {CONTACT.email}</a>
                <p className="flex items-center gap-3 text-white/80"><MapPin className="h-5 w-5 shrink-0 text-white/50" /> {CONTACT.location}</p>
              </div>
            </div>
            <div className="glass-soft rounded-[1.75rem] p-7">
              <h3 className="font-display text-lg font-medium">Prefer a quick number first?</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/65">Use the free project cost estimator for an instant indicative range, or request a free SEO / automation audit.</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <PillButton href="/estimator" variant="outline">Cost Estimator</PillButton>
                <PillButton href="/audits" variant="outline">Free Audits</PillButton>
              </div>
            </div>
            <div className="rounded-[1.75rem] border border-white/12 bg-black/30 p-7 backdrop-blur-sm">
              <h3 className="font-display text-lg font-medium">What happens next</h3>
              <ol className="mt-3 space-y-2 text-sm text-white/65">
                <li>1. We acknowledge your inquiry and schedule an intro call.</li>
                <li>2. We document your requirements and send a clear proposal.</li>
                <li>3. Design, build, testing and launch — with you at every milestone.</li>
              </ol>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <ContactForm />
        </Reveal>
      </section>
    </PageShell>
  );
}

/* ---------------- Legal ---------------- */
export function LegalPage({ kind }: { kind: "privacy" | "terms" }) {
  const isPrivacy = kind === "privacy";
  useEffect(() => { document.title = `${isPrivacy ? "Privacy Policy" : "Terms & Conditions"} — Sandbox Web Studio`; }, [isPrivacy]);
  const sections: [string, string][] = isPrivacy
    ? [
        ["Information we collect", "When you submit a form on this website — a project inquiry, cost estimator request, audit request or newsletter signup — we collect the details you provide, such as your name, email address, phone number and project information."],
        ["How we use it", "We use your information only to respond to your inquiry, prepare estimates or audits you requested, and — with your consent — send occasional studio notes. We never sell your personal information."],
        ["Communication", "We may contact you by phone, WhatsApp or email about your inquiry. You can ask us to stop at any time."],
        ["Data retention", "Inquiry and request details are retained only as long as needed to serve your request and maintain our business records."],
        ["Your rights", "You may request access to, correction of, or deletion of your personal information by emailing sandbox.studio.in@gmail.com."],
        ["Contact", `Sandbox Web Studio, Chennai, Tamil Nadu, India · ${CONTACT.email} · ${CONTACT.phone1}`],
      ]
    : [
        ["Use of this website", "The content on this website is provided for general information about Sandbox Web Studio's services. Estimates shown by the project cost estimator are indicative only and are not quotations or offers."],
        ["Project engagements", "Every project is governed by a written proposal agreed before work begins, covering scope, timeline, deliverables and cost."],
        ["Intellectual property", "Unless otherwise agreed in writing, website content, design and branding shown here remain the property of Sandbox Web Studio. Client project materials belong to the respective clients."],
        ["Third-party links", "This website may reference third-party tools and platforms. We are not responsible for the content or practices of external sites."],
        ["No guarantees", "We work to professional standards, but no website outcome — including search rankings or traffic — can be guaranteed."],
        ["Contact", `Sandbox Web Studio, Chennai, Tamil Nadu, India · ${CONTACT.email} · ${CONTACT.phone1}`],
      ];
  return (
    <PageShell>
      <SubHeader eyebrow="Legal" title={isPrivacy ? "Privacy Policy" : "Terms & Conditions"} lead={isPrivacy ? "How we handle the information you share with us." : "The terms that govern use of this website."} />
      <section className="container-x max-w-4xl pb-28 pt-8">
        {sections.map(([t, d], i) => (
          <Reveal key={t} delay={i * 0.04}>
            <div className="border-t border-white/12 py-8">
              <h2 className="font-display text-2xl font-medium">{t}</h2>
              <p className="mt-3 leading-relaxed text-white/70">{d}</p>
            </div>
          </Reveal>
        ))}
        <div className="mt-4"><PillButton href="/contact">Contact Us</PillButton></div>
      </section>
    </PageShell>
  );
}
