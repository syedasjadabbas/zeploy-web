import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { ArrowLeft, ArrowUpRight, Minus, Plus } from "lucide-react";
import Nav from "./Nav";
import { Contact, Eyebrow, Footer, RevealTitle, Wrap, btnPrimary, btnSecondary, reveal } from "./Home";
import type { CodeSnippet } from "@/data/codeSnippets";
import { trackGAEvent } from "../../lib/analytics";

interface DetailPageProps {
  category: "Service" | "Industry";
  title: string;
  tagline: string;
  overview: string;
  image: string;
  imageAlt: string;
  problemsOrChallengesTitle?: string;
  problemsOrChallenges: { heading: string; body: string }[];
  deliverablesOrSolutionsTitle?: string;
  deliverablesOrSolutions: string[];
  capabilities?: { label: string; items: string[] }[] | string[];
  stackOrTechConsiderations?: string[];
  stackOrTechTitle?: string;
  useCases?: { title: string; desc: string }[];
  approach?: { step: string; desc: string }[];
  relatedProjects?: { name: string; kind: string }[];
  relatedLinks?: { label: string; slug: string; type: "services" | "industries" }[];
  relatedLinksTitle?: string;
  faq: { q: string; a: string }[];
  /** Kept for route compatibility; the redesign no longer renders code snippets. */
  codeSnippet?: CodeSnippet;
}

function Block({ eyebrow, title, children }: { eyebrow: string; title?: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-border py-20 md:py-28">
      <Wrap>
        <motion.div {...reveal} className="mb-10 md:mb-14">
          <Eyebrow>{eyebrow}</Eyebrow>
          {title && (
            <RevealTitle text={title} className="mt-6 max-w-[860px] font-display font-medium tracking-[-0.03em] text-[40px] md:text-[56px] leading-[1.02] text-text-heading" />
          )}
        </motion.div>
        {children}
      </Wrap>
    </section>
  );
}

function NumberedRows({ rows }: { rows: { title: string; body?: string }[] }) {
  return (
    <div className="border-t border-border">
      {rows.map((r, i) => (
        <motion.div
          key={r.title}
          {...reveal}
          className="grid grid-cols-[40px_minmax(0,1fr)] md:grid-cols-[80px_minmax(0,1fr)_minmax(0,1fr)] gap-x-6 gap-y-2 border-b border-border py-7"
        >
          <span className="font-mono text-[13px] text-text-subtle">{String(i + 1).padStart(2, "0")}</span>
          <h3 className="font-display font-medium tracking-[-0.03em] text-[28px] md:text-[32px] leading-[1.1] text-text-heading">{r.title}</h3>
          {r.body && <p className="col-start-2 md:col-start-auto text-[15px] md:text-base leading-relaxed text-text-muted">{r.body}</p>}
        </motion.div>
      ))}
    </div>
  );
}

