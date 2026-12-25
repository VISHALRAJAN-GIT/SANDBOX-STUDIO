import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useParams } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Clock, Search, Share2, Check, Mail } from "lucide-react";
import { PageShell, Reveal, Eyebrow, PillButton } from "@/components/site";
import { ARTICLES } from "@/data/site";
import { trpc } from "@/lib/trpc";
import { Streamdown } from "streamdown";

const bodies = import.meta.glob<string>("/src/content/blog/*.md", { query: "?raw", import: "default", eager: true }) as Record<string, string>;

function bodyFor(slug: string): string {
  return bodies[`/src/content/blog/${slug}.md`] ?? "";
}

const CATEGORIES = ["All", ...Array.from(new Set(ARTICLES.map((a) => a.category)))];

function Meta({ category, date, readTime }: { category: string; date: string; readTime: string }) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-white/50">
      <span className="rounded-full border border-white/25 px-3 py-1 font-medium uppercase tracking-[0.16em] text-white/75">{category}</span>
      <span>{date}</span>
      <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" />{readTime}</span>
    </div>
  );
}

/* ---------------- Journal home ---------------- */
export function JournalPage() {
  const [cat, setCat] = useState("All");
  const [query, setQuery] = useState("");
  const [visible, setVisible] = useState(6);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [subError, setSubError] = useState<string | null>(null);
  const newsletter = trpc.leads.subscribeNewsletter.useMutation();

  useEffect(() => { document.title = "Journal — Notes from the Studio | Sandbox Web Studio"; }, []);

  const filtered = useMemo(() => {
    return ARTICLES.filter((a) => {
      const okCat = cat === "All" || a.category === cat;
      const q = query.trim().toLowerCase();
      const okQ = !q || a.title.toLowerCase().includes(q) || a.excerpt.toLowerCase().includes(q) || a.category.toLowerCase().includes(q);
      return okCat && okQ;
    });
  }, [cat, query]);

  const [featured, ...rest] = filtered;
  const shown = rest.slice(0, visible);

  const subscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubError(null);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setSubError("Please enter a valid email address.");
    try {
      await newsletter.mutateAsync({ email });
      setSubscribed(true);
    } catch {
      setSubError("We couldn't subscribe that email just now. Please try again.");
    }
  };

  return (
    <PageShell>
      <section className="container-x pb-4 pt-40 md:pt-48">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
          <Eyebrow>Journal · Sandbox Studio</Eyebrow>
          <h1 className="mt-6 font-display text-5xl font-medium uppercase leading-[1.0] md:text-7xl">Notes from the studio.</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70">Practical insights on web development, performance, business automation, eCommerce and digital growth.</p>
        </motion.div>

        <div className="mt-12 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter by category">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                role="tab"
                aria-selected={cat === c}
                onClick={() => { setCat(c); setVisible(6); }}
                className={`rounded-full border px-4.5 py-2.5 text-sm transition-all duration-300 ${cat === c ? "border-white bg-white text-black" : "border-white/20 text-white/65 hover:border-white/50 hover:text-white"}`}
                style={{ paddingInline: "1.1rem" }}
              >
                {c}
              </button>
            ))}
          </div>
          <label className="relative block w-full max-w-sm">
            <span className="sr-only">Search articles</span>
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
            <input
              className="field !rounded-full !py-3 !pl-11"
              value={query}
              onChange={(e) => { setQuery(e.target.value); setVisible(6); }}
              placeholder="Search articles…"
              type="search"
            />
          </label>
        </div>
      </section>

      <section className="container-x pb-24 pt-8">
        {filtered.length === 0 ? (
          <div className="glass rounded-[2rem] p-12 text-center">
            <h2 className="font-display text-2xl font-medium">No articles match that search.</h2>
            <p className="mt-2 text-white/60">Try a different keyword or category.</p>
            <div className="mt-6 flex justify-center">
              <PillButton onClick={() => { setQuery(""); setCat("All"); }} variant="outline">Clear filters</PillButton>
            </div>
          </div>
        ) : (
          <>
            {featured && (
              <Reveal>
                <Link href={`/journal/${featured.slug}`} className="group grid overflow-hidden rounded-[2rem] border border-white/15 bg-black/30 backdrop-blur-sm transition-all duration-500 hover:border-white/40 lg:grid-cols-2">
                  <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto lg:min-h-[420px]">
                    <img src={featured.image} alt={featured.imageAlt} className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-[1200ms] group-hover:scale-105" />
                    <span className="absolute left-5 top-5 rounded-full bg-white px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-black">Featured</span>
                  </div>
                  <div className="flex flex-col justify-center p-8 md:p-12">
                    <Meta category={featured.category} date={featured.displayDate} readTime={featured.readTime} />
                    <h2 className="mt-5 font-display text-3xl font-medium leading-tight md:text-4xl">{featured.title}</h2>
                    <p className="mt-4 leading-relaxed text-white/65">{featured.excerpt}</p>
                    <span className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-white">
                      Read the note <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            )}

            <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {shown.map((a, i) => (
                <Reveal key={a.slug} delay={i * 0.05}>
                  <Link href={`/journal/${a.slug}`} className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-white/12 bg-black/30 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1.5 hover:border-white/40">
                    <div className="relative aspect-[16/9] overflow-hidden">
                      <img src={a.image} alt={a.imageAlt} loading="lazy" className="h-full w-full object-cover object-top transition-transform duration-[1100ms] group-hover:scale-105" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent" />
                    </div>
                    <div className="flex flex-1 flex-col p-7">
                      <Meta category={a.category} date={a.displayDate} readTime={a.readTime} />
                      <h3 className="mt-4 font-display text-xl font-medium leading-snug">{a.title}</h3>
                      <p className="mt-3 flex-1 text-sm leading-relaxed text-white/60">{a.excerpt}</p>
                      <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium">
                        Read the note <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>

            {rest.length > visible && (
              <div className="mt-10 text-center">
                <PillButton onClick={() => setVisible((v) => v + 6)} variant="outline">Load more articles</PillButton>
              </div>
            )}
          </>
        )}

        <Reveal delay={0.05}>
          <div className="glass mt-16 rounded-[2rem] p-8 md:p-12">
            <div className="grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
              <div>
                <h2 className="font-display text-3xl font-medium uppercase md:text-4xl">Want this applied to your business?</h2>
                <p className="mt-3 max-w-xl leading-relaxed text-white/65">These are the playbooks we run on client builds every week. Get studio notes — practical writing on building, automating and ranking — in your inbox.</p>
              </div>
              {subscribed ? (
                <div className="flex items-center gap-3 rounded-2xl border border-emerald-300/30 bg-emerald-300/10 px-5 py-4 text-sm text-emerald-100">
                  <Check className="h-5 w-5 shrink-0 text-emerald-300" /> You're subscribed. Welcome to the studio notes.
                </div>
              ) : (
                <form onSubmit={subscribe} noValidate>
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <label className="relative flex-1">
                      <span className="sr-only">Email address</span>
                      <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
                      <input className="field !rounded-full !py-3.5 !pl-11" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" autoComplete="email" />
                    </label>
                    <button type="submit" disabled={newsletter.isPending} className="shrink-0 rounded-full bg-white px-6 py-3.5 text-sm font-medium text-black transition-all hover:bg-white/90 disabled:opacity-60">
                      {newsletter.isPending ? "Subscribing…" : "Subscribe"}
                    </button>
                  </div>
                  {subError && <p className="mt-3 text-sm text-red-300" role="alert">{subError}</p>}
                </form>
              )}
            </div>
          </div>
        </Reveal>
      </section>
    </PageShell>
  );
}

/* ---------------- Article page ---------------- */
type TocItem = { id: string; text: string };

function useToc(body: string) {
  const [toc, setToc] = useState<TocItem[]>([]);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const heads = Array.from(root.querySelectorAll("h2, h3")) as HTMLElement[];
    const items: TocItem[] = [];
    heads.forEach((h, i) => {
      if (!h.id) h.id = `section-${i}`;
      items.push({ id: h.id, text: h.textContent?.trim() ?? "" });
    });
    setToc(items);
  }, [body]);
  return { ref, toc };
}

