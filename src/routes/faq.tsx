import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Mail, MessageCircle, Plus, Search, X } from "lucide-react";
import { PageBlock, PageShell } from "@/components/zeploy/Page";
import { EMAIL, WHATSAPP, reveal } from "@/components/zeploy/Home";
import { trackGAEvent } from "@/lib/analytics";

// Answers are written in plain language and only repeat what the rest of the site already says.
const groups = [
  {
    id: "getting-started",
    title: "Getting started",
    faqs: [
      {
        q: "How do I get started with Zeploy?",
        a: "Fill out the enquiry form below or send us a WhatsApp message. We will set up a free consultation to understand what you need and suggest the best way forward.",
      },
      {
        q: "Do I need to be technical to work with you?",
        a: "No. Tell us what you want in your own words. We turn your idea into a clear plan and explain every choice in plain language.",
      },
      {
        q: "Do you work with international clients?",
        a: "Yes. We work with clients across North America, Europe and Asia, and adapt to different time zones for smooth communication.",
      },
    ],
  },
  {
    id: "time-and-cost",
    title: "Timeline & cost",
    faqs: [
      {
        q: "How long does a typical project take?",
        a: "It depends on the size of the project. A first version (MVP) usually takes 6 to 10 weeks, while large systems can take 3 to 6 months. You get a detailed timeline after the first consultation.",
      },
      {
        q: "How much will my project cost?",
        a: "Every project is different, so we do not use fixed prices. After the free consultation we send a clear quote with the scope and timeline, before any work starts.",
      },
    ],
  },
  {
    id: "working-together",
    title: "Working together",
    faqs: [
      {
        q: "Will I see progress during the project?",
        a: "Yes. We work in two-week rounds. At the end of each round you can try the latest version yourself and give feedback.",
      },
      {
        q: "Who owns the code and the product?",
        a: "You do. The code, the designs and the product belong to you from day one, and everything is handed over at the end.",
      },
      {
        q: "Do you build both websites and mobile apps?",
        a: "Yes. We build websites, web apps and mobile apps for iPhone and Android, so your product works well on every device.",
      },
    ],
  },
  {
    id: "after-launch",
    title: "After launch",
    faqs: [
      {
        q: "Do you provide support after launch?",
        a: "Yes. We offer ongoing support to monitor, fix and improve your product, and to help it handle more users as your business grows.",
      },
    ],
  },
  {
    id: "technology",
    title: "Technology",
    faqs: [
      {
        q: "What technologies do you use?",
        a: "We use modern, widely used tools so your product is easy to maintain and hire for: React, Next.js, Node.js, Python, FastAPI and Go, with AI models and cloud hosting on AWS and Google Cloud.",
      },
    ],
  },
];

const allFaqs = groups.flatMap((g) => g.faqs);

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ | Zeploy Tech" },
      { name: "description", content: "Answers to common questions about working with Zeploy Tech: getting started, timelines, cost, ownership and support after launch." },
      { property: "og:title", content: "FAQ | Zeploy Tech" },
      { property: "og:url", content: "https://www.zeploy.tech/faq" },
    ],
    links: [{ rel: "canonical", href: "https://www.zeploy.tech/faq" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: allFaqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }),
      },
    ],
  }),
  component: FaqPage,
});

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 100, behavior: "smooth" });
}

