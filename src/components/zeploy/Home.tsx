import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { Link, useNavigate } from "@tanstack/react-router";
import { AppWindow, ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight, BrainCircuit, Briefcase, ClipboardList, Hammer, LifeBuoy, MessagesSquare, Building2, Check, ChevronDown, CircleHelp, Clock, Cloud, Cpu, Facebook, Github, Globe, GraduationCap, HeartHandshake, HeartPulse, Instagram, Landmark, Layers, Linkedin, Mail, MessageCircle, Rocket, ShieldCheck, ShoppingBag, Smartphone, Sparkles, Store, Truck, User, UtensilsCrossed, X } from "lucide-react";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { projects } from "@/data/projects";
import ZeeHero from "./ZeeHero";
import { trackGAEvent } from "../../lib/analytics";
import imgAsjad from "@/assets/images/asjad.webp";
import imgAsad from "@/assets/images/asad.webp";
import imgAhsan from "@/assets/images/ahsan.webp";
import imgHassan from "@/assets/images/hassan.webp";


export const EMAIL = "zeploytech@gmail.com";
export const WHATSAPP = "https://wa.me/923033236878";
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
  // Words between *asterisks* are muted; a marked phrase can span several words.
  let inside = false;
  const words = text.split(" ").map((w) => {
    const marks = (w.match(/\*/g) || []).length;
    const muted = inside || marks > 0;
    if (marks % 2 === 1) inside = !inside;
    return { clean: w.replace(/\*/g, ""), muted };
  });
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      transition={{ staggerChildren: 0.06 }}
    >
      {words.map(({ clean, muted: italic }, i) => {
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

export const titleCls = "font-display font-medium tracking-[-0.03em] text-[clamp(31px,4.4vw,61px)] leading-[1] text-text-heading";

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

/** Counts a figure such as "50+" up from 0 the first time it scrolls into view. */
export function CountUp({ value, delay = 0 }: { value: string; delay?: number }) {
  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? Number(match[1]) : 0;
  const suffix = match ? match[2] : "";
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();

  // The real number is in the page by default, so it is never stuck at 0.
  // The count-up only plays when the number is actually on screen.
  useEffect(() => {
    const el = ref.current;
    if (!el || !match || reduce) return;

    const onScreen = () => {
      const r = el.getBoundingClientRect();
      return r.bottom > 0 && r.top < window.innerHeight;
    };
    el.textContent = "0";
    let controls: ReturnType<typeof animate> | null = null;
    let started = false;

    const start = () => {
      if (started) return;
      started = true;
      cleanup();
      controls = animate(0, target, {
        duration: 1.8,
        delay,
        ease: [0.16, 1, 0.3, 1],
        onUpdate: (v) => {
          el.textContent = String(Math.round(v));
        },
        onComplete: () => {
          el.textContent = String(target);
        },
      });
      // Safety net: whatever happens to the animation, end on the real number.
      fallback = window.setTimeout(() => {
        el.textContent = String(target);
      }, delay * 1000 + 2600);
    };

    let fallback = 0;
    let io: IntersectionObserver | null = null;
    const onScroll = () => onScreen() && start();
    // Wait until images have loaded, so the position check is accurate.
    let begun = false;
    const begin = () => {
      if (started || begun) return;
      begun = true;
      io = new IntersectionObserver((entries) => entries.some((e) => e.isIntersecting) && start(), { rootMargin: "0px 0px -40px 0px" });
      io.observe(el);
      window.addEventListener("scroll", onScroll, { passive: true });
      if (onScreen()) start();
    };
    function cleanup() {
      io?.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("load", begin);
    }
    if (document.readyState === "complete") begin();
    else window.addEventListener("load", begin, { once: true });
    const backstop = window.setTimeout(begin, 3000);

    return () => {
      cleanup();
      controls?.stop();
      window.clearTimeout(fallback);
      window.clearTimeout(backstop);
      el.textContent = String(target);
    };
  }, [reduce, target, delay]);

  if (!match) return <>{value}</>;
  return (
    <span aria-label={value}>
      <span ref={ref} aria-hidden="true">
        {target}
      </span>
      <span aria-hidden="true">{suffix}</span>
    </span>
  );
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
    <section id="top" className="first-screen relative overflow-hidden pt-[76px] desk:pt-[calc(var(--nav-h,76px)/var(--hz))]">
      <Wrap className="grid items-center gap-6 pt-14 pb-16 md:pt-20 lg:grid-cols-[1.3fr_1fr] lg:gap-10 lg:pt-24 lg:pb-24 desk:min-h-[calc((100svh-var(--nav-h,76px))/var(--hz))] desk:grid-cols-[1.3fr_1fr] desk:gap-10 desk:px-20 desk:py-12">
        <div className="relative z-10">
          <div className="fade-in" style={{ animationDelay: "0.1s" }}>
            <Eyebrow>Software engineering studio</Eyebrow>
          </div>
          <h1 className="mt-8 font-display font-medium tracking-[-0.03em] text-[clamp(34px,5.9vw,96px)] leading-[1.02] text-text-heading desk:text-[100px]">
            {heroLines.map((l, i) => (
              <span key={l.text} className="block overflow-hidden pb-[0.1em] -mb-[0.1em]">
                <span className={`rise ${l.italic ? "text-text-muted" : ""}`} style={{ animationDelay: `${0.15 + i * 0.12}s` }}>
                  {l.text}
                </span>
              </span>
            ))}
          </h1>
          <p className="fade-in mt-8 max-w-[480px] text-[17px] leading-relaxed text-text-muted md:text-lg desk:text-lg" style={{ animationDelay: "0.6s" }}>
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

        <div className="fade-in relative w-full pt-10 lg:pt-0 lg:pr-16 xl:pr-24 desk:pt-0 desk:pr-24" style={{ animationDelay: "0.4s" }}>
          <ZeeHero />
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
              <dd className="font-display font-medium tracking-[-0.03em] text-[clamp(29px,3.8vw,51px)] leading-none text-text-heading tabular-nums">
                <CountUp value={n} delay={0.9} />
              </dd>
            </div>
          ))}
        </dl>
      </Wrap>

      <div aria-hidden="true" className="overflow-hidden border-y border-border py-6 md:py-8">
        <div className="marquee flex w-max gap-12 whitespace-nowrap font-display font-medium tracking-[-0.03em] text-[clamp(22px,2.6vw,35px)] text-text-muted">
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
  const infoRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  // Start each project at the top.
  useEffect(() => {
    bodyRef.current?.scrollTo({ top: 0 });
    infoRef.current?.scrollTo({ top: 0 });
  }, [item?.name]);

  const iconBtn =
    "flex h-10 w-10 items-center justify-center rounded-full border border-border-strong text-text-heading transition-colors hover:bg-surface focus-visible:bg-surface";
  const fade = reduce ? {} : { initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.4, ease: EASE } };
  const thinScroll = "[scrollbar-color:var(--color-border-strong)_transparent] [scrollbar-width:thin]";

  return (
    <Dialog open={!!item} onOpenChange={(o) => !o && onClose()}>
      <DialogContent
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") onNext();
          if (e.key === "ArrowLeft") onPrev();
        }}
        className="flex h-[calc(100dvh-24px)] w-[calc(100vw-24px)] max-w-[1440px] flex-col gap-0 overflow-hidden rounded-2xl border-border-strong/60 bg-bg p-0 text-text sm:rounded-2xl md:h-[calc(100dvh-48px)] [&>button:last-child]:hidden"
      >
        {item && (
          <>
            {/* Top bar */}
            <div className="flex h-16 shrink-0 items-center justify-between gap-4 border-b border-border px-5 md:px-8">
              <p className="flex min-w-0 items-center gap-3 text-[13px] text-text-subtle">
                <span className="whitespace-nowrap font-mono tabular-nums text-text-heading">
                  {pad(position)} <span className="text-text-subtle">/ {pad(total)}</span>
                </span>
                <span aria-hidden="true" className="hidden h-3 w-px bg-border-strong sm:block" />
                <span className="hidden truncate sm:inline">Selected work</span>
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

            {/* Body: details on the left, screenshot on the right (stacked on phones) */}
            <div
              ref={bodyRef}
              className={`min-h-0 flex-1 overflow-y-auto overscroll-contain lg:grid lg:grid-cols-[minmax(380px,0.8fr)_minmax(0,1.3fr)] lg:overflow-hidden ${thinScroll}`}
            >
              {/* Screenshot */}
              <div className="relative border-b border-border bg-surface/50 p-4 sm:p-6 lg:order-2 lg:flex lg:min-h-0 lg:items-center lg:justify-center lg:border-b-0 lg:border-l lg:p-10 xl:p-14">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(47,102,240,0.14),transparent_65%)]"
                />
                <motion.img
                  key={item.image}
                  {...(reduce ? {} : { initial: { opacity: 0, scale: 0.98 }, animate: { opacity: 1, scale: 1 }, transition: { duration: 0.5, ease: EASE } })}
                  src={item.image}
                  alt={`${item.name}, ${item.kind}`}
                  width="1024"
                  height="683"
                  decoding="async"
                  className="relative block h-auto w-full rounded-lg border border-border-strong/60 shadow-[0_40px_80px_-24px_rgba(0,0,0,0.75)] lg:max-h-full lg:w-auto lg:max-w-full lg:object-contain"
                />
              </div>

              {/* Details */}
              <div ref={infoRef} className={`flex flex-col lg:order-1 lg:min-h-0 lg:overflow-y-auto ${thinScroll}`}>
                <motion.div key={item.name} {...fade} className="flex-1 px-5 py-8 sm:px-8 md:py-10 xl:px-12">
                  <span className="inline-flex items-center rounded-full border border-border-strong px-3 py-1 text-[12px] text-text-muted">{item.industry}</span>
                  <DialogTitle className="mt-5 font-display text-[34px] font-medium leading-[0.98] tracking-[-0.04em] text-text-heading md:text-[45px]">
                    {item.name}
                  </DialogTitle>
                  <p className="mt-3 text-[16px] text-text-muted">{item.kind}</p>
                  {d && <DialogDescription className="mt-6 text-[15px] leading-relaxed text-text md:text-[16px]">{d.desc}</DialogDescription>}

                  {d?.outcomes && d.outcomes.length > 0 && (
                    <div className="mt-8 grid grid-cols-2 gap-3">
                      {d.outcomes.map((o) => {
                        const { figure, text } = splitOutcome(o);
                        return (
                          <div key={o} className={`border-t border-border-strong pt-4 ${figure ? "" : "col-span-2"}`}>
                            {figure && <p className="font-display text-[31px] font-medium leading-none tracking-[-0.04em] text-text-heading">{figure}</p>}
                            <p className={figure ? "mt-2 text-[13px] leading-snug text-text-muted" : "text-[15px] leading-snug text-text-heading"}>{text}</p>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {d?.features && d.features.length > 0 && (
                    <div className="mt-9">
                      <p className={metaLabel}>Key features</p>
                      <ul className="mt-4 space-y-2.5">
                        {d.features.map((f) => (
                          <li key={f} className="flex gap-3 text-[15px] leading-snug text-text">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-text-heading" strokeWidth={2} />
                            {f}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {d?.tech && d.tech.length > 0 && (
                    <div className="mt-9">
                      <p className={metaLabel}>Built with</p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {d.tech.map((t) => (
                          <span key={t} className="rounded-full border border-border-strong px-3 py-1.5 text-[13px] text-text">{t}</span>
                        ))}
                      </div>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={onContact}
                    className="mt-10 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-primary px-6 text-[14px] font-medium text-on-primary transition-colors hover:bg-primary-hover"
                  >
                    Start a similar project <ArrowRight className="h-4 w-4" />
                  </button>
                </motion.div>

                {/* Next project */}
                {next && next.name !== item.name && (
                  <button
                    type="button"
                    onClick={onNext}
                    className="group flex w-full items-center gap-4 border-t border-border px-5 py-5 text-left transition-colors hover:bg-surface sm:px-8 xl:px-12"
                  >
                    <span className="w-[88px] shrink-0 overflow-hidden rounded-md border border-border">
                      <img src={`/projects/mobile/${next.image.split("/").pop()}`} alt="" loading="lazy" width="600" height="400" className="aspect-[3/2] w-full object-cover object-top" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[11px] uppercase tracking-[0.2em] text-text-subtle">Next project</span>
                      <span className="mt-1 block truncate font-display text-[18px] font-medium tracking-[-0.02em] text-text-heading">{next.name}</span>
                    </span>
                    <ArrowRight className="h-5 w-5 shrink-0 text-text-heading transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                )}
              </div>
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

/** Where a card sits in the 3D showcase, given its distance from the centre. */
function coverflow(offset: number, narrow: boolean) {
  const abs = Math.abs(offset);
  const spread = narrow ? 66 : 52; // % of the stage width between neighbours
  return {
    x: `${offset * spread}%`,
    rotateY: Math.max(-48, Math.min(48, -offset * 38)),
    scale: abs === 0 ? 1 : Math.max(0.62, 0.84 - (abs - 1) * 0.1),
    z: -abs * 140,
    opacity: abs > 2 ? 0 : abs === 2 ? 0.35 : abs === 1 ? 0.7 : 1,
    zIndex: 20 - abs,
  };
}

export function Work() {
  const reduce = useReducedMotion();
  const [filter, setFilter] = useState<Filter>("All");
  const [index, setIndex] = useState(0);
  const [openName, setOpenName] = useState<string | null>(null);
  const [narrow, setNarrow] = useState(false);
  const dragged = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setNarrow(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const list = filter === "All" ? work : work.filter((p) => GROUP[p.name] === filter);
  const current = list[Math.min(index, list.length - 1)];
  const details = projects.find((x) => x.name === current.name);
  const openIdx = openName === null ? -1 : list.findIndex((p) => p.name === openName);

  const go = (i: number) => setIndex((i + list.length) % list.length);
  const move = (delta: number) => setIndex((cur) => (cur + delta + list.length) % list.length);

  const pickFilter = (f: Filter) => {
    setFilter(f);
    setIndex(0);
    trackGAEvent("portfolio_click", { button_text: `Filter ${f}` });
  };

  const open = (p: WorkItem) => {
    setOpenName(p.name);
    trackGAEvent("portfolio_click", { button_text: `Open ${p.name}` });
  };

  const step = (dir: 1 | -1) => {
    if (openIdx < 0) return;
    const nextIdx = (openIdx + dir + list.length) % list.length;
    setOpenName(list[nextIdx].name);
    setIndex(nextIdx);
  };

  const count = (f: Filter) => (f === "All" ? work.length : work.filter((p) => GROUP[p.name] === f).length);
  const firstSentence = details?.desc.split(". ")[0].replace(/\.$/, "");
  const result = details?.outcomes?.[0];
  const arrowBtn =
    "flex h-12 w-12 items-center justify-center rounded-full border border-border-strong text-text-heading transition-[background-color,transform] duration-200 hover:bg-surface active:scale-95";

  return (
    <section id="work" className="relative flex scroll-mt-[76px] flex-col justify-center overflow-hidden border-t border-border py-8 md:py-10 lg:min-h-[calc(100svh-76px)]">
      <Wrap>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Eyebrow>Selected work</Eyebrow>
            <RevealTitle text="Products we have *shipped.*" className="mt-4 font-display text-[clamp(29px,3vw,45px)] font-medium leading-[1] tracking-[-0.03em] text-text-heading" />
          </div>
          <div role="group" aria-label="Filter projects" className="-mx-5 flex gap-1 overflow-x-auto px-5 pb-1 md:mx-0 md:flex-wrap md:px-0 lg:justify-end">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => pickFilter(f)}
                aria-pressed={filter === f}
                className={`relative inline-flex min-h-[40px] shrink-0 items-center gap-2 rounded-full px-4 text-[14px] transition-colors ${
                  filter === f ? "text-on-primary" : "text-text-muted hover:text-text-heading"
                }`}
              >
                {filter === f && (
                  <motion.span layoutId="work-filter" className="absolute inset-0 rounded-full bg-text-heading" transition={{ type: "spring", stiffness: 420, damping: 34 }} />
                )}
                <span className="relative">{f}</span>
                <span className={`relative text-[12px] tabular-nums ${filter === f ? "text-on-primary/60" : "text-text-subtle"}`}>{count(f)}</span>
              </button>
            ))}
          </div>
        </div>
      </Wrap>

      {/* 3D showcase: drag, swipe, use the arrows or press left/right */}
      <div
        className="relative mx-auto mt-6 w-full max-w-[1920px] md:mt-8"
        role="region"
        aria-roledescription="carousel"
        aria-label="Projects"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") move(1);
          if (e.key === "ArrowLeft") move(-1);
          if (e.key === "Enter") open(current);
        }}
      >
        <span aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 h-[70%] w-[60%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2F66F0]/15 blur-3xl" />
        <motion.div
          className="relative mx-auto aspect-[3/2] w-[min(86%,calc(max(180px,100svh_-_420px)*1.5))] cursor-grab active:cursor-grabbing sm:w-[min(70%,calc(max(180px,100svh_-_420px)*1.5))] lg:w-[min(62%,calc(max(180px,100svh_-_420px)*1.5))] xl:w-[min(58%,calc(max(180px,100svh_-_420px)*1.5))]"
          style={{ perspective: 1600, transformStyle: "preserve-3d" }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.18}
          onDragStart={() => {
            dragged.current = true;
          }}
          onDragEnd={(_, info) => {
            setTimeout(() => {
              dragged.current = false;
            }, 0);
            if (info.offset.x < -60 || info.velocity.x < -400) move(1);
            else if (info.offset.x > 60 || info.velocity.x > 400) move(-1);
          }}
        >
          {list.map((p, i) => {
            let offset = i - index;
            // wrap around so the nearest copy is used
            if (offset > list.length / 2) offset -= list.length;
            if (offset < -list.length / 2) offset += list.length;
            const pos = coverflow(offset, narrow);
            const isCurrent = offset === 0;
            return (
              <motion.button
                key={p.name}
                type="button"
                aria-label={isCurrent ? `Open ${p.name} details` : `Show ${p.name}`}
                tabIndex={isCurrent ? 0 : -1}
                onClick={() => {
                  if (dragged.current) return;
                  if (isCurrent) open(p);
                  else go(i);
                }}
                className="group absolute inset-0 overflow-hidden rounded-2xl bg-surface shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)]"
                initial={false}
                animate={{ x: pos.x, rotateY: pos.rotateY, scale: pos.scale, z: pos.z, opacity: pos.opacity }}
                transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 140, damping: 22 }}
                style={{ zIndex: pos.zIndex, pointerEvents: Math.abs(offset) > 2 ? "none" : "auto" }}
              >
                <img
                  src={p.image}
                  srcSet={`/projects/mobile/${p.image.split("/").pop()} 600w, ${p.image} 1024w`}
                  sizes="(min-width: 1024px) 50vw, 82vw"
                  alt={`${p.name}, ${p.kind}`}
                  width="1024"
                  height="683"
                  draggable={false}
                  loading={Math.abs(offset) <= 1 ? "eager" : "lazy"}
                  className="pointer-events-none h-full w-full select-none object-cover object-top"
                />
                {/* side cards are dimmed; the centre card invites a click */}
                <span
                  aria-hidden="true"
                  className={`absolute inset-0 bg-bg transition-opacity duration-500 ${isCurrent ? "opacity-0" : "opacity-40"}`}
                />
                {isCurrent && (
                  <span className="pointer-events-none absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-bg/85 px-4 py-2 text-[13px] text-text-heading opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                    View case <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                )}
              </motion.button>
            );
          })}
        </motion.div>
      </div>

      {/* Details of the centred project: one compact row so the images can be large */}
      <Wrap>
        <div className="mx-auto mt-5 grid max-w-[1400px] gap-4 md:mt-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.name}
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: EASE }}
              className="grid gap-x-10 gap-y-2 lg:grid-cols-[auto_minmax(0,1fr)] lg:items-center"
            >
              <div className="min-w-0">
                <p className="flex flex-wrap items-center gap-x-2.5 text-[12px] text-text-subtle">
                  <span className="font-mono tabular-nums text-text-heading">
                    {pad(index + 1)} <span className="text-text-subtle">/ {pad(list.length)}</span>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{current.industry}</span>
                </p>
                <h3 className="mt-1 whitespace-nowrap font-display text-[clamp(24px,2.1vw,32px)] font-medium leading-[1.05] tracking-[-0.03em] text-text-heading">
                  {current.name}
                </h3>
              </div>
              <div className="min-w-0 lg:border-l lg:border-border lg:pl-10">
                <p className="text-[14px] font-medium text-text-heading">{current.kind}</p>
                {firstSentence && <p className="mt-1 line-clamp-2 text-[14px] leading-relaxed text-text-muted">{firstSentence}.</p>}
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center gap-2.5">
            <button type="button" onClick={() => move(-1)} aria-label="Previous project" className={arrowBtn}>
              <ArrowLeft className="h-5 w-5" />
            </button>
            <button type="button" onClick={() => move(1)} aria-label="Next project" className={arrowBtn}>
              <ArrowRight className="h-5 w-5" />
            </button>
            <button type="button" onClick={() => open(current)} className={`${btnPrimary} ml-1 whitespace-nowrap`}>
              View case <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* progress: one segment per project, with a short hint */}
        <div className="mx-auto mt-4 flex max-w-[1400px] items-center gap-6">
          <div className="flex flex-1 gap-1.5" aria-hidden="true">
            {list.map((p, i) => (
              <button key={p.name} type="button" tabIndex={-1} onClick={() => go(i)} className="group relative h-6 flex-1">
                <span
                  className={`absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 rounded-full transition-colors duration-300 ${i === index ? "bg-text-heading" : "bg-border-strong group-hover:bg-text-subtle"}`}
                />
              </button>
            ))}
          </div>
          <p className="hidden shrink-0 text-[12px] text-text-subtle md:block">Drag, swipe or use arrow keys</p>
        </div>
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
// One clear sentence per service, written for readers without a technical background.
const services = [
  { slug: "web-development", name: "Websites & Web Apps", line: "Fast, secure websites and online tools built around how your business works.", icon: AppWindow },
  { slug: "mobile-development", name: "Mobile Apps", line: "One app for iPhone and Android that your customers will enjoy using.", icon: Smartphone },
  { slug: "saas-development", name: "Subscription Software", line: "Software your customers sign up for and pay for every month.", icon: Layers },
  { slug: "ai-solutions", name: "AI & Automation", line: "Smart assistants that take repetitive work off your team's hands.", icon: BrainCircuit },
  { slug: "cloud-solutions", name: "Cloud & Hosting", line: "Keeping your product online, secure and fast, around the clock.", icon: Cloud },
  { slug: "startup-mvp", name: "Your First Product", line: "A working first version of your idea, ready to test with real customers.", icon: Rocket },
];
type ServiceItem = (typeof services)[number];

function ServiceRow({ s, i }: { s: ServiceItem; i: number }) {
  const Icon = s.icon;
  return (
    <motion.li {...reveal} transition={{ ...reveal.transition, delay: i * 0.05 }} className="border-b border-border">
      <Link
        to="/services/$slug"
        params={{ slug: s.slug }}
        onClick={() => trackGAEvent("service_click", { button_text: s.name, page: `/services/${s.slug}` })}
        className="group relative grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-3 py-8 md:grid-cols-[72px_minmax(0,1.1fr)_minmax(0,1fr)_auto] md:gap-x-10 md:py-10"
      >
        {/* soft wash that sweeps in on hover */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 -left-5 -right-5 origin-left scale-x-0 rounded-2xl bg-gradient-to-r from-surface/80 to-transparent transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 md:-left-8 md:-right-8"
        />

        <span className="relative hidden font-mono text-[13px] tabular-nums text-text-subtle md:block">{pad(i + 1)}</span>

        <span className="relative col-start-1 row-start-1 flex items-center gap-4 md:col-start-2">
          <Icon className="h-6 w-6 shrink-0 text-text-subtle transition-colors duration-500 group-hover:text-text-heading md:h-7 md:w-7" strokeWidth={1.4} />
          <span className="font-display text-[clamp(22px,2.5vw,35px)] font-medium leading-[1.05] tracking-[-0.03em] text-text-heading transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2">
            {s.name}
          </span>
        </span>

        <span className="relative col-span-2 col-start-1 row-start-2 max-w-[440px] text-[16px] leading-relaxed text-text-muted transition-colors duration-500 group-hover:text-text md:col-span-1 md:col-start-3 md:row-start-1">
          {s.line}
        </span>

        <span className="relative col-start-2 row-start-1 flex h-12 w-12 items-center justify-center rounded-full border border-border-strong text-text-heading transition-[background-color,border-color,color,transform] duration-500 group-hover:border-text-heading group-hover:bg-text-heading group-hover:text-on-primary md:col-start-4 md:h-14 md:w-14">
          <ArrowUpRight className="h-5 w-5 transition-transform duration-500 group-hover:rotate-45" />
        </span>
      </Link>
    </motion.li>
  );
}

export function Services() {
  return (
    <Section id="services">
      <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-end lg:gap-20">
        <div>
          <Eyebrow>What we do</Eyebrow>
          <RevealTitle text="What we can *build for you.*" className={`mt-6 ${titleCls}`} />
        </div>
        <motion.p {...reveal} className="max-w-[440px] text-base leading-relaxed text-text-muted lg:justify-self-end">
          Everything you need to plan, build and run your software, with one team from start to finish.
        </motion.p>
      </div>

      <ul className="mt-14 border-t border-border-strong md:mt-20">
        {services.map((s, i) => (
          <ServiceRow key={s.slug} s={s} i={i} />
        ))}
      </ul>

      <motion.div {...reveal} className="mt-12 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between md:mt-14">
        <p className="text-[16px] text-text-muted">Not sure which service you need? We will help you choose.</p>
        <a href="#contact" onClick={(e) => scrollToContact(e, "Services not sure")} className={`${btnSecondary} self-start sm:self-auto`}>
          Talk to us <ArrowRight className="h-4 w-4" />
        </a>
      </motion.div>
    </Section>
  );
}

/* ---------- INDUSTRIES ---------- */
// Plain-language summary per industry. `work` lists only real projects we have shipped in or next to it.
const industries = [
  { slug: "saas", name: "SaaS", icon: Cpu, line: "Online software that businesses subscribe to.", examples: ["Sign-up and monthly billing", "Customer dashboards", "Team accounts and roles"], work: ["Cortex Mesh", "Synthwave"] },
  { slug: "ecommerce", name: "E-commerce", icon: ShoppingBag, line: "Online shops that are quick and easy to buy from.", examples: ["Online stores", "Wholesale ordering", "Subscription boxes"], work: ["EduCart"] },
  { slug: "education", name: "Education", icon: GraduationCap, line: "Tools that help people learn and teach.", examples: ["Online courses", "Practice tests and interviews", "Student portals"], work: ["MockAI"] },
  { slug: "fintech", name: "FinTech", icon: Landmark, line: "Money apps that people can trust.", examples: ["Payments and invoicing", "Digital wallets", "Billing for online services"], work: ["NeuralPay"] },
  { slug: "hospitality", name: "Hospitality", icon: UtensilsCrossed, line: "Ordering and booking for restaurants, cafes and hotels.", examples: ["Online ordering", "Table and room booking", "Loyalty rewards"], work: ["FrameGrill Hub", "Oh My Fries"] },
  { slug: "retail", name: "Retail", icon: Store, line: "Keep stock, sales and stores in sync.", examples: ["Stock tracking", "Sales dashboards", "Multi-store management"], work: ["ApexInventory Hub"] },
  { slug: "logistics", name: "Logistics", icon: Truck, line: "Know where every order is, from warehouse to door.", examples: ["Warehouse stock", "Order and delivery tracking", "Driver apps"], work: ["ApexInventory Hub"] },
  { slug: "real-estate", name: "Real Estate", icon: Building2, line: "Show, sell and manage property online.", examples: ["Property listings", "Project and site management", "Tenant portals"], work: ["EdilVista"] },
  { slug: "healthcare", name: "Healthcare", icon: HeartPulse, line: "Simple, private tools for clinics and patients.", examples: ["Appointment booking", "Patient records", "Online consultations"], work: [] },
  { slug: "startups", name: "Startups", icon: Rocket, line: "Turn an idea into a working product, fast.", examples: ["A first version to test", "Demos for investors", "Features as you grow"], work: [] },
  { slug: "professional-services", name: "Professional Services", icon: Briefcase, line: "Less paperwork for firms and agencies.", examples: ["Client portals", "Bookings and invoices", "Document handling"], work: [] },
  { slug: "nonprofits", name: "Nonprofits", icon: HeartHandshake, line: "Make giving and volunteering easy.", examples: ["Online donations", "Volunteer sign-up", "Impact reports"], work: [] },
];

export function Industries() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const current = industries[active];
  const CurrentIcon = current.icon;
  const projectsHere = current.work.map((n) => work.find((w) => w.name === n)).filter((w): w is WorkItem => Boolean(w));

  const pick = (i: number) => {
    setActive(i);
    trackGAEvent("industry_click", { button_text: `Pick ${industries[i].name}` });
  };

  const toWork = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = document.getElementById("work");
    if (!el) return;
    e.preventDefault();
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 76, behavior: "smooth" });
  };

  return (
    <Section id="industries">
      <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-end lg:gap-20">
        <div>
          <Eyebrow>Industries</Eyebrow>
          <RevealTitle text="Built for the businesses *we know.*" className={`mt-6 max-w-[900px] ${titleCls}`} />
        </div>
        <motion.p {...reveal} className="max-w-[440px] text-base leading-relaxed text-text-muted lg:justify-self-end">
          Pick your industry to see what we can build for you.
        </motion.p>
      </div>

      {/* Industry picker: wraps on desktop, scrolls sideways on phones */}
      <motion.div
        {...reveal}
        role="tablist"
        aria-label="Industries"
        className="-mx-5 mt-12 flex gap-2 overflow-x-auto px-5 pb-2 md:mx-0 md:mt-16 md:flex-wrap md:px-0"
      >
        {industries.map((ind, i) => {
          const Icon = ind.icon;
          const on = i === active;
          return (
            <button
              key={ind.slug}
              type="button"
              role="tab"
              aria-selected={on}
              aria-controls="industry-panel"
              onClick={() => pick(i)}
              className={`relative inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border px-4 text-[15px] transition-colors duration-300 ${
                on ? "border-transparent text-on-primary" : "border-border-strong text-text-muted hover:border-text-subtle hover:text-text-heading"
              }`}
            >
              {on && <motion.span layoutId="industry-pill" className="absolute inset-0 rounded-full bg-text-heading" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
              <Icon className="relative h-4 w-4" strokeWidth={1.6} />
              <span className="relative whitespace-nowrap">{ind.name}</span>
            </button>
          );
        })}
      </motion.div>

      {/* The chosen industry */}
      <div id="industry-panel" role="tabpanel" aria-live="polite" className="mt-10 border-t border-border-strong pt-10 md:mt-12 md:pt-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.slug}
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-16 xl:gap-24"
          >
            <div className="flex flex-col">
              <div className="flex items-center gap-4">
                <span className="flex h-14 w-14 items-center justify-center rounded-full border border-border-strong">
                  <CurrentIcon className="h-6 w-6 text-text-heading" strokeWidth={1.5} />
                </span>
                <span className="font-mono text-[12px] tabular-nums text-text-subtle">
                  {pad(active + 1)} / {pad(industries.length)}
                </span>
              </div>
              <h3 className="mt-7 font-display text-[clamp(29px,3.3vw,42px)] font-medium leading-[1.02] tracking-[-0.03em] text-text-heading">{current.name}</h3>
              <p className="mt-3 max-w-[460px] text-[17px] leading-relaxed text-text">{current.line}</p>

              <p className="mt-9 text-[12px] font-medium uppercase tracking-[0.2em] text-text-subtle">We can build</p>
              <ul className="mt-3 border-t border-border">
                {current.examples.map((ex) => (
                  <li key={ex} className="flex items-center gap-3 border-b border-border py-3.5 text-[16px] text-text-heading">
                    <Check className="h-4 w-4 shrink-0 text-text-subtle" strokeWidth={2} />
                    {ex}
                  </li>
                ))}
              </ul>

              <Link
                to="/industries/$slug"
                params={{ slug: current.slug }}
                onClick={() => trackGAEvent("industry_click", { button_text: current.name, page: `/industries/${current.slug}` })}
                className={`${btnSecondary} mt-9 self-start`}
              >
                More about {current.name} <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Real projects in this industry, or an honest note when there are none yet */}
            <div>
              {projectsHere.length > 0 ? (
                <>
                  <p className="text-[12px] font-medium uppercase tracking-[0.2em] text-text-subtle">
                    {projectsHere.length > 1 ? "Projects we have shipped here" : "A project we have shipped here"}
                  </p>
                  <ul className={`mt-4 grid gap-6 ${projectsHere.length > 1 ? "sm:grid-cols-2" : ""}`}>
                    {projectsHere.map((p) => (
                      <li key={p.name}>
                        <a href="#work" onClick={toWork} className="group block">
                          <span className="block overflow-hidden rounded-xl bg-surface">
                            <img
                              src={p.image}
                              alt={`${p.name}, ${p.kind}`}
                              width="1024"
                              height="683"
                              loading="lazy"
                              className="aspect-[3/2] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                            />
                          </span>
                          <span className="mt-4 flex items-baseline justify-between gap-3">
                            <span className="font-display text-[18px] font-medium tracking-[-0.02em] text-text-heading">{p.name}</span>
                            <ArrowUpRight className="h-4 w-4 shrink-0 text-text-subtle transition-[color,transform] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-text-heading" />
                          </span>
                          <span className="mt-1 block text-[14px] text-text-muted">{p.kind}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <div className="flex h-full flex-col justify-center border-l border-border pl-8 lg:pl-12">
                  <p className="font-display text-[clamp(21px,2vw,26px)] font-medium leading-[1.2] tracking-[-0.02em] text-text-heading">
                    No {current.name.toLowerCase()} project in our portfolio yet. <span className="text-text-muted">The same building blocks still apply.</span>
                  </p>
                  <p className="mt-4 max-w-[440px] text-[16px] leading-relaxed text-text-muted">
                    Tell us how your business works today and we will suggest a simple plan, free of charge.
                  </p>
                  <a href="#contact" onClick={(e) => scrollToContact(e, `Industry ${current.name}`)} className={`${btnPrimary} mt-8 self-start`}>
                    Tell us about your business <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </Section>
  );
}

/* ---------- HOW WE WORK ---------- */
// Plain-language version of the process on the Reliability page.
const processSteps = [
  { title: "Understand", icon: MessagesSquare, text: "We learn how your business works and agree on what success looks like.", gets: "A free consultation" },
  { title: "Plan", icon: ClipboardList, text: "We map out what to build, how long it will take and what it will cost, before any work starts.", gets: "A clear scope, timeline and quote" },
  { title: "Build", icon: Hammer, text: "We build in two-week rounds, so you see real progress and can give feedback as we go.", gets: "Regular updates you can try yourself" },
  { title: "Launch", icon: Rocket, text: "We test everything carefully and release it live without disrupting your business.", gets: "A live product, tested and monitored" },
  { title: "Support", icon: LifeBuoy, text: "We stay on after launch to fix, improve and grow your product with you.", gets: "Ongoing help whenever you need it" },
];
const STEP_MS = 6000;

export function HowWeWork() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const [userPicked, setUserPicked] = useState(false);
  const playing = inView && !paused && !userPicked && !reduce;
  const current = processSteps[step];
  const Icon = current.icon;

  // Play through the steps on their own until the visitor picks one
  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => setStep((s) => (s + 1) % processSteps.length), STEP_MS);
    return () => clearTimeout(t);
  }, [playing, step]);

  // Keep the active step visible in the rail on phones (sideways scroll only)
  const railRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const rail = railRef.current;
    const tab = rail?.children[step] as HTMLElement | undefined;
    if (!rail || !tab || rail.scrollWidth <= rail.clientWidth) return;
    rail.scrollTo({ left: tab.offsetLeft - 20, behavior: reduce ? "auto" : "smooth" });
  }, [step, reduce]);

  const pick = (i: number) => {
    setUserPicked(true);
    setStep((i + processSteps.length) % processSteps.length);
  };

  return (
    <Section id="process">
      <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-end lg:gap-20">
        <div>
          <Eyebrow>How we work</Eyebrow>
          <RevealTitle text="Five steps, *no surprises.*" className={`mt-6 ${titleCls}`} />
        </div>
        <motion.p {...reveal} className="max-w-[440px] text-base leading-relaxed text-text-muted lg:justify-self-end">
          The same clear path on every project, so you always know what happens next.
        </motion.p>
      </div>

      <div ref={ref} className="mt-14 md:mt-20" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        {/* Step rail: each segment fills while that step is showing */}
        <div ref={railRef} role="tablist" aria-label="Steps" className="relative -mx-5 flex [scrollbar-width:none] gap-3 overflow-x-auto px-5 pb-1 md:mx-0 md:grid md:grid-cols-5 md:gap-4 md:overflow-visible md:px-0">
          {processSteps.map((s, i) => {
            const on = i === step;
            const done = i < step;
            return (
              <button
                key={s.title}
                type="button"
                role="tab"
                aria-selected={on}
                aria-controls="process-panel"
                onClick={() => pick(i)}
                className="group min-w-[132px] shrink-0 text-left md:min-w-0"
              >
                <span className="relative block h-[3px] overflow-hidden rounded-full bg-border-strong">
                  {on ? (
                    <motion.span
                      key={`${step}-${playing}`}
                      className="absolute inset-y-0 left-0 rounded-full bg-text-heading"
                      initial={{ width: playing ? "0%" : "100%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: playing ? STEP_MS / 1000 : 0, ease: "linear" }}
                    />
                  ) : (
                    <span className={`absolute inset-0 rounded-full transition-colors duration-300 ${done ? "bg-text-subtle" : "bg-transparent group-hover:bg-text-subtle/40"}`} />
                  )}
                </span>
                <span className="mt-4 flex items-baseline gap-2.5">
                  <span className={`font-mono text-[12px] tabular-nums transition-colors ${on ? "text-text-heading" : "text-text-subtle"}`}>{pad(i + 1)}</span>
                  <span
                    className={`font-display text-[17px] font-medium tracking-[-0.02em] transition-colors md:text-[18px] xl:text-[20px] ${
                      on ? "text-text-heading" : "text-text-muted group-hover:text-text-heading"
                    }`}
                  >
                    {s.title}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* The step being shown */}
        <div id="process-panel" role="tabpanel" aria-live="polite" className="mt-12 md:mt-16">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="grid items-center gap-10 md:grid-cols-[auto_minmax(0,1fr)] md:gap-14 lg:gap-24"
            >
              {/* Big number with the step icon */}
              <div className="relative flex items-center gap-6 md:block md:w-[230px] lg:w-[290px]">
                <span
                  aria-hidden="true"
                  className="font-display text-[96px] font-medium leading-[0.8] tracking-[-0.06em] text-transparent [-webkit-text-stroke:1.5px_var(--color-border-strong)] md:text-[180px] lg:text-[220px]"
                >
                  {pad(step + 1)}
                </span>
                <span className="flex h-16 w-16 items-center justify-center rounded-full border border-border-strong bg-bg md:absolute md:-bottom-4 md:-right-4 md:h-20 md:w-20">
                  <Icon className="h-7 w-7 text-text-heading md:h-8 md:w-8" strokeWidth={1.4} />
                </span>
              </div>

              <div className="max-w-[640px]">
                <p className="font-mono text-[13px] tabular-nums text-text-subtle">
                  Step {step + 1} of {processSteps.length}
                </p>
                <h3 className="mt-3 font-display text-[clamp(31px,3.4vw,48px)] font-medium leading-[1] tracking-[-0.03em] text-text-heading">{current.title}</h3>
                <p className="mt-5 text-[17px] leading-relaxed text-text md:text-[18px]">{current.text}</p>
                <p className="mt-8 flex items-center gap-3 border-t border-border pt-6 text-[16px] text-text-heading">
                  <span className="text-[12px] font-medium uppercase tracking-[0.2em] text-text-subtle">You get</span>
                  <Check className="h-4 w-4 shrink-0" strokeWidth={2} />
                  {current.gets}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-10 flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => pick(step - 1)}
              aria-label="Previous step"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-border-strong text-text-heading transition-[background-color,transform] duration-200 hover:bg-surface active:scale-95"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => pick(step + 1)}
              aria-label="Next step"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-border-strong text-text-heading transition-[background-color,transform] duration-200 hover:bg-surface active:scale-95"
            >
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Step one starts here */}
      <motion.div
        {...reveal}
        className="mt-16 flex flex-col gap-6 border-t border-border-strong pt-10 sm:flex-row sm:items-center sm:justify-between md:mt-20"
      >
        <div>
          <p className="font-display text-[22px] font-medium leading-tight tracking-[-0.02em] text-text-heading md:text-[28px]">Ready for step one?</p>
          <p className="mt-2 text-[15px] text-text-muted">Tell us what you are building. The first consultation is free.</p>
        </div>
        <a href="#contact" onClick={(e) => scrollToContact(e, "Process step one")} className={`${btnPrimary} shrink-0`}>
          Start a project <ArrowRight className="h-4 w-4" />
        </a>
      </motion.div>
    </Section>
  );
}

/* ---------- TEAM ---------- */
type TeamLink = { label: "LinkedIn" | "GitHub" | "Portfolio"; href: string };
const team: { name: string; role: string; image: string; transform: string; objectPosition: string; links: TeamLink[] }[] = [
  {
    name: "Syed Asjad Abbas",
    role: "CEO & Founder",
    image: imgAsjad,
    transform: "scale(1.3) translateY(10%)",
    objectPosition: "center top",
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/syed-asjad-abbas/" },
      { label: "GitHub", href: "https://github.com/syedasjadabbas" },
      { label: "Portfolio", href: "https://www.syedasjadabbas.dev/" },
    ],
  },
  {
    name: "Rana Asad ur Rahman",
    role: "Co-Founder & Full Stack Developer",
    image: imgAsad,
    transform: "none",
    objectPosition: "center top",
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/rana-asad-ur-rahman-0a2457339/" },
      { label: "GitHub", href: "https://github.com/asad-rana306" },
      { label: "Portfolio", href: "https://www.ranaasad.dev/" },
    ],
  },
  {
    name: "Ahsan Rashid",
    role: "AI Automation Engineer",
    image: imgAhsan,
    transform: "none",
    objectPosition: "center top",
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/ahsan-rashid-niazi/" },
      { label: "GitHub", href: "https://github.com/ahsanakn1041" },
    ],
  },
  {
    name: "Hassan Kazmi",
    role: "Managing Partner · Data & Intelligence Lead",
    image: imgHassan,
    transform: "none",
    objectPosition: "center top",
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/hassan-kazmi-544892340/" },
      { label: "GitHub", href: "https://github.com/hassanaleee" },
    ],
  },
];

const teamLinkIcon = { LinkedIn: Linkedin, GitHub: Github, Portfolio: Globe } as const;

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
            <HoverTilt className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-surface ring-1 ring-border transition-[box-shadow] duration-500 group-hover:shadow-[0_30px_60px_-20px_rgba(47,102,240,0.45)] group-hover:ring-border-strong">
              <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.06]">
                <img
                  src={m.image}
                  alt={`Portrait of ${m.name}`}
                  loading="lazy"
                  decoding="async"
                  width="400"
                  height="500"
                  style={{ transform: m.transform, objectPosition: m.objectPosition }}
                  className="h-full w-full object-cover"
                />
              </div>
              {/* soft light sweep and bottom shade on hover */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full bg-[linear-gradient(110deg,transparent_30%,rgba(255,255,255,0.18)_50%,transparent_70%)] transition-transform duration-1000 ease-out group-hover:translate-x-full"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-bg/70 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />
            </HoverTilt>
            <h3 className="mt-6 font-display font-medium tracking-[-0.03em] text-[20px] leading-tight text-text-heading sm:text-[22px] md:text-[26px]">{m.name}</h3>
            <p className="mt-2 text-sm leading-relaxed text-text-muted">{m.role}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {m.links.map((l) => {
                const Icon = teamLinkIcon[l.label];
                return (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${m.name} on ${l.label}`}
                      onClick={() => trackGAEvent(l.label === "LinkedIn" ? "linkedin_click" : "contact_click", { button_text: `${m.name} ${l.label}` })}
                      title={l.label}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-border-strong text-text-muted transition-[color,background-color,border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-text-heading hover:bg-text-heading hover:text-on-primary"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  </li>
                );
              })}
            </ul>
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
  { to: "/faq", title: "FAQ", desc: "Timelines, technologies, support and how to get started." },
] as const;

export function MorePages() {
  return (
    <Section id="more">
      <div className="mb-14 md:mb-20">
        <Eyebrow>Get to know us</Eyebrow>
        <RevealTitle text="More about *Zeploy.*" className={`mt-6 ${titleCls}`} />
      </div>
      <div className="grid border-t border-border md:grid-cols-3">
        {morePages.map((m, i) => (
          <motion.div key={m.to} {...reveal} transition={{ ...reveal.transition, delay: (i % 2) * 0.08 }} className={`border-b border-border md:px-8 md:first:pl-0 md:last:pr-0 ${i < morePages.length - 1 ? "md:border-r" : ""}`}>
            <Link
              to={m.to}
              onClick={() => trackGAEvent("page_link_click", { button_text: m.title, page: m.to })}
              className="group flex items-start justify-between gap-6 py-10"
            >
              <span>
                <span className="block font-display text-[26px] font-medium leading-tight tracking-[-0.03em] text-text-heading transition-transform duration-500 group-hover:translate-x-2 md:text-[34px]">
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
const topics = ["General inquiry", "Website or web app", "Mobile app", "SaaS product", "AI & automation", "Hosting & cloud", "First version (MVP)"];
const budgets = ["Not sure yet", "Under $5k", "$5k to $15k", "$15k to $50k", "$50k+"];
const dialCodes = [
  ["+92", "PK"],
  ["+1", "US"],
  ["+44", "UK"],
  ["+971", "AE"],
  ["+966", "SA"],
  ["+61", "AU"],
  ["+49", "DE"],
] as const;

const contactField =
  "h-12 w-full rounded-lg border border-border bg-surface/70 px-4 text-[15px] text-text-heading placeholder:text-text-subtle/70 transition-colors hover:border-border-strong focus:border-text-subtle focus:bg-surface focus:outline-none focus:ring-0";
const contactLabel = "mb-2 block text-[13px] font-medium text-text-muted";

function SelectField({ id, value, onChange, children, className = "" }: { id: string; value: string; onChange: (v: string) => void; children: React.ReactNode; className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className={`${contactField} cursor-pointer appearance-none pr-10`}>
        {children}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-subtle" />
    </div>
  );
}

const contactLinks = [
  { label: EMAIL, href: `mailto:${EMAIL}`, Icon: Mail, event: "email_click" },
  { label: "WhatsApp us", href: WHATSAPP, Icon: MessageCircle, event: "whatsapp_click" },
  { label: "zeploy-tech", href: "https://www.linkedin.com/company/zeploy-tech/", Icon: Linkedin, event: "linkedin_click" },
  { label: "@zeploy.tech", href: "https://www.instagram.com/zeploy.tech/", Icon: Instagram, event: "instagram_click" },
];

// Small glass notes floating around Zee; each repeats something stated elsewhere on the site.
const contactChips = [
  { Icon: Clock, title: "Replies in under 2 hours", pos: "left-0 top-[8%]", delay: 0 },
  { Icon: Sparkles, title: "Free first consultation", pos: "right-0 top-[40%]", delay: 1.2 },
  { Icon: Rocket, title: "50+ products shipped", pos: "left-0 bottom-[10%]", delay: 2.4 },
];

export function Contact({ projectType = "", title = "Let's talk about *your next product.*" }: { projectType?: string; title?: string }) {
  const reduce = useReducedMotion();
  const topicChoices = projectType && !topics.includes(projectType) ? [projectType, ...topics] : topics;
  const empty = { firstName: "", lastName: "", email: "", dial: "+92", phone: "", type: projectType || "General inquiry", budget: "Not sure yet", message: "", consent: false };
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [sentTo, setSentTo] = useState({ name: "", email: "" });
  const set = <K extends keyof typeof empty>(k: K, v: (typeof empty)[K]) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    const name = `${form.firstName} ${form.lastName}`.trim();
    try {
      const response = await fetch("https://formspree.io/f/mykavaol", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name,
          email: form.email,
          phone: form.phone ? `${form.dial} ${form.phone}` : "",
          type: form.type,
          budget: form.budget,
          message: form.message,
          consent: form.consent ? "yes" : "no",
        }),
      });
      if (response.ok) {
        setStatus("success");
        setSentTo({ name: form.firstName, email: form.email });
        trackGAEvent("form_submit", { button_text: "Send message", budget: form.budget, project_type: form.type, page: window.location.pathname });
        setForm(empty);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <Section id="contact" className="md:py-32">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-14 xl:gap-20">
        {/* Left: invitation panel with Zee */}
        <motion.div
          {...reveal}
          className="relative flex flex-col overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-[#152a55] via-surface to-bg p-7 sm:p-9 lg:min-h-[680px] xl:p-11"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-40 [background-image:linear-gradient(var(--color-border)_1px,transparent_1px),linear-gradient(90deg,var(--color-border)_1px,transparent_1px)] [background-size:44px_44px] [mask-image:radial-gradient(ellipse_at_70%_70%,black,transparent_70%)]"
          />
          <span aria-hidden="true" className="pointer-events-none absolute -bottom-24 right-[-10%] h-[70%] w-[80%] rounded-full bg-[#2F66F0]/25 blur-3xl" />

          <div className="relative">
            <RevealTitle text={title} className="font-display text-[clamp(28px,2.8vw,42px)] font-medium leading-[1.05] tracking-[-0.03em] text-text-heading" />
            <p className="mt-5 max-w-[400px] text-[15px] leading-relaxed text-text-muted">
              Whether you have a clear brief or just an idea, tell us about it. A real person from the team will reply and set up a free consultation.
            </p>
          </div>

          {/* Zee with floating notes */}
          <div className="relative mx-auto mt-8 w-full max-w-[460px] flex-1 lg:mt-4">
            <img
              src="/zee-bot-full.webp"
              alt="Zee, the Zeploy assistant, waving hello"
              width="400"
              height="680"
              loading="lazy"
              draggable={false}
              className="mx-auto block w-[58%] select-none drop-shadow-[0_30px_40px_rgba(47,102,240,0.35)] sm:w-[52%]"
            />
            {contactChips.map(({ Icon, title: t, pos, delay }) => (
              <motion.div
                key={t}
                aria-hidden="true"
                className={`absolute ${pos} hidden items-center gap-2.5 rounded-xl sm:flex border border-white/10 bg-white/[0.06] px-3.5 py-2.5 shadow-[0_12px_30px_-12px_rgba(0,0,0,0.7)] backdrop-blur-md`}
                {...(reduce ? {} : { animate: { y: [0, -8, 0] }, transition: { duration: 5, repeat: Infinity, ease: "easeInOut", delay } })}
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#2F66F0]/25 text-[#BBD0FF]">
                  <Icon className="h-3.5 w-3.5" />
                </span>
                <span className="whitespace-nowrap text-[12.5px] font-medium text-text-heading">{t}</span>
              </motion.div>
            ))}
          </div>

          {/* Direct contact */}
          <ul className="relative mt-8 flex flex-wrap gap-2.5">
            {contactLinks.map(({ label, href, Icon, event }) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  onClick={() => trackGAEvent(event, { button_text: `Contact ${label}` })}
                  className="inline-flex h-11 items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.05] px-4 text-[14px] text-text transition-colors hover:border-white/25 hover:bg-white/[0.09] hover:text-text-heading"
                >
                  <Icon className="h-4 w-4 text-text-muted" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Right: the form */}
        <motion.div {...reveal} className="flex flex-col justify-center">
          {status === "success" ? (
            <div role="status" aria-live="polite" className="flex flex-col items-start py-10">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-text-heading text-on-primary">
                <Check className="h-6 w-6" strokeWidth={2.5} />
              </span>
              <p className="mt-8 font-display text-[31px] font-medium leading-tight tracking-[-0.03em] text-text-heading md:text-[38px]">
                Thank you{sentTo.name ? `, ${sentTo.name}` : ""}.
              </p>
              <p className="mt-4 max-w-[440px] text-[16px] leading-relaxed text-text-muted">
                Your message has been sent. We will reply to <span className="text-text-heading">{sentTo.email}</span> to arrange a free consultation.
              </p>
              <button type="button" onClick={() => setStatus("idle")} className={`${btnSecondary} mt-10`}>
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid gap-5">
              <div>
                <span className={contactLabel}>Full name</span>
                <div className="grid gap-3 sm:grid-cols-2">
                  <label>
                    <span className="sr-only">First name</span>
                    <input required value={form.firstName} onChange={(e) => set("firstName", e.target.value)} autoComplete="given-name" placeholder="First name" className={contactField} />
                  </label>
                  <label>
                    <span className="sr-only">Last name</span>
                    <input value={form.lastName} onChange={(e) => set("lastName", e.target.value)} autoComplete="family-name" placeholder="Last name" className={contactField} />
                  </label>
                </div>
              </div>

              <label className="block">
                <span className={contactLabel}>Email address</span>
                <input required type="email" value={form.email} onChange={(e) => set("email", e.target.value)} autoComplete="email" placeholder="you@company.com" className={contactField} />
              </label>

              <div>
                <label htmlFor="contact-phone" className={contactLabel}>
                  Phone number <span className="font-normal text-text-subtle">(optional)</span>
                </label>
                <div className="flex gap-3">
                  <SelectField id="contact-dial" value={form.dial} onChange={(v) => set("dial", v)} className="w-[124px] shrink-0">
                    {dialCodes.map(([code, cc]) => (
                      <option key={code} value={code}>
                        {code} {cc}
                      </option>
                    ))}
                  </SelectField>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => set("phone", e.target.value)}
                    autoComplete="tel-national"
                    placeholder="Phone"
                    className={contactField}
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 sm:gap-3">
                <div>
                  <label htmlFor="contact-topic" className={contactLabel}>Topic</label>
                  <SelectField id="contact-topic" value={form.type} onChange={(v) => set("type", v)}>
                    {topicChoices.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </SelectField>
                </div>
                <div>
                  <label htmlFor="contact-budget" className={contactLabel}>Rough budget</label>
                  <SelectField id="contact-budget" value={form.budget} onChange={(v) => set("budget", v)}>
                    {budgets.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </SelectField>
                </div>
              </div>

              <label className="block">
                <span className={contactLabel}>Message</span>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => set("message", e.target.value)}
                  placeholder="Tell us what you would like to build and what problem it should solve."
                  className={`${contactField} h-auto resize-none py-3.5`}
                />
              </label>

              <label className="flex cursor-pointer items-start gap-3 text-[14px] text-text-muted">
                <input
                  type="checkbox"
                  required
                  checked={form.consent}
                  onChange={(e) => set("consent", e.target.checked)}
                  className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border-border-strong bg-surface accent-[#F4EFE4]"
                />
                I agree to be contacted about this enquiry.
              </label>

              {status === "error" && (
                <p role="alert" className="rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-text-heading">
                  The message could not be sent. Please try again, or email us at {EMAIL}.
                </p>
              )}

              <div className="flex justify-end pt-1">
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="group inline-flex h-12 items-center gap-3 rounded-full bg-primary pl-6 pr-1.5 text-[15px] font-medium text-on-primary transition-[background-color,box-shadow] duration-300 hover:bg-primary-hover hover:shadow-[0_8px_24px_-8px_rgba(244,239,228,0.45)] disabled:opacity-60"
                >
                  {status === "loading" ? "Sending…" : "Send message"}
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-bg text-text-heading transition-transform duration-300 group-hover:rotate-45">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </Section>
  );
}

/* ---------- FOOTER ---------- */
const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/zeploy-tech/", event: "linkedin_click", Icon: Linkedin },
  { label: "Instagram", href: "https://www.instagram.com/zeploy.tech/", event: "instagram_click", Icon: Instagram },
  { label: "Facebook", href: "https://www.facebook.com/zeploytech", event: "facebook_click", Icon: Facebook },
];

const footerSections = [
  { id: "work", label: "Work" },
  { id: "services", label: "Services" },
  { id: "process", label: "Process" },
  { id: "team", label: "Team" },
  { id: "contact", label: "Contact" },
];

const footerHeading = "text-[12px] font-medium uppercase tracking-[0.2em] text-text-subtle";
const footerLink = "inline-flex min-h-[36px] items-center text-[15px] text-text-muted transition-colors hover:text-text-heading";

export function Footer() {
  const navigate = useNavigate();

  // Scroll to a homepage section, going to the homepage first when needed.
  const goToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const scroll = () => {
      const target = () => {
        const el = document.getElementById(id);
        return el ? el.getBoundingClientRect().top + window.scrollY - (id === "top" ? 0 : 76) : null;
      };
      const top = target();
      if (top === null) return;
      window.scrollTo({ top, behavior: "smooth" });
      // Images loading during the scroll can shift the page; correct once it settles.
      setTimeout(() => {
        const t = target();
        if (t !== null && Math.abs(t - window.scrollY) > 4) window.scrollTo({ top: t, behavior: "smooth" });
      }, 900);
    };
    if (document.getElementById(id)) return scroll();
    if (id === "top") navigate({ to: "/" });
    else navigate({ to: "/", hash: id });
  };

  return (
    <footer className="overflow-hidden border-t border-border">
      {/* Call to action */}
      <Wrap className="py-20 md:py-28">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <p className={footerHeading}>Have a project in mind?</p>
            <a
              href={`mailto:${EMAIL}`}
              onClick={() => trackGAEvent("contact_click", { button_text: "Footer email" })}
              className="group mt-6 inline-flex max-w-full items-center gap-4 font-display text-[26px] font-medium leading-tight tracking-[-0.03em] text-text-heading sm:text-[38px] lg:text-[52px] xl:text-[62px]"
            >
              <span className="truncate bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_2px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-500 group-hover:bg-[length:100%_2px]">
                {EMAIL}
              </span>
              <ArrowUpRight className="h-8 w-8 shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 lg:h-12 lg:w-12" />
            </a>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <a href="#contact" onClick={(e) => goToSection(e, "contact")} className={btnPrimary}>
              Start a project <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackGAEvent("whatsapp_click", { button_text: "Footer WhatsApp" })}
              className={btnSecondary}
            >
              WhatsApp us
            </a>
          </div>
        </div>
      </Wrap>

      {/* One simple row: brand, a few key links, socials */}
      <div className="border-t border-border">
        <Wrap className="flex flex-col gap-8 py-12 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
          <a href="/" onClick={(e) => goToSection(e, "top")} className="inline-flex shrink-0 items-center gap-3" aria-label="Zeploy Tech home">
            <img src="/logo-mark.webp" alt="" width="36" height="36" className="h-9 w-9 rounded-lg" />
            <span className="font-display text-[18px] tracking-[-0.02em] text-text-heading">
              <span className="font-semibold">Zeploy</span> <span className="text-text-muted">Tech</span>
            </span>
          </a>

          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-8 gap-y-2">
              {footerSections.map((l) => (
                <li key={l.id}>
                  <a href={`/#${l.id}`} onClick={(e) => goToSection(e, l.id)} className={footerLink}>
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <Link to="/faq" className={footerLink}>
                  FAQ
                </Link>
              </li>
            </ul>
          </nav>

          <div className="flex gap-2">
            {socials.map(({ label, href, event, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                onClick={() => trackGAEvent(event, { button_text: `${label} Footer` })}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border-strong text-text-muted transition-colors hover:border-text-subtle hover:text-text-heading"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </Wrap>
      </div>

      {/* Wordmark */}
      <Wrap>
        <motion.p
          aria-hidden="true"
          initial={{ y: "35%", opacity: 0 }}
          whileInView={{ y: "0%", opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: EASE }}
          className="-mb-[0.12em] select-none bg-gradient-to-b from-text-heading via-text-heading/70 to-text-heading/0 bg-clip-text font-display text-[calc(32.5vw_/_var(--page-zoom))] font-medium leading-[0.9] tracking-[-0.05em] text-transparent"
        >
          Zeploy
        </motion.p>
      </Wrap>

      <div className="border-t border-border">
        <Wrap className="flex flex-wrap items-center justify-between gap-4 py-6 text-sm text-text-subtle">
          <p>© {new Date().getFullYear()} Zeploy Tech. All rights reserved.</p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group inline-flex min-h-[44px] items-center gap-2 transition-colors hover:text-text-heading"
          >
            Back to top
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-border-strong transition-transform duration-300 group-hover:-translate-y-0.5">
              <ArrowUp className="h-3.5 w-3.5" />
            </span>
          </button>
        </Wrap>
      </div>
    </footer>
  );
}
