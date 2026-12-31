"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { DEVELOPMENT_PROCESS } from "@/lib/data";

const STAGE_DURATION_MS = 6000;

export default function ProcessTimeline({ id }: { id?: string }) {
  const [activeStep, setActiveStep] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.2 });
  const reduceMotion = useReducedMotion();
  const isPlaying = isInView && !isPaused && !isHovered && reduceMotion === false;
  const stage = DEVELOPMENT_PROCESS[activeStep];

  useEffect(() => {
    if (!isPlaying) return;

    const timer = window.setTimeout(() => {
      setActiveStep((previous) => (previous + 1) % DEVELOPMENT_PROCESS.length);
    }, STAGE_DURATION_MS);

    return () => window.clearTimeout(timer);
  }, [activeStep, isPlaying]);

  const selectStep = (index: number) => {
    setIsPaused(true);
    setActiveStep(index);
  };

  return (
    <section id={id} ref={sectionRef} className="border-y border-brand-border bg-brand-lightgrey/50" onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
      <div className="site-container py-9 sm:py-12">
        <h2 className="mb-5 text-3xl font-semibold tracking-tight sm:mb-6">Our process</h2>

        <div className="mb-4 grid grid-cols-2 gap-2 sm:grid-cols-4 xl:grid-cols-7" role="group" aria-label="Development stages">
          {DEVELOPMENT_PROCESS.map((step, index) => (
            <button
              key={step.step}
              type="button"
              onClick={() => selectStep(index)}
              onFocus={() => setIsPaused(true)}
              aria-pressed={activeStep === index}
              className="min-h-11 rounded-lg border border-brand-border bg-white px-2 py-2 text-sm font-medium hover:border-brand-red aria-pressed:border-brand-red aria-pressed:bg-brand-softred aria-pressed:text-brand-red"
            >
              {step.title}
            </button>
          ))}
        </div>

        <div className="rounded-xl border border-brand-border bg-white p-4 sm:p-5">
          <div aria-live={isPlaying ? "off" : "polite"}>
            <h3 className="font-semibold">{stage.step}. {stage.title}</h3>
            <p className="mt-1 text-sm font-medium text-brand-red">{stage.tagline}</p>
            <p className="mt-1 max-w-3xl text-sm leading-relaxed text-brand-muted">{stage.description}</p>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              disabled={activeStep === 0}
              onClick={() => selectStep(activeStep - 1)}
              onFocus={() => setIsPaused(true)}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-brand-border px-3 text-sm font-medium disabled:opacity-40"
            >
              <ArrowLeft size={15} aria-hidden="true" /> Previous
            </button>
            <button
              type="button"
              disabled={activeStep === DEVELOPMENT_PROCESS.length - 1}
              onClick={() => selectStep(activeStep + 1)}
              onFocus={() => setIsPaused(true)}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-brand-red bg-brand-softred px-3 text-sm font-medium text-brand-red disabled:opacity-40"
            >
              Next <ArrowRight size={15} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setIsPaused((paused) => !paused)}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-brand-border px-3 text-sm font-medium motion-reduce:hidden"
            >
              {isPaused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
              {isPaused ? "Play walkthrough" : "Pause walkthrough"}
            </button>
          </div>
          {isPlaying && (
            <div className="mt-4 h-1 overflow-hidden rounded-full bg-brand-lightgrey" aria-hidden="true">
              <motion.div
                key={activeStep}
                className="h-full origin-left rounded-full bg-brand-red"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: STAGE_DURATION_MS / 1000, ease: "linear" }}
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
