import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ArrowUp, Menu, X, Phone, Mail, MapPin } from "lucide-react";
import { CONTACT } from "@/data/site";

/* ---------------- Fixed environment (Layer 1) ---------------- */
export function FixedEnvironment() {
  return (
    <div className="fixed-env" aria-hidden="true">
      <picture>
        <source media="(max-width: 767px)" srcSet="/bg-mobile.webp" />
        <img src="/bg-desktop.webp" alt="" fetchPriority="high" draggable={false} />
      </picture>
      <div className="env-shade" />
    </div>
  );
}

/* ---------------- Reveal helpers ---------------- */
export function Reveal({ children, delay = 0, className = "", y = 28 }: { children: ReactNode; delay?: number; className?: string; y?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduce ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.32em] text-white/60">
      <span className="h-px w-10 bg-white/40" />
      {children}
    </p>
  );
}

/* ---------------- Buttons ---------------- */
export function PillButton({ children, href, onClick, variant = "solid", className = "", type }: { children: ReactNode; href?: string; onClick?: () => void; variant?: "solid" | "outline" | "glass"; className?: string; type?: "button" | "submit" }) {
  const base = "group inline-flex items-center gap-3 whitespace-nowrap rounded-full px-7 py-3.5 text-sm font-medium transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0";
  const styles =
    variant === "solid"
      ? "bg-white text-black hover:bg-white/90 shadow-[0_10px_40px_rgba(255,255,255,0.18)]"
      : variant === "glass"
        ? "glass text-white hover:border-white/40"
        : "border border-white/30 text-white hover:border-white hover:bg-white/5";
  const inner = (
    <>
      <span>{children}</span>
      <span className="grid h-6 w-6 place-items-center rounded-full bg-current/10 transition-transform duration-300 group-hover:rotate-45">
        <ArrowUpRight className="h-3.5 w-3.5" />
      </span>
    </>
  );
  if (href) {
    const external = href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:");
    return external ? (
      <a href={href} className={`${base} ${styles} ${className}`}>{inner}</a>
    ) : (
      <Link href={href} className={`${base} ${styles} ${className}`}>{inner}</Link>
    );
  }
  return (
    <button type={type ?? "button"} onClick={onClick} className={`${base} ${styles} ${className}`}>
      {inner}
    </button>
  );
}

export function CircleArrow({ href, label, className = "" }: { href: string; label: string; className?: string }) {
  const external = href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:");
  const cls = `group grid h-14 w-14 shrink-0 place-items-center rounded-full border border-white/30 bg-white/5 backdrop-blur-md transition-all duration-300 hover:border-white hover:bg-white hover:text-black ${className}`;
  const icon = <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:rotate-45" />;
  return external ? (
    <a href={href} aria-label={label} className={cls}>{icon}</a>
  ) : (
    <Link href={href} aria-label={label} className={cls}>{icon}</Link>
  );
}

/* ---------------- Logo ---------------- */
export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="Sandbox Web Studio — home">
      <span className="grid h-9 w-9 place-items-center rounded-xl border border-white/25 bg-white/5 backdrop-blur-md">
        <span className="block h-3.5 w-3.5 rounded-[4px] border-2 border-white rotate-45" />
      </span>
      {!compact && (
        <span className="leading-none">
          <span className="block font-display text-lg font-semibold tracking-tight">Sandbox</span>
          <span className="block text-[9px] uppercase tracking-[0.34em] text-white/55">Web Studio</span>
        </span>
      )}
    </Link>
  );
}

/* ---------------- Navigation ---------------- */
const NAV = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/#work" },
  { label: "Services", href: "/#services" },
  { label: "Process", href: "/#process" },
  { label: "Journal", href: "/journal" },
  { label: "About", href: "/#about" },
];

