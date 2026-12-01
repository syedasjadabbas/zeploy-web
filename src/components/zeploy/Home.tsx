import { lazy, Suspense, useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Plus, X } from "lucide-react";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { projects } from "@/data/projects";
import { services as serviceData } from "@/data/services";
import { trackGAEvent } from "../../lib/analytics";
import imgAsjad from "@/assets/images/asjad.webp";
import imgAsad from "@/assets/images/asad.webp";
import imgAhsan from "@/assets/images/ahsan.webp";
import imgHassan from "@/assets/images/hassan.webp";

const HeroScene = lazy(() => import("./HeroScene"));

const EMAIL = "zeploytech@gmail.com";
const WHATSAPP = "https://wa.me/923033236878";
const EASE = [0.22, 1, 0.36, 1] as const;

/* ---------- shared building blocks ---------- */
export const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.8, ease: EASE },
};

export const btnPrimary =
  "inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-primary px-8 text-[15px] font-medium text-on-primary transition-[transform,background-color] duration-300 hover:bg-primary-hover hover:-translate-y-0.5";
export const btnSecondary =
  "inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border border-border-strong px-8 text-[15px] font-medium text-text-heading transition-[transform,background-color] duration-300 hover:bg-surface hover:-translate-y-0.5";

export function Wrap({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1920px] px-5 md:px-10 lg:px-16 xl:px-20 ${className}`}>{children}</div>;
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[12px] font-medium uppercase tracking-[0.2em] text-text-subtle">{children}</p>
  );
}

/** Heading whose words rise into view one after another. Words wrapped in *asterisks* are set in the muted accent colour. */
export function RevealTitle({ text, className = "", as = "h2" }: { text: string; className?: string; as?: "h1" | "h2" }) {
  const Tag = motion[as];
  const words = text.split(" ");
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      transition={{ staggerChildren: 0.06 }}
    >
      {words.map((w, i) => {
        const italic = w.includes("*");
        const clean = w.replace(/\*/g, "");
        return (
          <span key={i} className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-top">
            <motion.span
              className={`inline-block ${italic ? "text-text-muted" : ""}`}
              variants={{ hidden: { y: "105%" }, show: { y: "0%", transition: { duration: 0.9, ease: EASE } } }}
            >
              {clean}
              {i < words.length - 1 ? " " : ""}
            </motion.span>
          </span>
        );
      })}
    </Tag>
  );
}

export const titleCls = "font-display font-medium tracking-[-0.03em] text-[44px] md:text-[64px] lg:text-[76px] leading-[1] text-text-heading";

/** Card that follows the pointer in 3D. */
function HoverTilt({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [9, -9]), { stiffness: 180, damping: 18 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-9, 9]), { stiffness: 180, damping: 18 });
  return (
    <motion.div
      className={className}
      style={reduce ? undefined : { rotateX, rotateY, transformPerspective: 900 }}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left) / r.width - 0.5);
        y.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

function ClientOnly({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted ? <>{children}</> : null;
}

function Section({ id, children, className = "" }: { id: string; children: React.ReactNode; className?: string }) {
  return (
    <section id={id} className={`border-t border-border py-24 md:py-36 scroll-mt-[76px] ${className}`}>
      <Wrap>{children}</Wrap>
    </section>
  );
}

function scrollToContact(e: React.MouseEvent<HTMLAnchorElement>, label: string) {
  e.preventDefault();
  trackGAEvent("contact_click", { button_text: label });
  const el = document.getElementById("contact");
  if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 76, behavior: "smooth" });
}

/* ---------- HERO ---------- */
const heroLines = [
  { text: "We build software", italic: false },
  { text: "that scales your", italic: false },
  { text: "business.", italic: true },
];

const marqueeItems = ["Web applications", "Mobile apps", "SaaS platforms", "AI systems", "Cloud infrastructure", "Startup MVPs"];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-[76px]">
      <Wrap className="grid items-center gap-6 pt-14 pb-16 md:pt-20 lg:grid-cols-[1.3fr_1fr] lg:gap-10 lg:pt-24 lg:pb-24">
        <div className="relative z-10">
          <div className="fade-in" style={{ animationDelay: "0.1s" }}>
            <Eyebrow>Software engineering studio</Eyebrow>
          </div>
          <h1 className="mt-8 font-display font-medium tracking-[-0.03em] text-[46px] leading-[1.02] text-text-heading sm:text-[68px] lg:text-[84px] xl:text-[104px] 2xl:text-[120px]">
            {heroLines.map((l, i) => (
              <span key={l.text} className="block overflow-hidden pb-[0.1em] -mb-[0.1em]">
                <span className={`rise ${l.italic ? "text-text-muted" : ""}`} style={{ animationDelay: `${0.15 + i * 0.12}s` }}>
                  {l.text}
                </span>
              </span>
            ))}
          </h1>
          <p className="fade-in mt-8 max-w-[480px] text-lg leading-relaxed text-text-muted md:text-xl" style={{ animationDelay: "0.6s" }}>
            Web platforms, mobile apps and AI systems, engineered to last.
          </p>
          <div className="fade-in mt-10 flex flex-wrap gap-4" style={{ animationDelay: "0.75s" }}>
            <a href="#contact" onClick={(e) => scrollToContact(e, "Start a project hero")} className={btnPrimary}>
              Start a project
            </a>
            <a href="#work" onClick={() => trackGAEvent("portfolio_click", { button_text: "See our work" })} className={btnSecondary}>
              See our work
            </a>
          </div>
        </div>

        <div className="fade-in relative mx-auto aspect-square w-full max-w-[440px] lg:mr-0 lg:max-w-[720px]" style={{ animationDelay: "0.4s" }}>
          <ClientOnly>
            <Suspense fallback={null}>
              <HeroScene />
            </Suspense>
          </ClientOnly>
        </div>
      </Wrap>

      <Wrap>
        <dl className="fade-in grid grid-cols-3 gap-6 border-t border-border py-10" style={{ animationDelay: "0.9s" }}>
          {[
            ["50+", "Projects shipped"],
            ["30+", "Clients"],
            ["6", "Countries served"],
          ].map(([n, lbl]) => (
            <div key={lbl} className="flex flex-col-reverse">
              <dt className="mt-2 text-[13px] text-text-subtle md:text-sm">{lbl}</dt>
              <dd className="font-display font-medium tracking-[-0.03em] text-[44px] leading-none text-text-heading md:text-[64px]">{n}</dd>
            </div>
          ))}
        </dl>
      </Wrap>

      <div aria-hidden="true" className="overflow-hidden border-y border-border py-6 md:py-8">
        <div className="marquee flex w-max gap-12 whitespace-nowrap font-display font-medium tracking-[-0.03em] text-[32px] text-text-muted md:text-[44px]">
          {[...marqueeItems, ...marqueeItems].map((m, i) => (
            <span key={i} className="flex items-center gap-12">
              {m}
              <span className="h-1.5 w-1.5 rounded-full bg-border-strong" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- WORK ---------- */
const work = [
  { name: "MockAI", kind: "AI interview evaluation platform", industry: "AI · Education", image: "/projects/mockai.webp" },
  { name: "EduCart", kind: "Full stack e-commerce platform", industry: "E-commerce", image: "/projects/educart.webp" },
  { name: "PulseFit ERP", kind: "Gym management platform", industry: "Fitness", image: "/projects/gym-management-system.webp" },
  { name: "FrameGrill Hub", kind: "Restaurant management and online ordering", industry: "Hospitality", image: "/projects/framegrill.webp" },
  { name: "Oh My Fries", kind: "Food delivery and loyalty app", industry: "Hospitality", image: "/projects/oh-my-fries.webp" },
  { name: "EdilVista", kind: "Construction management suite", industry: "Construction", image: "/projects/italian-construction.webp" },
  { name: "NeuralPay", kind: "Programmable billing engine", industry: "FinTech", image: "/projects/neuralpay.webp" },
  { name: "Cortex Mesh", kind: "Distributed LLM inference platform", industry: "AI infrastructure", image: "/projects/cortex.webp" },
  { name: "Synthwave", kind: "Real-time analytics engine", industry: "Data", image: "/projects/synthwave.webp" },
  { name: "TuneBox Studio", kind: "Audio streaming and collaboration suite", industry: "Media", image: "/projects/tunebox.webp" },
  { name: "ApexInventory Hub", kind: "Multi-warehouse inventory management", industry: "Retail · Logistics", image: "/projects/inventory-system.webp" },
];

const pad = (n: number) => String(n).padStart(2, "0");
type WorkItem = (typeof work)[number];

const metaLabel = "text-[12px] font-medium uppercase tracking-[0.2em] text-text-subtle";

/** Splits "Reduced processing time by 50%" into a headline figure and the sentence. */
function splitOutcome(o: string) {
  const m = o.match(/\d+(?:\.\d+)?\s?(?:%|x|×)/i);
  return m ? { figure: m[0].replace(/\s/g, ""), text: o } : { figure: null, text: o };
}

function ProjectDialog({
  item,
  next,
  position,
  total,
  onClose,
  onPrev,
  onNext,
  onContact,
}: {
  item: WorkItem | null;
  next: WorkItem | null;
  position: number;
  total: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onContact: () => void;
}) {
  const d = item ? projects.find((x) => x.name === item.name) : undefined;
  const bodyRef = useRef<HTMLDivElement>(null);

  // Start each project at the top.
  useEffect(() => {
    bodyRef.current?.scrollTo({ top: 0 });
  }, [item?.name]);

  const iconBtn =
    "flex h-10 w-10 items-center justify-center rounded-full border border-border-strong text-text-heading transition-colors hover:bg-surface focus-visible:bg-surface";

  return (
    <Dialog open={!!item} onOpenChange={(o) => !o && onClose()}>
      <DialogContent
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") onNext();
          if (e.key === "ArrowLeft") onPrev();
        }}
        className="flex h-[calc(100dvh-24px)] w-[calc(100vw-24px)] max-w-[1200px] flex-col gap-0 overflow-hidden rounded-2xl border-border-strong/60 bg-bg p-0 text-text sm:rounded-2xl md:h-[calc(100dvh-48px)] [&>button:last-child]:hidden"
      >
        {item && (
          <>
            {/* Top bar */}
            <div className="flex h-16 shrink-0 items-center justify-between gap-4 border-b border-border px-5 md:px-8">
              <p className="flex min-w-0 items-center gap-3 text-[13px] text-text-subtle">
                <span className="whitespace-nowrap font-mono tabular-nums text-text-heading">
                  {pad(position)} <span className="text-text-subtle">/ {pad(total)}</span>
                </span>
                <span aria-hidden="true" className="h-3 w-px bg-border-strong" />
                <span className="truncate">{item.industry}</span>
              </p>
              <div className="flex shrink-0 items-center gap-2">
                <button type="button" onClick={onPrev} aria-label="Previous project" className={iconBtn}>
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button type="button" onClick={onNext} aria-label="Next project" className={iconBtn}>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <span aria-hidden="true" className="mx-1 h-6 w-px bg-border" />
                <DialogClose aria-label="Close" className={iconBtn}>
                  <X className="h-4 w-4" />
                </DialogClose>
              </div>
            </div>

            {/* Scrolling body */}
            <div ref={bodyRef} className="min-h-0 flex-1 overflow-y-auto overscroll-contain [scrollbar-color:var(--color-border-strong)_transparent] [scrollbar-width:thin]">
              <div className="px-5 pb-10 pt-10 md:px-12 md:pt-14">
                <div className="grid gap-8 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:gap-16">
                  <div>
                    <DialogTitle className="font-display text-[44px] font-medium leading-[0.95] tracking-[-0.04em] text-text-heading md:text-[64px] xl:text-[76px]">
                      {item.name}
                    </DialogTitle>
                    <p className="mt-4 text-[17px] text-text-muted md:text-[19px]">{item.kind}</p>
                  </div>
                  <div>
                    {d && <DialogDescription className="text-[16px] leading-relaxed text-text">{d.desc}</DialogDescription>}
                    <button
                      type="button"
                      onClick={onContact}
                      className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-primary px-6 text-[14px] font-medium text-on-primary transition-colors hover:bg-primary-hover"
                    >
                      Start a similar project <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Full screenshot, never cropped */}
                <div className="mt-10 overflow-hidden rounded-xl border border-border bg-surface md:mt-14">
                  <img src={item.image} alt={`${item.name}, ${item.kind}`} width="1024" height="683" decoding="async" className="block h-auto w-full" />
                </div>

                {d?.outcomes && d.outcomes.length > 0 && (
                  <div className="mt-14">
                    <p className={metaLabel}>Results</p>
                    <div className={`mt-5 grid gap-4 ${d.outcomes.length > 1 ? "md:grid-cols-2" : ""}`}>
                      {d.outcomes.map((o) => {
                        const { figure, text } = splitOutcome(o);
                        return (
                          <div key={o} className="rounded-xl border border-border bg-surface p-6 md:p-8">
                            {figure && (
                              <p className="font-display text-[48px] font-medium leading-none tracking-[-0.04em] text-text-heading md:text-[64px]">{figure}</p>
                            )}
                            <p className={figure ? "mt-3 text-[15px] text-text-muted" : "font-display text-[22px] font-medium tracking-[-0.02em] text-text-heading"}>{text}</p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="mt-14 grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
                  {d?.features && d.features.length > 0 && (
                    <div>
                      <p className={metaLabel}>Key features</p>
                      <ol className="mt-5 grid border-t border-border sm:grid-cols-2 sm:gap-x-10">
                        {d.features.map((f, i) => (
                          <li key={f} className="flex items-baseline gap-4 border-b border-border py-4">
                            <span className="font-mono text-[12px] tabular-nums text-text-subtle">{pad(i + 1)}</span>
                            <span className="text-[16px] text-text-heading">{f}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}
                  {d?.tech && d.tech.length > 0 && (
                    <div>
                      <p className={metaLabel}>Built with</p>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {d.tech.map((t) => (
                          <span key={t} className="rounded-full border border-border-strong px-4 py-2 text-[14px] text-text">{t}</span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Next project */}
              {next && next.name !== item.name && (
                <button
                  type="button"
                  onClick={onNext}
                  className="group flex w-full items-center justify-between gap-6 border-t border-border px-5 py-8 text-left transition-colors hover:bg-surface md:px-12 md:py-10"
                >
                  <span className="min-w-0">
                    <span className={metaLabel}>Next project</span>
                    <span className="mt-3 flex items-center gap-3 font-display text-[32px] font-medium leading-none tracking-[-0.03em] text-text-heading md:text-[44px]">
                      <span className="truncate">{next.name}</span>
                      <ArrowRight className="h-7 w-7 shrink-0 transition-transform duration-300 group-hover:translate-x-1.5" />
                    </span>
                    <span className="mt-2 block truncate text-[15px] text-text-muted">{next.kind}</span>
                  </span>
                  <span className="hidden w-[220px] shrink-0 overflow-hidden rounded-lg border border-border md:block">
                    <img src={`/projects/mobile/${next.image.split("/").pop()}`} alt="" loading="lazy" width="600" height="400" className="aspect-[3/2] w-full object-cover object-top" />
                  </span>
                </button>
              )}
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

/** Broad groups used by the filter. Each project belongs to exactly one. */
const FILTERS = ["All", "AI & data", "Commerce & finance", "Operations", "Consumer apps"] as const;
type Filter = (typeof FILTERS)[number];
const GROUP: Record<string, Exclude<Filter, "All">> = {
  MockAI: "AI & data",
  "Cortex Mesh": "AI & data",
  Synthwave: "AI & data",
  EduCart: "Commerce & finance",
  NeuralPay: "Commerce & finance",
  "ApexInventory Hub": "Commerce & finance",
  "PulseFit ERP": "Operations",
  EdilVista: "Operations",
  "FrameGrill Hub": "Consumer apps",
  "Oh My Fries": "Consumer apps",
  "TuneBox Studio": "Consumer apps",
};

const MOBILE_LIMIT = 4;

export function Work() {
  const [filter, setFilter] = useState<Filter>("All");
  const [active, setActive] = useState(work[0].name);
  const [openName, setOpenName] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);

  const list = filter === "All" ? work : work.filter((p) => GROUP[p.name] === filter);
  const activeItem = list.find((p) => p.name === active) ?? list[0];
  const openIdx = openName === null ? -1 : list.findIndex((p) => p.name === openName);

  const pickFilter = (f: Filter) => {
    setFilter(f);
    const next = f === "All" ? work : work.filter((p) => GROUP[p.name] === f);
    setActive(next[0].name);
    trackGAEvent("portfolio_click", { button_text: `Filter ${f}` });
  };

  const open = (p: WorkItem) => {
    setOpenName(p.name);
    trackGAEvent("portfolio_click", { button_text: `Open ${p.name}` });
  };

  const step = (dir: 1 | -1) => {
    if (openIdx < 0) return;
    const next = list[(openIdx + dir + list.length) % list.length];
    setOpenName(next.name);
    setActive(next.name);
  };

  const count = (f: Filter) => (f === "All" ? work.length : work.filter((p) => GROUP[p.name] === f).length);

  return (
    <section id="work" className="relative scroll-mt-[76px] border-t border-border py-24 md:py-32">
      <Wrap>
        <div className="flex flex-col gap-10">
          <div>
            <Eyebrow>Selected work</Eyebrow>
            <RevealTitle text="Products we have *shipped.*" className={`mt-6 ${titleCls}`} />
          </div>
          <div role="group" aria-label="Filter projects" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:flex-wrap md:px-0">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => pickFilter(f)}
                aria-pressed={filter === f}
                className={`inline-flex min-h-[40px] shrink-0 items-center gap-2 rounded-full border px-4 text-[14px] transition-colors ${
                  filter === f ? "border-text-heading bg-text-heading text-on-primary" : "border-border-strong text-text-muted hover:text-text-heading"
                }`}
              >
                {f}
                <span className={`text-[12px] tabular-nums ${filter === f ? "text-on-primary/60" : "text-text-subtle"}`}>{count(f)}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-14 grid gap-12 md:mt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-16 xl:gap-24">
          {/* Project index */}
          <ul className="border-t border-border">
            {list.map((p, i) => {
              const isActive = activeItem?.name === p.name;
              const hiddenOnPhone = !showAll && i >= MOBILE_LIMIT;
              return (
                <li key={p.name} className={`border-b border-border ${hiddenOnPhone ? "hidden lg:block" : ""}`}>
                  <button
                    type="button"
                    onClick={() => open(p)}
                    onMouseEnter={() => setActive(p.name)}
                    onFocus={() => setActive(p.name)}
                    aria-label={`View details for ${p.name}, ${p.kind}`}
                    className="group block w-full py-6 text-left lg:py-5"
                  >
                    {/* phones and tablets: the image sits in the row */}
                    <div className="mb-5 overflow-hidden rounded-xl border border-border bg-surface lg:hidden">
                      <img
                        src={`/projects/mobile/${p.image.split("/").pop()}`}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        width="600"
                        height="400"
                        className="aspect-[3/2] w-full object-cover object-top"
                      />
                    </div>
                    <div className="grid grid-cols-[36px_minmax(0,1fr)_auto] items-baseline gap-x-4">
                      <span className={`font-mono text-[12px] tabular-nums transition-colors ${isActive ? "lg:text-text-heading" : ""} text-text-subtle`}>
                        {pad(work.indexOf(p) + 1)}
                      </span>
                      <div className="min-w-0">
                        <h3
                          className={`font-display text-[26px] font-medium leading-tight tracking-[-0.03em] transition-[color,transform] duration-300 md:text-[30px] xl:text-[34px] ${
                            isActive ? "text-text-heading lg:translate-x-2" : "text-text-heading lg:text-text-subtle"
                          }`}
                        >
                          {p.name}
                        </h3>
                        <p className="mt-1 truncate text-[15px] text-text-muted">{p.kind}</p>
                      </div>
                      <span className="flex items-center gap-3 text-[13px] text-text-subtle">
                        <span className="hidden sm:inline">{p.industry}</span>
                        <ArrowUpRight
                          className={`h-5 w-5 transition-[transform,opacity,color] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${
                            isActive ? "text-text-heading lg:opacity-100" : "lg:opacity-0"
                          }`}
                        />
                      </span>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Desktop: sticky preview of the project under the cursor */}
          <div className="hidden lg:block">
            <div className="sticky top-[110px]">
              <button
                type="button"
                onClick={() => activeItem && open(activeItem)}
                aria-label={activeItem ? `View details for ${activeItem.name}` : undefined}
                className="group relative block aspect-[3/2] w-full overflow-hidden rounded-xl border border-border bg-surface"
              >
                {work.map((p) => (
                  <img
                    key={p.name}
                    src={p.image}
                    alt=""
                    decoding="async"
                    width="1024"
                    height="683"
                    className={`absolute inset-0 h-full w-full object-cover object-top transition-[opacity,transform] duration-500 ease-out ${
                      activeItem?.name === p.name ? "scale-100 opacity-100" : "scale-[1.03] opacity-0"
                    }`}
                  />
                ))}
                <span className="pointer-events-none absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-[6px] bg-bg/85 px-3 py-2 text-[13px] text-text-heading opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                  View project <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </button>
              {activeItem && (
                <div className="mt-5 flex items-start justify-between gap-6">
                  <p className="max-w-[460px] text-[15px] leading-relaxed text-text-muted" aria-live="polite">
                    {projects.find((x) => x.name === activeItem.name)?.desc.split(". ")[0].replace(/\.$/, "")}.
                  </p>
                  <button
                    type="button"
                    onClick={() => open(activeItem)}
                    className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 text-sm text-text-heading underline-offset-4 hover:underline"
                  >
                    Case details <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {!showAll && list.length > MOBILE_LIMIT && (
          <div className="mt-12 flex justify-center lg:hidden">
            <button
              type="button"
              onClick={() => {
                setShowAll(true);
                trackGAEvent("portfolio_click", { button_text: "Show all projects" });
              }}
              className={btnSecondary}
            >
              Show all {list.length} projects
            </button>
          </div>
        )}
      </Wrap>

      <ProjectDialog
        item={openIdx < 0 ? null : list[openIdx]}
        next={openIdx < 0 ? null : list[(openIdx + 1) % list.length]}
        position={openIdx + 1}
        total={list.length}
        onClose={() => setOpenName(null)}
        onPrev={() => step(-1)}
        onNext={() => step(1)}
        onContact={() => {
          setOpenName(null);
          trackGAEvent("contact_click", { button_text: "Start a similar project" });
          setTimeout(() => {
            const el = document.getElementById("contact");
            if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 76, behavior: "smooth" });
          }, 250);
        }}
      />
    </section>
  );
}

/* ---------- SERVICES ---------- */
const services = [
  { slug: "web-development", name: "Web applications", desc: "High-performance web platforms engineered for scale, speed and longevity." },
  { slug: "mobile-development", name: "Mobile apps", desc: "iOS and Android products built on a single codebase." },
  { slug: "saas-development", name: "SaaS development", desc: "Multi-tenant platforms with billing, authentication and admin built in." },
  { slug: "ai-solutions", name: "AI systems & automation", desc: "LLM pipelines, retrieval and intelligent workflows in production." },
  { slug: "cloud-solutions", name: "Cloud solutions", desc: "Infrastructure as code and CI/CD for reliable deployment." },
  { slug: "startup-mvp", name: "Startup MVPs", desc: "A solid first version in weeks, built to grow with you." },
];
type ServiceItem = (typeof services)[number];

/** What a visitor sees for one service: summary, deliverables, stack and a link to the full page. */
function ServiceDetail({ s, i }: { s: ServiceItem; i: number }) {
  const full = serviceData.find((x) => x.slug === s.slug);
  const deliverables = full?.deliverables.slice(0, 5) ?? [];
  const stack = full?.stack.slice(0, 8) ?? [];
  return (
    <div>
      <p className="hidden font-mono text-[12px] tabular-nums text-text-subtle lg:block">
        {pad(i + 1)} <span className="text-text-subtle/60">/ {pad(services.length)}</span>
      </p>
      <h3 className="hidden font-display text-[36px] font-medium leading-[1.05] tracking-[-0.03em] text-text-heading lg:mt-5 lg:block xl:text-[44px]">{s.name}</h3>
      <p className="text-[16px] leading-relaxed text-text-muted lg:mt-4 lg:text-[17px]">{s.desc}</p>

      {deliverables.length > 0 && (
        <div className="mt-8">
          <p className="text-[12px] font-medium uppercase tracking-[0.2em] text-text-subtle">What you get</p>
          <ul className="mt-4 space-y-3">
            {deliverables.map((d) => (
              <li key={d} className="flex gap-3 text-[15px] leading-snug text-text">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-text-heading" strokeWidth={2} />
                {d}
              </li>
            ))}
          </ul>
        </div>
      )}

      {stack.length > 0 && (
        <div className="mt-8 flex flex-wrap gap-2">
          {stack.map((t) => (
            <span key={t} className="rounded-full border border-border-strong px-3 py-1.5 text-[13px] text-text-muted">{t}</span>
          ))}
        </div>
      )}

      <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-border pt-6">
        <Link
          to="/services/$slug"
          params={{ slug: s.slug }}
          onClick={() => trackGAEvent("service_click", { button_text: s.name, page: `/services/${s.slug}` })}
          className="group/link inline-flex min-h-[44px] items-center gap-2 text-[15px] font-medium text-text-heading"
        >
          Explore {s.name.toLowerCase()}
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-1" />
        </Link>
        <a
          href="#contact"
          onClick={(e) => {
            const el = document.getElementById("contact");
            if (!el) return;
            e.preventDefault();
            window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 76, behavior: "smooth" });
            trackGAEvent("contact_click", { button_text: `Services ${s.name}` });
          }}
          className="inline-flex min-h-[44px] items-center text-[15px] text-text-subtle transition-colors hover:text-text-heading"
        >
          Discuss your project
        </a>
      </div>
    </div>
  );
}

export function Services() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const current = services[active];

  return (
    <Section id="services">
      <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-end lg:gap-20">
        <div>
          <Eyebrow>What we do</Eyebrow>
          <RevealTitle text="Six things, done *properly.*" className={`mt-6 ${titleCls}`} />
        </div>
        <motion.p {...reveal} className="max-w-[440px] text-base leading-relaxed text-text-muted lg:justify-self-end">
          From the first version to production at scale, one team owns the whole build. Pick a service to see what is included.
        </motion.p>
      </div>

      <div className="mt-14 grid gap-10 md:mt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16 xl:gap-24">
        {/* Service list. On phones each row opens in place. */}
        <ul className="border-t border-border">
          {services.map((s, i) => {
            const isActive = i === active;
            return (
              <li key={s.slug} className="border-b border-border">
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  onMouseEnter={() => window.matchMedia("(min-width: 1024px)").matches && setActive(i)}
                  onFocus={() => window.matchMedia("(min-width: 1024px)").matches && setActive(i)}
                  aria-expanded={isActive}
                  aria-controls={`service-${s.slug}`}
                  className="group grid w-full grid-cols-[40px_minmax(0,1fr)_28px] items-center gap-x-4 py-6 text-left md:py-7"
                >
                  <span className={`font-mono text-[12px] tabular-nums transition-colors ${isActive ? "text-text-heading" : "text-text-subtle"}`}>{pad(i + 1)}</span>
                  <span
                    className={`font-display text-[28px] font-medium leading-[1.1] tracking-[-0.03em] transition-[color,transform] duration-300 md:text-[36px] xl:text-[42px] ${
                      isActive ? "text-text-heading lg:translate-x-2" : "text-text-subtle group-hover:text-text-heading"
                    }`}
                  >
                    {s.name}
                  </span>
                  <span className="flex justify-end">
                    <Plus className={`h-5 w-5 text-text-subtle transition-transform duration-300 lg:hidden ${isActive ? "rotate-45 text-text-heading" : ""}`} />
                    <ArrowRight
                      className={`hidden h-5 w-5 transition-[opacity,transform] duration-300 lg:block ${isActive ? "translate-x-0 text-text-heading opacity-100" : "-translate-x-2 opacity-0"}`}
                    />
                  </span>
                </button>
                {/* phones and tablets */}
                <div
                  id={`service-${s.slug}`}
                  className={`grid transition-[grid-template-rows] duration-500 ease-out lg:hidden ${isActive ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <div className="overflow-hidden">
                    <div className="pb-8 pl-14">
                      <ServiceDetail s={s} i={i} />
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        {/* Desktop: details of the selected service */}
        <div className="hidden lg:block">
          <div className="sticky top-[110px] rounded-2xl border border-border bg-surface/50 p-10 xl:p-12">
            <motion.div
              key={current.slug}
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE }}
              aria-live="polite"
            >
              <ServiceDetail s={current} i={active} />
            </motion.div>
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ---------- INDUSTRIES ---------- */
const industries = [
  { slug: "real-estate", name: "Real Estate" },
  { slug: "ecommerce", name: "E-commerce" },
  { slug: "healthcare", name: "Healthcare" },
  { slug: "education", name: "Education" },
  { slug: "fintech", name: "FinTech" },
  { slug: "logistics", name: "Logistics" },
  { slug: "hospitality", name: "Hospitality" },
  { slug: "retail", name: "Retail" },
  { slug: "saas", name: "SaaS" },
  { slug: "professional-services", name: "Professional Services" },
  { slug: "startups", name: "Startups" },
  { slug: "nonprofits", name: "Nonprofits" },
];