export function ArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const article = ARTICLES.find((a) => a.slug === slug);
  const body = article ? bodyFor(article.slug) : "";
  const { ref, toc } = useToc(body);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (article) document.title = `${article.title} — Sandbox Web Studio Journal`;
  }, [article]);

  if (!article) {
    return (
      <PageShell>
        <section className="container-x pb-32 pt-48 text-center">
          <h1 className="font-display text-5xl font-medium uppercase">Article not found</h1>
          <p className="mt-4 text-white/65">This note doesn't exist. Browse the journal instead.</p>
          <div className="mt-8 flex justify-center"><PillButton href="/journal">Back to Journal</PillButton></div>
        </section>
      </PageShell>
    );
  }

  const idx = ARTICLES.indexOf(article);
  const prev = ARTICLES[idx - 1];
  const next = ARTICLES[idx + 1];
  const related = ARTICLES.filter((a) => a.slug !== article.slug && a.category === article.category)
    .concat(ARTICLES.filter((a) => a.slug !== article.slug && a.category !== article.category))
    .slice(0, 3);

  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: article.title, url });
      } else {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch { /* user cancelled */ }
  };

  return (
    <PageShell>
      <article className="container-x pb-10 pt-40 md:pt-48">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} className="mx-auto max-w-4xl text-center">
          <Link href="/journal" className="group inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white">
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" /> Journal
          </Link>
          <div className="mt-8 flex justify-center">
            <Meta category={article.category} date={article.displayDate} readTime={article.readTime} />
          </div>
          <h1 className="mt-6 font-display text-4xl font-medium leading-[1.08] md:text-6xl">{article.title}</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/65">{article.excerpt}</p>
          <p className="mt-6 text-sm text-white/50">By {article.author}</p>
        </motion.div>

        <Reveal delay={0.08}>
          <div className="mx-auto mt-12 max-w-5xl overflow-hidden rounded-[2rem] border border-white/20 shadow-[0_40px_120px_rgba(0,0,0,0.5)]">
            <img src={article.image} alt={article.imageAlt} className="aspect-[16/8] w-full object-cover object-top" />
          </div>
        </Reveal>

        <div className="mx-auto mt-14 grid max-w-6xl gap-12 lg:grid-cols-[240px_1fr]">
          <aside className="hidden lg:block">
            <div className="sticky top-32 space-y-6">
              {toc.length > 0 && (
                <nav className="glass-soft rounded-3xl p-5" aria-label="Table of contents">
                  <h2 className="text-[11px] font-medium uppercase tracking-[0.26em] text-white/45">On this page</h2>
                  <ul className="mt-4 space-y-2.5">
                    {toc.map((t) => (
                      <li key={t.id}>
                        <a href={`#${t.id}`} className="text-sm leading-snug text-white/60 transition-colors hover:text-white">{t.text}</a>
                      </li>
                    ))}
                  </ul>
                </nav>
              )}
              <button onClick={share} className="flex w-full items-center justify-center gap-2 rounded-full border border-white/25 px-5 py-3 text-sm text-white/80 transition-all hover:border-white hover:bg-white hover:text-black">
                {copied ? <><Check className="h-4 w-4" /> Link copied</> : <><Share2 className="h-4 w-4" /> Share article</>}
              </button>
              <div className="rounded-3xl border border-white/15 bg-black/30 p-5 backdrop-blur-sm">
                <p className="font-display text-base font-medium">Want this applied to your business?</p>
                <p className="mt-2 text-sm leading-relaxed text-white/60">Get a free consultation and an honest estimate.</p>
                <div className="mt-4"><PillButton href="/contact" variant="outline" className="!px-5 !py-2.5">Start a Project</PillButton></div>
              </div>
            </div>
          </aside>

          <div>
            <div ref={ref} className="article-body">
              <Streamdown>{body}</Streamdown>
            </div>
            <div className="mt-12 flex items-center gap-4 border-t border-white/12 pt-8">
              <span className="grid h-12 w-12 place-items-center rounded-full border border-white/25 bg-white/5 font-display">S</span>
              <div>
                <p className="font-medium">{article.author}</p>
                <p className="text-sm text-white/55">Sandbox Studio builds custom websites, business automations and eCommerce stores for growing companies across Chennai and Tamil Nadu. Every article here is written by the same engineers and strategists who ship client work.</p>
              </div>
            </div>
            <div className="mt-8 lg:hidden">
              <button onClick={share} className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-sm text-white/80 transition-all hover:border-white hover:bg-white hover:text-black">
                {copied ? <><Check className="h-4 w-4" /> Link copied</> : <><Share2 className="h-4 w-4" /> Share article</>}
              </button>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-16 flex max-w-6xl items-center justify-between gap-4 border-t border-white/12 pt-8">
          {prev ? (
            <Link href={`/journal/${prev.slug}`} className="group inline-flex max-w-[45%] items-center gap-3 text-sm text-white/60 transition-colors hover:text-white">
              <ArrowLeft className="h-4 w-4 shrink-0 transition-transform group-hover:-translate-x-1" />
              <span className="truncate">{prev.title}</span>
            </Link>
          ) : <span />}
          {next ? (
            <Link href={`/journal/${next.slug}`} className="group inline-flex max-w-[45%] items-center gap-3 text-right text-sm text-white/60 transition-colors hover:text-white">
              <span className="truncate">{next.title}</span>
              <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
            </Link>
          ) : <span />}
        </div>
      </article>

      <section className="container-x pb-24 pt-10">
        <Reveal>
          <h2 className="font-display text-3xl font-medium uppercase md:text-4xl">Keep reading</h2>
        </Reveal>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {related.map((a, i) => (
            <Reveal key={a.slug} delay={i * 0.06}>
              <Link href={`/journal/${a.slug}`} className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-white/12 bg-black/30 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1.5 hover:border-white/40">
                <div className="relative aspect-[16/9] overflow-hidden">
                  <img src={a.image} alt={a.imageAlt} loading="lazy" className="h-full w-full object-cover object-top transition-transform duration-[1100ms] group-hover:scale-105" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <Meta category={a.category} date={a.displayDate} readTime={a.readTime} />
                  <h3 className="mt-3 font-display text-lg font-medium leading-snug">{a.title}</h3>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.08}>
          <div className="glass mt-14 rounded-[2rem] px-8 py-14 text-center">
            <h2 className="font-display text-3xl font-medium uppercase md:text-4xl">Have an idea? Let's build it.</h2>
            <p className="mx-auto mt-3 max-w-xl text-white/65">Tell us where your business is today and where you want it to be.</p>
            <div className="mt-8 flex justify-center"><PillButton href="/contact">Start a Project</PillButton></div>
          </div>
        </Reveal>
      </section>
    </PageShell>
  );
}