function NavLink({ item, onClick, className = "" }: { item: (typeof NAV)[number]; onClick?: () => void; className?: string }) {
  const [loc] = useLocation();
  const isAnchor = item.href.startsWith("/#");
  const active = item.href === "/" ? loc === "/" : item.href === "/journal" ? loc.startsWith("/journal") : false;
  const handle = (e: React.MouseEvent) => {
    onClick?.();
    if (isAnchor) {
      const id = item.href.slice(2);
      if (loc === "/") {
        e.preventDefault();
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
        history.pushState(null, "", `/#${id}`);
      }
    }
  };
  return (
    <Link
      href={item.href}
      onClick={handle}
      className={`group relative inline-block px-1 py-2 text-sm transition-colors ${active ? "text-white" : "text-white/70 hover:text-white"} ${className}`}
    >
      {item.label}
      <span className={`absolute -bottom-0.5 left-0 h-px bg-white transition-all duration-300 ${active ? "w-full" : "w-0 group-hover:w-full"}`} />
    </Link>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [loc] = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [loc]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  // handle hash navigation from other pages
  useEffect(() => {
    if (loc === "/" && window.location.hash) {
      const id = window.location.hash.slice(1);
      const t = setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), 80);
      return () => clearTimeout(t);
    }
  }, [loc]);

  return (
    <>
      <motion.header
        initial={{ y: -70, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-50"
      >
        <div className={`mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-5 py-4 transition-all duration-500 md:px-10 ${scrolled ? "mt-3 max-w-[1200px] rounded-full glass mx-4 md:mx-auto px-6" : ""}`} style={scrolled ? { marginInline: "max(1rem, calc((100vw - 1200px)/2))" } : undefined}>
          <Logo />
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
            {NAV.map((item) => (
              <NavLink key={item.label} item={item} />
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <PillButton href="/contact" className="max-sm:!hidden !px-5 !py-2.5">Start a Project</PillButton>
            <button
              className="grid h-11 w-11 place-items-center rounded-full border border-white/25 bg-white/5 backdrop-blur-md lg:hidden"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-black/70 px-6 pb-10 pt-28 backdrop-blur-2xl lg:hidden"
          >
            <nav className="flex flex-col gap-1" aria-label="Mobile">
              {NAV.map((item, i) => (
                <motion.div key={item.label} initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.06 * i, duration: 0.4 }}>
                  <NavLink item={item} onClick={() => setOpen(false)} className="!py-3 font-display text-3xl font-medium uppercase" />
                </motion.div>
              ))}
              <motion.div initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4, duration: 0.4 }} className="mt-6">
                <PillButton href="/contact">Start a Project</PillButton>
              </motion.div>
            </nav>
            <div className="space-y-2 text-sm text-white/60">
              <p><a href={`tel:${CONTACT.tel1}`} className="text-white">{CONTACT.phone1}</a> · <a href={`tel:${CONTACT.tel2}`} className="text-white">{CONTACT.phone2}</a></p>
              <p><a href={`mailto:${CONTACT.email}`} className="text-white">{CONTACT.email}</a></p>
              <p>{CONTACT.location}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* ---------------- Footer ---------------- */
export function Footer() {
  const year = new Date().getFullYear();
  const [showTop, setShowTop] = useState(false);
  const topRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const col = "flex flex-col gap-3 text-sm text-white/60";
  const head = "mb-1 text-[11px] font-medium uppercase tracking-[0.28em] text-white/45";
  const linkCls = "transition-colors hover:text-white w-fit";

  return (
    <footer className="relative z-10 mt-10 border-t border-white/12">
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">
            Building custom digital experiences, eCommerce platforms and intelligent business solutions.
          </p>
          <p className="mt-5 text-sm text-white/45">Chennai · Tamil Nadu · India</p>
        </div>
        <nav className={col} aria-label="Footer">
          <span className={head}>Explore</span>
          <Link href="/" className={linkCls}>Home</Link>
          <Link href="/#work" className={linkCls}>Work</Link>
          <Link href="/#services" className={linkCls}>Services</Link>
          <Link href="/#process" className={linkCls}>Process</Link>
          <Link href="/#about" className={linkCls}>About</Link>
          <Link href="/journal" className={linkCls}>Journal</Link>
          <Link href="/contact" className={linkCls}>Contact</Link>
        </nav>
        <nav className={col} aria-label="Services">
          <span className={head}>Services</span>
          <Link href="/services/custom-website-development" className={linkCls}>Website Development</Link>
          <Link href="/services/business-automation" className={linkCls}>Business Automation</Link>
          <Link href="/services/ecommerce-development" className={linkCls}>eCommerce</Link>
          <Link href="/services/seo-services" className={linkCls}>SEO</Link>
          <Link href="/services/website-maintenance" className={linkCls}>Maintenance</Link>
          <Link href="/estimator" className={linkCls}>Project Estimator</Link>
          <Link href="/audits" className={linkCls}>Free Audits</Link>
        </nav>
        <div className={col}>
          <span className={head}>Contact</span>
          <a href={`tel:${CONTACT.tel1}`} className={`${linkCls} inline-flex items-center gap-2`}><Phone className="h-4 w-4" /> {CONTACT.phone1}</a>
          <a href={`tel:${CONTACT.tel2}`} className={`${linkCls} inline-flex items-center gap-2`}><Phone className="h-4 w-4" /> {CONTACT.phone2}</a>
          <a href={`mailto:${CONTACT.email}`} className={`${linkCls} inline-flex items-center gap-2 break-all`}><Mail className="h-4 w-4 shrink-0" /> {CONTACT.email}</a>
          <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4" /> {CONTACT.location}</span>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-wrap items-center justify-between gap-4 py-6 text-xs text-white/45">
          <p>© {year} Sandbox Web Studio. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="transition-colors hover:text-white">Privacy Policy</Link>
            <Link href="/terms" className="transition-colors hover:text-white">Terms &amp; Conditions</Link>
            <button
              ref={topRef}
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-white/70 transition-all hover:border-white hover:text-white"
              aria-label="Back to top"
            >
              Back to top <ArrowUp className={`h-3.5 w-3.5 transition-opacity ${showTop ? "opacity-100" : "opacity-60"}`} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ---------------- Page shell ---------------- */
export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen">
      <FixedEnvironment />
      <Navbar />
      <main className="relative z-10">{children}</main>
      <Footer />
    </div>
  );
}

export function ScrollToTop() {
  const [loc] = useLocation();
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (window.location.hash) return;
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [loc]);
  return null;
}
