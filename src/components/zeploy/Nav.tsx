import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, ChevronDown, CircleHelp, Facebook, Instagram, Linkedin, Menu, NotebookPen, Quote, ShieldCheck, X } from "lucide-react";
import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import { trackGAEvent } from "../../lib/analytics";

const links = [
  { href: "/#work", label: "Work", id: "work" },
  { href: "/#services", label: "Services", id: "services" },
  { href: "/#industries", label: "Industries", id: "industries" },
  { href: "/#journey", label: "Journey", id: "journey" },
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
          className={`flex ${box} items-center justify-center rounded-[6px] text-text-subtle transition-colors hover:text-text-heading`}
        >
          <Icon className="h-4 w-4" strokeWidth={1.8} />
        </a>
      ))}
    </div>
  );
}

const pages = [
  { to: "/founder", label: "A word from the founder", desc: "Why Zeploy exists and how we work", icon: Quote },
  { to: "/reliability", label: "Reliability", desc: "How we build, test and keep systems up", icon: ShieldCheck },
  { to: "/notes", label: "Engineering notes", desc: "Write-ups from the team", icon: NotebookPen },
  { to: "/faq", label: "FAQ", desc: "Timelines, pricing, ownership and support", icon: CircleHelp },
] as const;

function MoreMenu({ currentPath, onContact }: { currentPath: string; onContact: (e: React.MouseEvent<HTMLAnchorElement>) => void }) {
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
    <li ref={ref} className="relative" onMouseEnter={() => {
        hoveredAt.current = Date.now();
        setOpen(true);
      }} onMouseLeave={() => setOpen(false)}>
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => {
          // A click right after hovering open should keep it open, not toggle it shut.
          if (Date.now() - hoveredAt.current < 400) return setOpen(true);
          setOpen((o) => !o);
        }}
        className={`group relative inline-flex h-11 items-center gap-1 text-[15px] transition-colors ${
          active || open ? "text-text-heading" : "text-text-subtle hover:text-text-heading"
        }`}
      >
        More
        <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
        <span
          aria-hidden="true"
          className={`absolute inset-x-0 bottom-2.5 h-px origin-left bg-text-heading transition-transform duration-300 ${active ? "scale-x-100" : "scale-x-0"}`}
        />
      </button>
      <div
        className={`absolute left-1/2 top-full w-[640px] -translate-x-1/2 pt-4 transition-[opacity,transform] duration-200 ease-out ${
          open ? "visible translate-y-0 opacity-100" : "pointer-events-none invisible -translate-y-1.5 opacity-0"
        }`}
      >
        <div className="overflow-hidden rounded-xl border border-border-strong/70 bg-bg shadow-[0_32px_64px_-16px_rgba(0,0,0,0.7)]">
          <ul className="grid grid-cols-2 gap-1 p-2">
            {pages.map((p, i) => {
              const Icon = p.icon;
              const current = currentPath === p.to;
              return (
                <li
                  key={p.to}
                  className={`transition-[opacity,transform] duration-300 ease-out ${open ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"}`}
                  style={{ transitionDelay: open ? `${40 + i * 35}ms` : "0ms" }}
                >
                  <Link
                    to={p.to}
                    onClick={() => {
                      setOpen(false);
                      trackGAEvent("page_link_click", { button_text: `${p.label} Nav`, page: p.to });
                    }}
                    aria-current={current ? "page" : undefined}
                    className={`group/item flex h-full gap-4 rounded-lg p-4 transition-colors hover:bg-surface focus-visible:bg-surface ${current ? "bg-surface" : ""}`}
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-text-muted transition-colors group-hover/item:border-border-strong group-hover/item:text-text-heading">
                      <Icon className="h-[18px] w-[18px]" strokeWidth={1.6} />
                    </span>
                    <span className="min-w-0">
                      <span className="flex items-center gap-1.5 whitespace-nowrap text-[15px] font-medium text-text-heading">
                        {p.label}
                        <ArrowUpRight className="h-3.5 w-3.5 -translate-x-1 opacity-0 transition-[opacity,transform] duration-200 group-hover/item:translate-x-0 group-hover/item:opacity-100" />
                      </span>
                      <span className="mt-1 block text-[13px] leading-snug text-text-subtle">{p.desc}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="flex items-center justify-between gap-6 border-t border-border bg-surface/60 px-6 py-4">
            <p className="text-[13px] text-text-subtle">Have a project in mind?</p>
            <a
              href="/#contact"
              onClick={(e) => {
                setOpen(false);
                onContact(e);
                trackGAEvent("contact_click", { button_text: "More menu contact" });
              }}
              className="group/cta inline-flex items-center gap-1.5 text-[14px] font-medium text-text-heading"
            >
              Talk to the team
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/cta:translate-x-0.5" />
            </a>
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
      navigate({ to: "/" }).then(() => setTimeout(() => (id === "top" ? window.scrollTo({ top: 0, behavior: "smooth" }) : scrollToId(id)), 100));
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
      if (window.innerWidth >= 768) setMobileOpen(false);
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

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-300 ${
        scrolled || mobileOpen ? "border-b border-border bg-bg" : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-[76px] max-w-[1920px] items-center gap-10 px-5 md:px-10 lg:px-16 xl:px-20">
        {/* Brand */}
        <a href="/" onClick={(e) => goTo(e, "top")} className="flex shrink-0 items-center gap-3" aria-label="Zeploy Tech home">
          <img src="/logo-mark.webp" alt="" width="34" height="34" fetchPriority="high" className="h-[34px] w-[34px]" />
          <span className="font-display text-[20px] leading-none tracking-[-0.02em] text-text-heading">
            <span className="font-semibold">Zeploy</span> <span className="font-normal text-text-muted">Tech</span>
          </span>
        </a>

        {/* Section links */}
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-7 lg:gap-9">
            {links.map((l) => {
              const active = activeSection === l.id;
              return (
                <li key={l.id}>
                  <a
                    href={l.href}
                    aria-current={active ? "true" : undefined}
                    onClick={(e) => {
                      goTo(e, l.id);
                      trackLink(l.id, l.label);
                    }}
                    className={`group relative inline-flex h-11 items-center text-[15px] transition-colors ${
                      active ? "text-text-heading" : "text-text-subtle hover:text-text-heading"
                    }`}
                  >
                    {l.label}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 bottom-2.5 h-px origin-left bg-text-heading transition-transform duration-300 ${
                        active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </a>
                </li>
              );
            })}
            <MoreMenu currentPath={location.pathname} onContact={(e) => goTo(e, "contact")} />
          </ul>
        </nav>

        {/* Actions */}
        <div className="ml-auto flex items-center gap-5">
          <SocialLinks where="Header" className="hidden lg:flex" />
          <a
            href="/#contact"
            onClick={(e) => {
              goTo(e, "contact");
              trackGAEvent("contact_click", { button_text: "Start a project" });
            }}
            className="hidden h-10 items-center rounded-[6px] bg-primary px-5 text-sm font-medium text-on-primary transition-colors hover:bg-primary-hover sm:inline-flex"
          >
            Start a project
          </a>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="flex h-11 w-11 items-center justify-center rounded-[6px] border border-border-strong text-text-heading md:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-[max-height,opacity] duration-300 ${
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
