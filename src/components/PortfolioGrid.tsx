"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Activity, CheckCircle2, Cpu, ExternalLink, Globe, Hospital, Layers, MapPin, Monitor, Smartphone, Sparkles, TrendingUp, X } from "lucide-react";
import { PORTFOLIO_ITEMS, type PortfolioItem } from "@/lib/data";

const CATEGORIES = [
  "All Projects",
  "Doctor Websites",
  "Clinical Software",
  "Hospital Software",
  "Android Applications",
  "iOS Applications",
  "Healthcare Automation",
  "Research Projects",
] as const;

const categoryIcons = {
  "Doctor Websites": Monitor,
  "Clinical Software": Activity,
  "Hospital Software": Hospital,
  "Android Applications": Smartphone,
  "iOS Applications": Smartphone,
  "Healthcare Automation": Layers,
  "Research Projects": Cpu,
};

export default function PortfolioGrid({ id }: { id?: string }) {
  const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]>("All Projects");
  const [activeModalItem, setActiveModalItem] = useState<PortfolioItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!activeModalItem || !dialog) return;

    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";

    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      opener?.focus();
    };
  }, [activeModalItem]);

  const filteredItems = selectedCategory === "All Projects"
    ? PORTFOLIO_ITEMS
    : PORTFOLIO_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <section id={id} className="site-container py-9 sm:py-12">
      <h2 className="mb-5 text-3xl font-semibold tracking-tight">Portfolio</h2>
      <div className="mb-5 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
        {CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setSelectedCategory(category)}
            aria-pressed={selectedCategory === category}
            className="min-h-10 rounded-lg border border-brand-border bg-white px-3 text-sm font-medium hover:border-brand-red aria-pressed:border-brand-red aria-pressed:bg-brand-softred aria-pressed:text-brand-red"
          >
            {category}
          </button>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {filteredItems.map((item) => {
          const Icon = categoryIcons[item.category];
          return (
            <article key={item.id} className="flex flex-col rounded-xl border border-brand-border bg-white p-4">
              <p className="mb-2 flex items-center gap-2 text-xs font-medium text-brand-muted">
                <Icon size={16} className="shrink-0 text-brand-red" aria-hidden="true" />
                {item.category}
              </p>
              <h3 className="mb-2 font-semibold leading-snug text-brand-charcoal">{item.title}</h3>
              <div className="mt-auto flex flex-wrap items-center gap-x-4">
                <button
                  type="button"
                  onClick={() => setActiveModalItem(item)}
                  aria-label={`Case details for ${item.title}`}
                  className="min-h-10 text-sm font-medium text-brand-red hover:underline"
                >
                  Case details
                </button>
                {item.liveUrl && (
                  <a href={item.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-brand-red hover:underline">
                    {item.liveUrlLabel || "Visit live website"}
                    <ExternalLink size={13} aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {activeModalItem && (
        <dialog
          ref={dialogRef}
          aria-labelledby="case-study-title"
          onCancel={(event) => { event.preventDefault(); setActiveModalItem(null); }}
          className="consultation-dialog m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl sm:p-8"
        >
          <button
            type="button"
            onClick={() => setActiveModalItem(null)}
            aria-label="Close case study"
            className="absolute top-5 right-5 p-2 rounded-full text-brand-muted hover:text-brand-charcoal hover:bg-brand-lightgrey transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="mb-2 flex flex-wrap items-center gap-2 pr-10">
            <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-brand-softred text-brand-red">
              {activeModalItem.category}
            </span>
            {activeModalItem.badge && (
              <span className="px-2.5 py-1 rounded-full text-xs font-extrabold bg-brand-red text-white flex items-center gap-1 shadow-xs">
                <Sparkles className="w-3 h-3" />
                {activeModalItem.badge}
              </span>
            )}
            {activeModalItem.metrics && (
              <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-300 flex items-center gap-1">
                <TrendingUp className="w-3.5 h-3.5 text-emerald-700" />
                {activeModalItem.metrics}
              </span>
            )}
          </div>

          <h3 id="case-study-title" className="text-xl sm:text-2xl font-extrabold text-brand-charcoal tracking-tight mt-1">
            {activeModalItem.title}
          </h3>

          <div className="mt-2 text-xs text-brand-muted space-y-0.5">
            <div>
              <span className="font-semibold text-brand-charcoal">Client / Practice:</span> {activeModalItem.clientType}
            </div>
            {activeModalItem.location && (
              <div className="flex items-center gap-1.5 text-brand-muted">
                <MapPin className="w-3.5 h-3.5 text-brand-red shrink-0" />
                <span>{activeModalItem.location}</span>
              </div>
            )}
          </div>

          <div className="mt-5 space-y-4 text-xs sm:text-sm">
            <p className="leading-relaxed text-brand-muted">{activeModalItem.description}</p>

            <div className="p-4 rounded-2xl bg-brand-lightgrey border border-brand-border/50">
              <div className="font-bold text-brand-charcoal mb-1 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-brand-red"></span>
                The challenge
              </div>
              <p className="text-brand-muted leading-relaxed">
                {activeModalItem.challenge}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-brand-softred/40 border border-brand-red/20">
              <div className="font-bold text-brand-red mb-1 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-brand-red" />
                The solution
              </div>
              <p className="text-brand-charcoal/90 leading-relaxed">
                {activeModalItem.solution}
              </p>
            </div>

            <div>
              <h4 className="font-bold text-brand-charcoal text-xs uppercase tracking-wider mb-2">
                Key features
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {activeModalItem.features.map((feat, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-brand-charcoal">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-bold text-brand-charcoal text-xs uppercase tracking-wider mb-2">
                Technology
              </h4>
              <div className="flex flex-wrap gap-2">
                {activeModalItem.technologies.map((t, i) => (
                  <span
                    key={i}
                    className="text-xs font-mono font-semibold px-2.5 py-1 rounded-lg bg-brand-charcoal text-white"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 pt-5 border-t border-brand-border/60 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {activeModalItem.liveUrl && (
                <a
                  href={activeModalItem.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-brand-red hover:bg-brand-darkred text-white text-xs font-bold flex items-center gap-1.5 shadow-md shadow-brand-red/20 transition-all hover:scale-105"
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>{activeModalItem.liveUrlLabel || "Visit Live Website"}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
              <Link
                href="/contact"
                className="px-4 py-2.5 rounded-xl bg-brand-softred text-brand-red hover:bg-brand-red hover:text-white border border-brand-red/30 text-xs font-bold transition-all"
              >
                Inquire About Solution
              </Link>
            </div>
            <button
              onClick={() => setActiveModalItem(null)}
              className="px-5 py-2.5 rounded-xl bg-brand-charcoal text-white text-xs font-semibold hover:bg-brand-darker transition-colors"
            >
              Close Case Study
            </button>
          </div>
        </dialog>
      )}
    </section>
  );
}