export function DetailPageLayout({
  category,
  title,
  tagline,
  overview,
  image,
  imageAlt,
  problemsOrChallengesTitle = "Problems we *solve.*",
  problemsOrChallenges,
  deliverablesOrSolutionsTitle = "What we deliver",
  deliverablesOrSolutions,
  capabilities,
  stackOrTechConsiderations,
  stackOrTechTitle = "Technology and infrastructure",
  useCases,
  approach,
  relatedProjects,
  relatedLinks,
  relatedLinksTitle = "Related areas",
  faq,
}: DetailPageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [title]);

  const structuredCaps =
    capabilities && capabilities.length > 0 && typeof capabilities[0] === "object"
      ? (capabilities as { label: string; items: string[] }[])
      : null;

  return (
    <main className="relative min-h-screen bg-bg text-text">
      <Nav />

      {/* HERO */}
      <section className="pt-[76px]">
        <Wrap className="pt-20 pb-16 md:pt-28 md:pb-20">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-text-subtle">
            <Link to="/" className="inline-flex min-h-[44px] items-center gap-1.5 hover:text-text-heading">
              <ArrowLeft className="h-4 w-4" /> Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link to="/" hash={category === "Service" ? "services" : "industries"} className="inline-flex min-h-[44px] items-center hover:text-text-heading">
              {category === "Service" ? "Services" : "Industries"}
            </Link>
          </nav>
          <div className="mt-10">
            <Eyebrow>{category === "Service" ? "Service" : "Industry"}</Eyebrow>
            <h1 className="mt-8 max-w-[980px] font-display font-medium tracking-[-0.03em] text-[52px] sm:text-[72px] lg:text-[96px] leading-[0.98] text-text-heading">
              <span className="block overflow-hidden pb-[0.1em] -mb-[0.1em]"><span className="rise" style={{ animationDelay: "0.1s" }}>{title}</span></span>
            </h1>
            <p className="mt-8 max-w-[620px] text-lg md:text-xl leading-relaxed text-text-muted">{tagline}</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  trackGAEvent("contact_click", { button_text: "Start a project detail hero", page_title: title });
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                }}
                className={btnPrimary}
              >
                Start a project
              </a>
              <a
                href="https://wa.me/923033236878"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  trackGAEvent("whatsapp_click", { button_text: "WhatsApp detail hero", page_title: title });
                  trackGAEvent("book_call_click", { button_text: "WhatsApp detail hero", page_title: title });
                }}
                className={btnSecondary}
              >
                WhatsApp us
              </a>
            </div>
          </div>
        </Wrap>
        <Wrap className="pb-20 md:pb-28">
          <div className="aspect-[16/9] overflow-hidden rounded-2xl border border-border bg-surface">
            <img src={image} alt={imageAlt} width="1600" height="900" fetchPriority="high" className="h-full w-full object-cover" />
          </div>
        </Wrap>
      </section>

      {/* OVERVIEW + PROBLEMS */}
      <Block eyebrow="Overview" title={problemsOrChallengesTitle}>
        <motion.p {...reveal} className="mb-14 max-w-[760px] text-lg md:text-xl leading-relaxed text-text-muted">
          {overview}
        </motion.p>
        <NumberedRows rows={problemsOrChallenges.map((p) => ({ title: p.heading, body: p.body }))} />
      </Block>

      {/* DELIVERABLES */}
      <Block eyebrow="Deliverables" title={deliverablesOrSolutionsTitle}>
        <ul className="grid gap-x-10 border-t border-border md:grid-cols-2">
          {deliverablesOrSolutions.map((item) => (
            <li key={item} className="border-b border-border py-5 font-display font-medium tracking-[-0.03em] text-[22px] md:text-[24px] text-text-heading">
              {item}
            </li>
          ))}
        </ul>

        {structuredCaps && (
          <div className="mt-16 grid gap-10 md:grid-cols-3">
            {structuredCaps.map((cap) => (
              <motion.div key={cap.label} {...reveal}>
                <h3 className="border-t border-text-heading pt-5 font-display font-medium tracking-[-0.03em] text-[26px] text-text-heading">{cap.label}</h3>
                <ul className="mt-4 space-y-2.5">
                  {cap.items.map((it) => (
                    <li key={it} className="text-[15px] text-text-muted">{it}</li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        )}
      </Block>

      {/* USE CASES (industries) */}
      {useCases && useCases.length > 0 && (
        <Block eyebrow="Use cases" title="Where we *help.*">
          <NumberedRows rows={useCases.map((u) => ({ title: u.title, body: u.desc }))} />
        </Block>
      )}

      {/* STACK / CONSIDERATIONS */}
      {stackOrTechConsiderations && stackOrTechConsiderations.length > 0 && (
        <Block eyebrow="Foundation" title={stackOrTechTitle}>
          {category === "Service" ? (
            <div className="flex flex-wrap gap-3">
              {stackOrTechConsiderations.map((t) => (
                <span key={t} className="inline-flex min-h-[44px] items-center rounded-full border border-border bg-surface px-5 text-[15px] text-text">
                  {t}
                </span>
              ))}
            </div>
          ) : (
            <ul className="border-t border-border">
              {stackOrTechConsiderations.map((c) => (
                <li key={c} className="border-b border-border py-5 text-base leading-relaxed text-text-muted">
                  {c}
                </li>
              ))}
            </ul>
          )}
        </Block>
      )}

      {/* APPROACH */}
      {approach && approach.length > 0 && (
        <Block eyebrow="Approach" title="From discovery to *deployment.*">
          <NumberedRows rows={approach.map((a) => ({ title: a.step, body: a.desc }))} />
        </Block>
      )}

      {/* RELATED PROJECTS */}
      {relatedProjects && relatedProjects.length > 0 && (
        <Block eyebrow="Related work" title="Work in this *space.*">
          <div className="grid gap-x-8 border-t border-border sm:grid-cols-2 lg:grid-cols-3">
            {relatedProjects.map((p) => (
              <div key={p.name} className="border-b border-border py-6">
                <h3 className="font-display font-medium tracking-[-0.03em] text-[28px] text-text-heading">{p.name}</h3>
                <p className="mt-1.5 text-[15px] text-text-muted">{p.kind}</p>
              </div>
            ))}
          </div>
          <Link to="/" hash="work" className="mt-10 inline-flex min-h-[44px] items-center gap-1.5 text-[15px] text-text-heading underline decoration-border-strong underline-offset-[6px] hover:decoration-text-heading">
            See all our work <ArrowUpRight className="h-4 w-4" />
          </Link>
        </Block>
      )}

      {/* FAQ */}
      {faq.length > 0 && (
        <Block eyebrow="FAQ" title="Common *questions.*">
          <div className="max-w-[860px] border-t border-border">
            {faq.map((item, i) => {
              const open = openFaq === i;
              return (
                <div key={item.q} className="border-b border-border">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? null : i)}
                    aria-expanded={open}
                    className="flex w-full items-start justify-between gap-6 py-6 text-left"
                  >
                    <span className="font-display font-medium tracking-[-0.03em] text-[24px] md:text-[28px] leading-snug text-text-heading">{item.q}</span>
                    {open ? <Minus className="mt-1 h-5 w-5 shrink-0 text-text-subtle" /> : <Plus className="mt-1 h-5 w-5 shrink-0 text-text-subtle" />}
                  </button>
                  {open && <p className="pb-6 pr-10 text-base leading-relaxed text-text-muted">{item.a}</p>}
                </div>
              );
            })}
          </div>
        </Block>
      )}

      {/* RELATED LINKS */}
      {relatedLinks && relatedLinks.length > 0 && (
        <Block eyebrow={relatedLinksTitle}>
          <div className="flex flex-wrap gap-3">
            {relatedLinks.map((link) => (
              <Link
                key={`${link.type}-${link.slug}`}
                to={link.type === "services" ? "/services/$slug" : "/industries/$slug"}
                params={{ slug: link.slug }}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-border bg-surface px-5 text-[15px] text-text transition-colors hover:border-border-strong hover:text-text-heading"
              >
                {link.label} <ArrowUpRight className="h-4 w-4 text-text-subtle" />
              </Link>
            ))}
          </div>
        </Block>
      )}

      <Contact projectType={title} title="Let's talk about *your project.*" />
      <Footer />
    </main>
  );
}