export function Industries() {
  return (
    <Section id="industries">
      <Eyebrow>Industries</Eyebrow>
      <RevealTitle text="Built for the businesses *we know.*" className={`mt-6 max-w-[900px] ${titleCls}`} />
      <motion.ul
        className="mt-16 flex flex-wrap items-center gap-x-5 gap-y-3 md:mt-20"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-60px" }}
        transition={{ staggerChildren: 0.04 }}
      >
        {industries.map((ind, i) => (
          <motion.li
            key={ind.slug}
            className="flex items-center gap-5"
            variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } } }}
          >
            <Link
              to="/industries/$slug"
              params={{ slug: ind.slug }}
              onClick={() => trackGAEvent("industry_click", { button_text: ind.name, page: `/industries/${ind.slug}` })}
              className="font-display font-medium tracking-[-0.03em] text-[34px] leading-tight text-text-muted transition-colors duration-300 hover:hover:text-text-heading md:text-[52px]"
            >
              {ind.name}
            </Link>
            {i < industries.length - 1 && <span aria-hidden="true" className="h-2 w-2 rounded-full bg-border-strong" />}
          </motion.li>
        ))}
      </motion.ul>
    </Section>
  );
}

/* ---------- JOURNEY ---------- */
// TODO(content): replace every [TBD] with real years and one-line descriptions before this goes live.
const journey = [
  { year: "[TBD]", title: "Zeploy Tech founded", text: "[TBD] How and why it started." },
  { year: "[TBD]", title: "First client project", text: "[TBD] The first project delivered." },
  { year: "[TBD]", title: "Team of four", text: "[TBD] The founding team comes together." },
  { year: "Today", title: "50+ projects shipped", text: "Serving clients across 6 countries." },
];

