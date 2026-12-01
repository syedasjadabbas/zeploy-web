import { useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import Nav from "./Nav";
import { Contact, Eyebrow, Footer, RevealTitle, Wrap } from "./Home";

/** Shared layout for the standalone pages (FAQ, Founder, Notes, Reliability). */
export function PageShell({
  eyebrow,
  title,
  intro,
  children,
  contactTitle = "Have a project *in mind?*",
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  children: React.ReactNode;
  contactTitle?: string;
}) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [title]);

  return (
    <main className="relative min-h-screen bg-bg text-text">
      <Nav />
      <section className="pt-[76px]">
        <Wrap className="pt-16 pb-16 md:pt-24 md:pb-24">
          <Link to="/" className="inline-flex min-h-[44px] items-center gap-1.5 text-sm text-text-subtle hover:text-text-heading">
            <ArrowLeft className="h-4 w-4" /> Home
          </Link>
          <div className="mt-10">
            <Eyebrow>{eyebrow}</Eyebrow>
            <RevealTitle
              as="h1"
              text={title}
              className="mt-6 max-w-[1100px] font-display text-[48px] font-medium leading-[1.02] tracking-[-0.03em] text-text-heading sm:text-[68px] lg:text-[88px]"
            />
            {intro && <p className="mt-8 max-w-[620px] text-lg leading-relaxed text-text-muted md:text-xl">{intro}</p>}
          </div>
        </Wrap>
      </section>
      {children}
      <Contact title={contactTitle} />
      <Footer />
    </main>
  );
}

export function PageBlock({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <section className={`border-t border-border py-20 md:py-28 ${className}`}>
      <Wrap>{children}</Wrap>
    </section>
  );
}
