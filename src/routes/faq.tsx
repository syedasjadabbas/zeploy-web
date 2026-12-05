import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { openZee } from "@/components/zeploy/Zee";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUp, ArrowUpRight, Mail, MessageCircle, Plus, Search, Sparkles, X } from "lucide-react";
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
        a: "It depends on how big the project is. A simple first version usually takes 6 to 10 weeks. Bigger systems can take 3 to 6 months. After the free consultation, we give you a clear timeline.",
      },
      {
        q: "What is an MVP?",
        a: "MVP stands for \"minimum viable product\". It is a simple first version of your product with only the most important features, so you can test your idea with real customers quickly and without spending too much.",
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
        a: "Yes. We build websites, online tools and mobile apps for both iPhone and Android, so your product works well on phones, tablets and computers.",
      },
    ],
  },
  {
    id: "after-launch",
    title: "After launch",
    faqs: [
      {
        q: "Do you provide support after launch?",
        a: "Yes. After your product goes live, we keep an eye on it, fix problems, add improvements and make sure it keeps working well as more people use it.",
      },
    ],
  },
  {
    id: "technology",
    title: "Technology",
    faqs: [
      {
        q: "What technologies do you use?",
        a: "We use modern, popular tools that many developers know, so your product is easy to look after and grow later. You do not need to choose them yourself; we recommend what fits your project and explain why. For the curious: React and Next.js for websites, React Native for mobile apps, and hosting on trusted services such as AWS and Google Cloud.",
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
    <div className="border-b border-border">
      <button type="button" onClick={onToggle} aria-expanded={open} className="group flex w-full items-center justify-between gap-6 py-6 text-left md:py-7">
        <span className="font-display text-[18px] font-medium leading-snug tracking-[-0.01em] text-text-heading transition-transform duration-300 group-hover:translate-x-1 md:text-[21px]">{q}</span>
        <Plus className={`h-5 w-5 shrink-0 transition-[transform,color] duration-300 ${open ? "rotate-45 text-text-heading" : "text-text-subtle group-hover:text-text-heading"}`} />
      </button>
      <div className={`grid transition-[grid-template-rows] duration-400 ease-out ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <div className="overflow-hidden">
          <p className="max-w-[720px] pb-7 text-[16px] leading-relaxed text-text-muted md:text-[16px]">{a}</p>
        </div>
      </div>
    </div>
  );
}

const zeeSuggestions = ["How much would an app cost?", "Can you build a booking website?", "How long would my project take?"];

function AskZee() {
  const [question, setQuestion] = useState("");
  const canAsk = question.trim().length > 0;
  const ask = (q: string, source: string) => {
    const text = q.trim();
    trackGAEvent("zee_open", { button_text: source, page: "/faq" });
    openZee(text || undefined);
    setQuestion("");
  };

  return (
    <section aria-labelledby="ask-zee-title" className="grid gap-8 border-b border-border pb-12 xl:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] xl:gap-12">
      <div>
        <div className="flex items-center gap-3">
          <img src="/zee-bot-128.webp" alt="" width="48" height="48" className="h-12 w-12 rounded-full object-cover ring-1 ring-border-strong" />
          <h2 id="ask-zee-title" className="font-display text-[22px] font-medium tracking-[-0.02em] text-text-heading">
            Ask Zee
          </h2>
        </div>
        <p className="mt-4 max-w-[360px] text-[15px] leading-relaxed text-text-muted">
          Not in the list below? Zee, our AI assistant, answers questions about working with us in plain words, straight away.
        </p>
        <img
          src="/zee-bot-full.webp"
          alt="Zee, the Zeploy AI assistant, a friendly robot waving hello"
          width="400"
          height="680"
          loading="lazy"
          className="mx-auto mt-6 block w-[170px] select-none drop-shadow-[0_30px_40px_rgba(47,102,240,0.25)] sm:w-[220px] xl:mx-0 xl:w-[260px]"
          draggable={false}
        />
      </div>

      <div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (canAsk) ask(question, "FAQ ask Zee question");
          }}
          className="flex items-center gap-2 rounded-full border border-border-strong py-1.5 pl-5 pr-1.5 transition-colors focus-within:border-text-heading hover:border-text-subtle"
        >
          <label className="sr-only" htmlFor="ask-zee">Your question for Zee</label>
          <input
            id="ask-zee"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Type your question, e.g. Can you build an app for my restaurant?"
            autoComplete="off"
            className="min-h-[44px] w-full min-w-0 bg-transparent text-[15px] text-text-heading placeholder:text-text-subtle/80 focus:outline-none"
          />
          <button
            type="submit"
            disabled={!canAsk}
            aria-label="Ask Zee"
            className={`inline-flex h-11 shrink-0 items-center gap-2 rounded-full px-5 text-[14px] font-medium transition-colors ${
              canAsk ? "bg-primary text-on-primary hover:bg-primary-hover" : "cursor-not-allowed bg-surface-hover text-text-subtle"
            }`}
          >
            <span className="hidden sm:inline">Ask</span>
            <ArrowUp className="h-4 w-4" />
          </button>
        </form>

        <p className="mt-6 text-[12px] font-medium uppercase tracking-[0.2em] text-text-subtle">Or tap a question</p>
        <ul className="mt-2 border-t border-border">
          {zeeSuggestions.map((q) => (
            <li key={q}>
              <button
                type="button"
                onClick={() => ask(q, `FAQ Zee suggestion: ${q}`)}
                className="group flex w-full items-center justify-between gap-4 border-b border-border py-3.5 text-left"
              >
                <span className="text-[15px] text-text-muted transition-colors group-hover:text-text-heading">{q}</span>
                <ArrowRight className="h-4 w-4 shrink-0 text-text-subtle transition-[color,transform] group-hover:translate-x-1 group-hover:text-text-heading" />
              </button>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-[13px] text-text-subtle">Zee opens in a chat window. For a quote, talk to the team.</p>
      </div>
    </section>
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
    <PageShell eyebrow="FAQ" title="Questions, *answered.*" intro="Simple answers, no jargon, to what people usually ask before working with us. Can't find yours? Ask Zee, our AI assistant.">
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
                  className="flex shrink-0 items-center justify-between gap-3 rounded-full border border-border-strong px-4 py-2 text-[14px] text-text-muted transition-colors hover:text-text-heading lg:rounded-none lg:border-0 lg:px-0 lg:py-2 lg:text-[15px]"
                >
                  {g.title}
                  <span className="hidden font-mono text-[12px] text-text-subtle lg:inline">{g.faqs.length}</span>
                </button>
              ))}
            </nav>

            <div className="mt-12 hidden border-t border-border pt-8 lg:block">
              <p className="font-display text-[18px] font-medium tracking-[-0.02em] text-text-heading">Still have a question?</p>
              <p className="mt-2 text-[14px] leading-relaxed text-text-muted">Ask Zee for an instant answer, or talk to the team.</p>
              <div className="mt-5 border-t border-border">
                <button
                  type="button"
                  onClick={() => {
                    trackGAEvent("zee_open", { button_text: "FAQ sidebar ask Zee", page: "/faq" });
                    openZee();
                  }}
                  className="group flex w-full items-center gap-3 border-b border-border py-3.5 text-[15px] font-medium text-text-heading"
                >
                  <Sparkles className="h-4 w-4" /> Ask Zee
                  <ArrowRight className="ml-auto h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>
                <a
                  href={WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackGAEvent("whatsapp_click", { button_text: "FAQ sidebar WhatsApp" })}
                  className="group flex items-center gap-3 border-b border-border py-3.5 text-[15px] text-text-muted transition-colors hover:text-text-heading"
                >
                  <MessageCircle className="h-4 w-4" /> WhatsApp us
                  <ArrowUpRight className="ml-auto h-4 w-4 text-text-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
                <a
                  href={`mailto:${EMAIL}`}
                  onClick={() => trackGAEvent("email_click", { button_text: "FAQ sidebar email" })}
                  className="group flex items-center gap-3 border-b border-border py-3.5 text-[15px] text-text-muted transition-colors hover:text-text-heading"
                >
                  <Mail className="h-4 w-4" /> Email us
                  <ArrowUpRight className="ml-auto h-4 w-4 text-text-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>
            </div>
          </aside>

          {/* Questions */}
          <div>
            <AskZee />
            <div className="relative mt-10">
              <Search className="pointer-events-none absolute left-0 top-1/2 h-5 w-5 -translate-y-1/2 text-text-subtle" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search questions, e.g. cost or support"
                aria-label="Search questions"
                className="w-full border-0 border-b border-border-strong bg-transparent py-4 pl-9 pr-12 text-[16px] text-text-heading placeholder:text-text-subtle/80 transition-colors hover:border-text-subtle focus:border-text-heading focus:outline-none focus:ring-0 [&::-webkit-search-cancel-button]:hidden"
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
                  <div className="mt-4 border-t border-border-strong">
                    {g.faqs.map((f) => (
                      <FaqItem key={f.q} q={f.q} a={f.a} open={!!query || openSet.has(f.q)} onToggle={() => toggle(f.q)} />
                    ))}
                  </div>
                </motion.section>
              ))}

              {filtered.length === 0 && (
                <div className="py-4">
                  <p className="font-display text-[20px] font-medium text-text-heading">No answers match “{query}”.</p>
                  <p className="mt-2 text-[15px] text-text-muted">Zee, our AI assistant, can probably help.</p>
                  <button
                    type="button"
                    onClick={() => {
                      trackGAEvent("zee_open", { button_text: "FAQ no results ask Zee", page: "/faq" });
                      openZee(query);
                    }}
                    className="mt-5 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-primary px-6 text-[15px] font-medium text-on-primary transition-colors hover:bg-primary-hover"
                  >
                    <Sparkles className="h-4 w-4" /> Ask Zee “{query}”
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </PageBlock>
    </PageShell>
  );
}