export function Journey() {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 70%", "end 60%"] });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return (
    <Section id="journey">
      <div className="grid gap-14 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
        <div>
          <div className="lg:sticky lg:top-32">
            <Eyebrow>Our journey</Eyebrow>
            <RevealTitle text="How we *got here.*" className={`mt-6 ${titleCls}`} />
          </div>
        </div>
        <ol ref={listRef} className="relative pl-10 md:pl-14">
          <span aria-hidden="true" className="absolute left-[5px] top-2 bottom-2 w-px bg-border" />
          <motion.span aria-hidden="true" style={{ scaleY }} className="absolute left-[5px] top-2 bottom-2 w-px origin-top bg-text-heading" />
          {journey.map((j) => (
            <motion.li key={j.title} {...reveal} className="relative pb-16 last:pb-0">
              <span aria-hidden="true" className="absolute -left-10 top-2 h-[11px] w-[11px] rounded-full border border-text-heading bg-bg md:-left-14" />
              <p className="font-mono text-sm text-text-subtle">{j.year}</p>
              <h3 className="mt-3 font-display font-medium tracking-[-0.03em] text-[34px] leading-tight text-text-heading md:text-[44px]">{j.title}</h3>
              <p className="mt-3 max-w-[460px] text-base leading-relaxed text-text-muted">{j.text}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </Section>
  );
}

/* ---------- TEAM ---------- */
const team = [
  { name: "Syed Asjad Abbas", role: "CEO & Founder", image: imgAsjad, transform: "scale(1.3) translateY(10%)", objectPosition: "center top", linkedin: "https://www.linkedin.com/in/syed-asjad-abbas/" },
  { name: "Rana Asad Ur Rehman", role: "Co-Founder & Full Stack Developer", image: imgAsad, transform: "none", objectPosition: "center top", linkedin: "https://www.linkedin.com/in/rana-asad-ur-rahman-0a2457339/" },
  { name: "Ahsan Rashid", role: "CTO & AI Automation Engineer", image: imgAhsan, transform: "none", objectPosition: "center top" },
  { name: "Hassan Kazmi", role: "Managing Partner · Data & Intelligence Lead", image: imgHassan, transform: "none", objectPosition: "center top" },
];

export function Team() {
  return (
    <Section id="team">
      <div className="mb-16 md:mb-24">
        <Eyebrow>Team</Eyebrow>
        <RevealTitle text="The people behind *the work.*" className={`mt-6 ${titleCls}`} />
      </div>
      <div className="grid grid-cols-2 gap-x-5 gap-y-14 lg:grid-cols-4 lg:gap-8">
        {team.map((m, i) => (
          <motion.div key={m.name} {...reveal} transition={{ ...reveal.transition, delay: i * 0.1 }} className="group">
            <HoverTilt className="aspect-[4/5] overflow-hidden rounded-2xl bg-surface">
              <img
                src={m.image}
                alt={`Portrait of ${m.name}`}
                loading="lazy"
                decoding="async"
                width="400"
                height="500"
                style={{ transform: m.transform, objectPosition: m.objectPosition }}
                className="h-full w-full object-cover grayscale transition-[filter] duration-700 group-hover:grayscale-0"
              />
            </HoverTilt>
            <h3 className="mt-6 font-display font-medium tracking-[-0.03em] text-[26px] leading-tight text-text-heading md:text-[30px]">{m.name}</h3>
            <p className="mt-2 text-sm leading-relaxed text-text-muted">{m.role}</p>
            {m.linkedin && (
              <a
                href={m.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackGAEvent("linkedin_click", { button_text: `${m.name} LinkedIn` })}
                className="mt-2 inline-flex min-h-[44px] items-center gap-1 text-sm text-text-subtle hover:text-text-heading"
              >
                LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* ---------- MORE PAGES ---------- */
const morePages = [
  { to: "/founder", title: "A word from the founder", desc: "Why Zeploy exists and what we hold ourselves to." },
  { to: "/reliability", title: "Reliability", desc: "How we build, test, ship and support systems that stay up." },
  { to: "/notes", title: "Engineering notes", desc: "Write-ups from the team on architecture, AI and performance." },
  { to: "/faq", title: "FAQ", desc: "Timelines, technologies, support and how to get started." },
] as const;

export function MorePages() {
  return (
    <Section id="more">
      <div className="mb-14 md:mb-20">
        <Eyebrow>Get to know us</Eyebrow>
        <RevealTitle text="More about *Zeploy.*" className={`mt-6 ${titleCls}`} />
      </div>
      <div className="grid border-t border-border md:grid-cols-2">
        {morePages.map((m, i) => (
          <motion.div key={m.to} {...reveal} transition={{ ...reveal.transition, delay: (i % 2) * 0.08 }} className={`border-b border-border ${i % 2 === 0 ? "md:border-r md:pr-10" : "md:pl-10"}`}>
            <Link
              to={m.to}
              onClick={() => trackGAEvent("page_link_click", { button_text: m.title, page: m.to })}
              className="group flex items-start justify-between gap-6 py-10"
            >
              <span>
                <span className="block font-display text-[30px] font-medium leading-tight tracking-[-0.03em] text-text-heading transition-transform duration-500 group-hover:translate-x-2 md:text-[40px]">
                  {m.title}
                </span>
                <span className="mt-3 block max-w-[420px] text-base leading-relaxed text-text-muted">{m.desc}</span>
              </span>
              <ArrowUpRight className="mt-3 h-6 w-6 shrink-0 text-text-subtle transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-text-heading" />
            </Link>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* ---------- CONTACT ---------- */
const field =
  "w-full border-0 border-b border-border-strong bg-transparent px-0 py-3.5 text-lg text-text-heading placeholder:text-text-subtle focus:border-text-heading focus:outline-none focus:ring-0 transition-colors";
const label = "block text-[12px] font-medium uppercase tracking-[0.16em] text-text-subtle";

export function Contact({ projectType = "", title = "Have a project *in mind?*" }: { projectType?: string; title?: string }) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const empty = { name: "", email: "", company: "", budget: "", type: projectType, message: "" };
  const [formData, setFormData] = useState(empty);
  const set = (k: keyof typeof formData) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setFormData({ ...formData, [k]: e.target.value });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const response = await fetch("https://formspree.io/f/mykavaol", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        setStatus("success");
        trackGAEvent("form_submit", { button_text: "Send enquiry", budget: formData.budget, project_type: formData.type, page: window.location.pathname });
        setFormData(empty);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <Section id="contact" className="md:py-44">
      <div className="grid gap-16 lg:grid-cols-[1fr_1fr] lg:gap-24">
        <div>
          <Eyebrow>Contact</Eyebrow>
          <RevealTitle text={title} className="mt-6 font-display font-medium tracking-[-0.03em] text-[52px] leading-[0.98] text-text-heading md:text-[84px] lg:text-[96px]" />
          <motion.p {...reveal} className="mt-8 max-w-[420px] text-lg leading-relaxed text-text-muted">
            Tell us what you are building, and we will take it from there.
          </motion.p>
          <motion.div {...reveal} className="mt-12 space-y-3">
            <a
              href={`mailto:${EMAIL}`}
              onClick={() => {
                trackGAEvent("email_click", { button_text: "Contact email" });
                trackGAEvent("contact_click", { button_text: "Contact email" });
              }}
              className="group flex min-h-[44px] items-center gap-2 break-all font-display font-medium tracking-[-0.03em] text-[24px] text-text-heading md:text-[30px]"
            >
              {EMAIL}
              <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                trackGAEvent("whatsapp_click", { button_text: "Contact WhatsApp" });
                trackGAEvent("book_call_click", { button_text: "Contact WhatsApp" });
              }}
              className="group flex min-h-[44px] items-center gap-2 font-display font-medium tracking-[-0.03em] text-[24px] text-text-heading md:text-[30px]"
            >
              WhatsApp
              <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </motion.div>
        </div>

        <motion.form {...reveal} onSubmit={handleSubmit} className="grid gap-9 rounded-3xl border border-border bg-surface/60 p-7 md:p-10">
          <div className="grid gap-9 sm:grid-cols-2">
            <div>
              <label htmlFor="form-name" className={metaLabel}>Name</label>
              <input id="form-name" required value={formData.name} onChange={set("name")} type="text" autoComplete="name" className={field} />
            </div>
            <div>
              <label htmlFor="form-email" className={metaLabel}>Email</label>
              <input id="form-email" required value={formData.email} onChange={set("email")} type="email" autoComplete="email" className={field} />
            </div>
          </div>
          <div>
            <label htmlFor="form-company" className={metaLabel}>Company (optional)</label>
            <input id="form-company" value={formData.company} onChange={set("company")} type="text" autoComplete="organization" className={field} />
          </div>
          <div className="grid gap-9 sm:grid-cols-2">
            <div>
              <label htmlFor="form-type" className={metaLabel}>Project type (optional)</label>
              <input id="form-type" value={formData.type} onChange={set("type")} type="text" className={field} />
            </div>
            <div>
              <label htmlFor="form-budget" className={metaLabel}>Budget (optional)</label>
              <input id="form-budget" value={formData.budget} onChange={set("budget")} type="text" className={field} />
            </div>
          </div>
          <div>
            <label htmlFor="form-message" className={metaLabel}>About the project</label>
            <textarea id="form-message" required value={formData.message} onChange={set("message")} rows={4} className={`${field} resize-none`} />
          </div>
          <div role="status" aria-live="polite" className="-my-3 min-h-[20px] text-sm">
            {status === "success" && <p className="text-text-heading">Thank you. Your enquiry has been sent.</p>}
            {status === "error" && <p className="text-destructive">The enquiry could not be sent. Please try again or email us.</p>}
          </div>
          <button type="submit" disabled={status === "loading"} className={`${btnPrimary} w-full disabled:opacity-60`}>
            {status === "loading" ? "Sending…" : "Send enquiry"}
          </button>
        </motion.form>
      </div>
    </Section>
  );
}

/* ---------- FOOTER ---------- */
const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/zeploy-tech/", event: "linkedin_click" },
  { label: "Instagram", href: "https://www.instagram.com/zeploy.tech/", event: "instagram_click" },
  { label: "Facebook", href: "https://www.facebook.com/zeploytech", event: "facebook_click" },
];

export function Footer() {
  return (
    <footer className="overflow-hidden border-t border-border">
      <Wrap className="pt-16">
        <div className="flex flex-wrap items-start justify-between gap-10">
          <p className="font-display font-medium tracking-[-0.03em] text-[28px] text-text-heading md:text-[34px]">We Deploy Your Vision.</p>
          <nav aria-label="Pages" className="flex flex-wrap gap-x-8 gap-y-2">
            {morePages.map((m) => (
              <Link key={m.to} to={m.to} className="inline-flex min-h-[44px] items-center text-sm text-text-muted hover:text-text-heading">
                {m.title}
              </Link>
            ))}
          </nav>
          <nav aria-label="Social" className="flex flex-wrap gap-x-8 gap-y-2">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackGAEvent(s.event, { button_text: `${s.label} Footer` })}
                className="inline-flex min-h-[44px] items-center gap-1 text-sm text-text-muted hover:text-text-heading"
              >
                {s.label} <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ))}
          </nav>
        </div>
        <motion.p
          aria-hidden="true"
          initial={{ y: "40%", opacity: 0 }}
          whileInView={{ y: "0%", opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: EASE }}
          className="mt-16 select-none font-display font-medium tracking-[-0.03em] text-[27vw] leading-[0.8] text-text-heading lg:text-[320px]"
        >
          Zeploy
        </motion.p>
        <div className="flex flex-wrap justify-between gap-4 border-t border-border py-8 text-sm text-text-subtle">
          <p>© {new Date().getFullYear()} Zeploy Tech</p>
          <p>Pakistan · Serving clients worldwide</p>
        </div>
      </Wrap>
    </footer>
  );
}
