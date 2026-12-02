import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, ChevronDown, Mail, CircleHelp, Facebook, Instagram, Linkedin, Menu, Quote, ShieldCheck, X } from "lucide-react";
import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import { trackGAEvent } from "../../lib/analytics";
import imgAsjad from "@/assets/images/asjad.webp";
import { EMAIL } from "./Home";

const links = [
  { href: "/#work", label: "Work", id: "work" },
  { href: "/#services", label: "Services", id: "services" },
  { href: "/#industries", label: "Industries", id: "industries" },
  { href: "/#process", label: "Process", id: "process" },
  { href: "/#team", label: "Team", id: "team" },
];

const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/zeploy-tech/", event: "linkedin_click", Icon: Linkedin },
  { label: "Instagram", href: "https://www.instagram.com/zeploy.tech/", event: "instagram_click", Icon: Instagram },
  { label: "Facebook", href: "https://www.facebook.com/zeploytech", event: "facebook_click", Icon: Facebook },
];

function SocialLinks({ where, className = "", size = "sm" }: { where: string; className?: string; size?: "sm" | "lg" }) {
  const box = size === "sm" ? "h-9 w-9" : "h-12 w-12 border border-border";
  return (
    <div className={`flex items-center gap-1 ${className}`}>
      {socials.map(({ label, href, event, Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Zeploy Tech on ${label}`}
          onClick={() => trackGAEvent(event, { button_text: `${label} ${where}` })}
          className={`flex ${box} items-center justify-center rounded-full text-text-subtle transition-colors hover:bg-surface hover:text-text-heading`}
        >
          <Icon className="h-4 w-4" strokeWidth={1.8} />
        </a>
      ))}
    </div>
  );
}

const pages = [
  { to: "/founder", label: "A word from the founder", desc: "Why Zeploy exists and the standards we hold ourselves to", icon: Quote, avatar: true },
  { to: "/reliability", label: "Reliability", desc: "How we build, test and ship software that stays up", icon: ShieldCheck, avatar: false },
  { to: "/faq", label: "FAQ", desc: "Timelines, pricing, ownership and support", icon: CircleHelp, avatar: false },
] as const;
const menuGroups = [
  { title: "Company", items: pages.slice(0, 2) },
  { title: "Resources", items: pages.slice(2) },
];

function MoreMenu({
  currentPath,
  onContact,
  highlight,
  onHover,
}: {
  currentPath: string;
  onContact: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  highlight: boolean;
  onHover: () => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLLIElement>(null);
  const hoveredAt = useRef(0);
  const active = pages.some((p) => p.to === currentPath);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => setOpen(false), [currentPath]);

  return (
    <li
      ref={ref}
      className="relative"
      onMouseEnter={() => {
        hoveredAt.current = Date.now();
        setOpen(true);
        onHover();
      }}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => {
          // A click right after hovering open should keep it open, not toggle it shut.
          if (Date.now() - hoveredAt.current < 400) return setOpen(true);
          setOpen((o) => !o);
        }}
        className={`relative inline-flex h-9 items-center gap-1 rounded-full pl-4 pr-3 text-[14px] transition-colors duration-200 ${
          highlight || active || open ? "text-text-heading" : "text-text-muted hover:text-text-heading"
        }`}
      >
        {highlight && (
          <motion.span
            layoutId="nav-highlight"
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-surface-hover ring-1 ring-border-strong/70"
            transition={{ type: "spring", stiffness: 420, damping: 34 }}
          />
        )}
        <span className="relative">More</span>
        <ChevronDown className={`relative h-4 w-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
      </button>
      {/* Mega menu: full width under the header */}
      <div
        className={`fixed inset-x-0 top-[62px] z-40 pt-[14px] transition-[opacity,transform,visibility] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          open ? "visible translate-y-0 opacity-100" : "pointer-events-none invisible -translate-y-2 opacity-0"
        }`}
      >
        <div className="mx-auto max-w-[1920px] px-5 md:px-10 lg:px-16 xl:px-20">
          <div className="relative overflow-hidden rounded-2xl border border-border-strong/70 bg-bg shadow-[0_40px_80px_-24px_rgba(0,0,0,0.8)] backdrop-blur-xl">
            {/* subtle texture */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.35] [background-image:linear-gradient(var(--color-border)_1px,transparent_1px),linear-gradient(90deg,var(--color-border)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_70%)]"
            />
            <div className="relative grid grid-cols-2 gap-2 p-3">
              {menuGroups.map((g, gi) => (
                <div key={g.title} className="p-4">
                  <p className="px-3 text-[11px] font-medium uppercase tracking-[0.2em] text-text-subtle">{g.title}</p>
                  <ul className="mt-3 space-y-1">
                    {g.items.map((p, i) => {
                      const Icon = p.icon;
                      const current = currentPath === p.to;
                      return (
                        <li
                          key={p.to}
                          className={`transition-[opacity,transform] duration-500 ease-out ${open ? "translate-y-0 opacity-100" : "translate-y-1.5 opacity-0"}`}
                          style={{ transitionDelay: open ? `${60 + (gi * 2 + i) * 45}ms` : "0ms" }}
                        >
                          <Link
                            to={p.to}
                            onClick={() => {
                              setOpen(false);
                              trackGAEvent("page_link_click", { button_text: `${p.label} Nav`, page: p.to });
                            }}
                            aria-current={current ? "page" : undefined}
                            className={`group/item flex gap-4 rounded-xl p-3 transition-colors hover:bg-surface focus-visible:bg-surface ${current ? "bg-surface" : ""}`}
                          >
                            {p.avatar ? (
                              <img
                                src={imgAsjad}
                                alt=""
                                width="44"
                                height="44"
                                loading="lazy"
                                className="h-11 w-11 shrink-0 rounded-xl object-cover object-[center_15%] ring-1 ring-border-strong"
                              />
                            ) : (
                              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border-strong bg-gradient-to-b from-surface-hover to-surface text-text-muted transition-colors group-hover/item:text-text-heading">
                                <Icon className="h-5 w-5" strokeWidth={1.5} />
                              </span>
                            )}
                            <span className="min-w-0">
                              <span className="flex items-center gap-1.5 text-[15px] font-medium text-text-heading">
                                {p.label}
                                <ArrowRight className="h-3.5 w-3.5 -translate-x-1 opacity-0 transition-[opacity,transform] duration-200 group-hover/item:translate-x-0 group-hover/item:opacity-100" />
                              </span>
                              <span className="mt-1 block text-[13.5px] leading-snug text-text-subtle">{p.desc}</span>
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>

            <div className="relative flex items-center justify-between gap-6 border-t border-border px-7 py-4 text-[13px] text-text-subtle">
              <a href={`mailto:${EMAIL}`} className="inline-flex items-center gap-2 transition-colors hover:text-text-heading">
                <Mail className="h-4 w-4" /> {EMAIL}
              </a>
              <p>Pakistan · Serving clients worldwide</p>
            </div>
          </div>
        </div>
      </div>
    </li>
  );
}

function trackLink(id: string, label: string) {
  if (id === "services") trackGAEvent("service_click", { button_text: label });
  if (id === "work") trackGAEvent("portfolio_click", { button_text: label });
  if (id === "contact") trackGAEvent("contact_click", { button_text: label });
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const location = useLocation();
  const navigate = useNavigate();

  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 76;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  const goTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMobileOpen(false);
    if (location.pathname !== "/" && !(id !== "top" && document.getElementById(id))) {
      if (id === "top") navigate({ to: "/" });
      else navigate({ to: "/", hash: id });
      return;
    }
    if (id === "top") window.scrollTo({ top: 0, behavior: "smooth" });
    else scrollToId(id);
  };

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > 24);
          ticking = false;
        });
        ticking = true;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-80px 0px -60% 0px", threshold: 0 }
    );
    ["top", ...links.map((l) => l.id), "contact"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [location.pathname]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // The highlight sits on the hovered item, otherwise on the current section or page.
  const onMorePage = pages.some((p) => p.to === location.pathname);
  const highlightId = hovered ?? (links.some((l) => l.id === activeSection) ? activeSection : onMorePage ? "more" : null);

  return (
    <header
      className={`first-screen fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-300 ${
        mobileOpen ? "border-b border-border bg-bg" : scrolled ? "border-b border-border/60 bg-bg/70 backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-[76px] max-w-[1920px] items-center justify-between gap-6 px-5 md:px-10 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-16 xl:px-20 desk:grid desk:grid-cols-[1fr_auto_1fr] desk:px-20">
        {/* Brand */}
        <a href="/" onClick={(e) => goTo(e, "top")} className="group flex shrink-0 items-center gap-3 justify-self-start" aria-label="Zeploy Tech home">
          <img
            src="/logo-mark.webp"
            alt=""
            width="36"
            height="36"
            fetchPriority="high"
            className="h-9 w-9 rounded-[10px] transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-105"
          />
          <span className="font-display text-[20px] leading-none tracking-[-0.02em] text-text-heading">
            <span className="font-semibold">Zeploy</span> <span className="font-normal text-text-muted">Tech</span>
          </span>
        </a>

        {/* Section links in a floating pill, with a highlight that glides between items */}
        <nav aria-label="Main" className="hidden justify-self-center lg:block desk:block">
          <ul
            onMouseLeave={() => setHovered(null)}
            className={`flex items-center gap-0.5 rounded-full border p-1 transition-[background-color,border-color,box-shadow] duration-300 ${
              scrolled
                ? "border-border-strong/80 bg-surface/90 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.7)]"
                : "border-border-strong/50 bg-surface/50"
            }`}
          >
            {links.map((l) => {
              const active = activeSection === l.id;
              return (
                <li key={l.id} onMouseEnter={() => setHovered(l.id)}>
                  <a
                    href={l.href}
                    aria-current={active ? "true" : undefined}
                    onClick={(e) => {
                      goTo(e, l.id);
                      trackLink(l.id, l.label);
                    }}
                    className={`relative inline-flex h-9 items-center rounded-full px-4 text-[14px] transition-colors duration-200 ${
                      highlightId === l.id || active ? "text-text-heading" : "text-text-muted hover:text-text-heading"
                    }`}
                  >
                    {highlightId === l.id && (
                      <motion.span
                        layoutId="nav-highlight"
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full bg-surface-hover ring-1 ring-border-strong/70"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      />
                    )}
                    <span className="relative">{l.label}</span>
                    {active && <span aria-hidden="true" className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-text-heading" />}
                  </a>
                </li>
              );
            })}
            <MoreMenu
              currentPath={location.pathname}
              onContact={(e) => goTo(e, "contact")}
              highlight={highlightId === "more"}
              onHover={() => setHovered("more")}
            />
          </ul>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-4 justify-self-end">
          <SocialLinks where="Header" className="hidden xl:flex desk:flex" />
          <span aria-hidden="true" className="hidden h-5 w-px bg-border-strong xl:block desk:block" />
          <a
            href="/#contact"
            onClick={(e) => {
              goTo(e, "contact");
              trackGAEvent("contact_click", { button_text: "Start a project" });
            }}
            className="group hidden h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-primary pl-5 pr-1.5 text-[14px] font-medium text-on-primary transition-[background-color,box-shadow] duration-300 hover:bg-primary-hover hover:shadow-[0_8px_24px_-8px_rgba(244,239,228,0.45)] sm:inline-flex desk:inline-flex"
          >
            Start a project
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-bg text-text-heading transition-transform duration-300 group-hover:rotate-[-45deg]">
              <ArrowRight className="h-4 w-4" />
            </span>
          </a>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-border-strong text-text-heading lg:hidden desk:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden desk:hidden overflow-hidden transition-[max-height,opacity] duration-300 ${
          mobileOpen ? "max-h-[calc(100dvh-76px)] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="max-h-[calc(100dvh-76px)] overflow-y-auto overscroll-contain border-t border-border px-5 py-6" aria-label="Mobile">
          <div className="flex flex-col">
            {[...links, { href: "/#contact", label: "Contact", id: "contact" }].map((l) => (
              <a
                key={l.id}
                href={l.href}
                onClick={(e) => {
                  goTo(e, l.id);
                  trackLink(l.id, l.label);
                }}
                className="flex items-center justify-between border-b border-border py-4 font-display text-[32px] font-medium leading-tight tracking-[-0.03em] text-text-heading"
              >
                {l.label}
              </a>
            ))}
          </div>
          <p className="mt-8 text-[12px] font-medium uppercase tracking-[0.2em] text-text-subtle">More</p>
          <div className="mt-2 flex flex-col">
            {pages.map((p) => (
              <Link
                key={p.to}
                to={p.to}
                onClick={() => {
                  setMobileOpen(false);
                  trackGAEvent("page_link_click", { button_text: `${p.label} Mobile Nav`, page: p.to });
                }}
                className="border-b border-border py-3 text-[18px] text-text-heading"
              >
                {p.label}
              </Link>
            ))}
          </div>
          <SocialLinks where="Mobile Header" size="lg" className="mt-6 gap-3" />
        </nav>
      </div>
    </header>
  );
}