function FaqItem({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) {
  return (
    <div className={`rounded-2xl border transition-colors duration-300 ${open ? "border-border-strong bg-surface" : "border-border hover:border-border-strong"}`}>
      <button type="button" onClick={onToggle} aria-expanded={open} className="flex w-full items-center justify-between gap-6 px-5 py-5 text-left md:px-7 md:py-6">
        <span className="font-display text-[19px] font-medium leading-snug tracking-[-0.01em] text-text-heading md:text-[22px]">{q}</span>
        <span
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-[transform,background-color,color,border-color] duration-300 ${
            open ? "rotate-45 border-text-heading bg-text-heading text-on-primary" : "border-border-strong text-text-muted"
          }`}
        >
          <Plus className="h-4 w-4" />
        </span>
      </button>
      <div className={`grid transition-[grid-template-rows] duration-400 ease-out ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <div className="overflow-hidden">
          <p className="max-w-[720px] px-5 pb-6 text-[16px] leading-relaxed text-text-muted md:px-7 md:pb-7 md:text-[17px]">{a}</p>
        </div>
      </div>
    </div>
  );
}

function FaqPage() {
  const [openSet, setOpenSet] = useState<Set<string>>(() => new Set([groups[0].faqs[0].q]));
  const [query, setQuery] = useState("");

  const toggle = (q: string) =>
    setOpenSet((prev) => {
      const next = new Set(prev);
      if (next.has(q)) next.delete(q);
      else next.add(q);
      return next;
    });

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return groups;
    return groups
      .map((g) => ({ ...g, faqs: g.faqs.filter((f) => `${f.q} ${f.a}`.toLowerCase().includes(term)) }))
      .filter((g) => g.faqs.length > 0);
  }, [query]);
  const resultCount = filtered.reduce((n, g) => n + g.faqs.length, 0);

  return (
    <PageShell eyebrow="FAQ" title="Questions, *answered.*" intro="Straight answers to what clients usually ask before we start working together.">
      <PageBlock>
        <div className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-16 xl:gap-24">
          {/* Sidebar: topics and contact */}
          <aside className="lg:sticky lg:top-[110px] lg:self-start">
            <p className="hidden text-[12px] font-medium uppercase tracking-[0.2em] text-text-subtle lg:block">Topics</p>
            <nav aria-label="FAQ topics" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 lg:mx-0 lg:mt-5 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0">
              {groups.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setTimeout(() => scrollToId(g.id), 0);
                  }}
                  className="flex shrink-0 items-center justify-between gap-3 rounded-full border border-border-strong px-4 py-2 text-[14px] text-text-muted transition-colors hover:text-text-heading lg:rounded-lg lg:border-0 lg:px-3 lg:py-2.5 lg:text-[15px] lg:hover:bg-surface"
                >
                  {g.title}
                  <span className="hidden font-mono text-[12px] text-text-subtle lg:inline">{g.faqs.length}</span>
                </button>
              ))}
            </nav>

            <div className="mt-10 hidden rounded-2xl border border-border bg-surface/60 p-6 lg:block">
              <p className="font-display text-[20px] font-medium tracking-[-0.02em] text-text-heading">Still have a question?</p>
              <p className="mt-2 text-[14px] leading-relaxed text-text-muted">Ask us directly. We are happy to help.</p>
              <div className="mt-5 space-y-2">
                <a
                  href={WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackGAEvent("whatsapp_click", { button_text: "FAQ sidebar WhatsApp" })}
                  className="group flex items-center gap-3 rounded-xl border border-border-strong px-4 py-3 text-[14px] text-text-heading transition-colors hover:bg-surface"
                >
                  <MessageCircle className="h-4 w-4" /> WhatsApp us
                  <ArrowUpRight className="ml-auto h-4 w-4 text-text-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
                <a
                  href={`mailto:${EMAIL}`}
                  onClick={() => trackGAEvent("email_click", { button_text: "FAQ sidebar email" })}
                  className="group flex items-center gap-3 rounded-xl border border-border-strong px-4 py-3 text-[14px] text-text-heading transition-colors hover:bg-surface"
                >
                  <Mail className="h-4 w-4" /> Email us
                  <ArrowUpRight className="ml-auto h-4 w-4 text-text-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>
            </div>
          </aside>

          {/* Questions */}
          <div>
            <div className="relative">
              <Search className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-text-subtle" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search questions, e.g. cost or support"
                aria-label="Search questions"
                className="w-full rounded-2xl border border-border-strong bg-bg py-4 pl-14 pr-12 text-[16px] text-text-heading placeholder:text-text-subtle/80 transition-colors hover:border-text-subtle focus:border-text-heading focus:outline-none [&::-webkit-search-cancel-button]:hidden"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-text-subtle hover:bg-surface hover:text-text-heading"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
            {query && (
              <p className="mt-4 text-[14px] text-text-subtle" aria-live="polite">
                {resultCount} {resultCount === 1 ? "answer" : "answers"} found
              </p>
            )}

            <div className="mt-10 space-y-14">
              {filtered.map((g) => (
                <motion.section key={g.id} id={g.id} {...reveal} className="scroll-mt-[110px]">
                  <h2 className="text-[12px] font-medium uppercase tracking-[0.2em] text-text-subtle">{g.title}</h2>
                  <div className="mt-5 space-y-3">
                    {g.faqs.map((f) => (
                      <FaqItem key={f.q} q={f.q} a={f.a} open={!!query || openSet.has(f.q)} onToggle={() => toggle(f.q)} />
                    ))}
                  </div>
                </motion.section>
              ))}

              {filtered.length === 0 && (
                <div className="rounded-2xl border border-dashed border-border-strong p-8 text-center">
                  <p className="font-display text-[22px] font-medium text-text-heading">No answers match “{query}”.</p>
                  <p className="mt-2 text-[15px] text-text-muted">Ask us directly using the form below, or on WhatsApp.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </PageBlock>
    </PageShell>
  );
}
