"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Check, ArrowRight, Layers, Pause, Play } from "lucide-react";
import { DEVELOPMENT_PROCESS } from "@/lib/data";

const STAGE_DURATION_MS = 6000;

export default function ProcessTimeline() {
  const [activeStep, setActiveStep] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.2 });
  const reduceMotion = useReducedMotion();
  const isPlaying = isInView && !isPaused && !isHovered && reduceMotion === false;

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

  const stageAnimation = {
    initial: { opacity: reduceMotion ? 1 : 0, y: reduceMotion ? 0 : 8 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduceMotion ? 0 : 0.7, ease: "easeOut" as const },
  };

  return (
    <section
      ref={sectionRef}
      className="py-20 bg-white"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-brand-softred text-brand-red mb-3">
            <Layers className="w-3.5 h-3.5" />
            Methodology & Governance
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-charcoal tracking-tight">
            Our 7-Stage Development Lifecycle
          </h2>
          <p className="text-sm sm:text-base text-brand-muted mt-3 leading-relaxed">
            A structured, transparent engineering process ensuring clinical accuracy, timely milestones, and zero operational disruption to your practice.
          </p>
        </div>

        {/* Desktop Horizontal Stepper Bar */}
        <div className="hidden lg:grid grid-cols-7 gap-2 mb-10 p-2 rounded-2xl bg-brand-lightgrey border border-brand-border/60">
          {DEVELOPMENT_PROCESS.map((step, idx) => {
            const isSelected = activeStep === idx;
            return (
              <button
                key={step.step}
                onClick={() => selectStep(idx)}
                onFocus={() => setIsPaused(true)}
                aria-pressed={isSelected}
                className={`py-3 px-2 rounded-xl text-center transition-colors duration-700 motion-reduce:transition-none ${
                  isSelected
                    ? "bg-white shadow-md border border-brand-red/30 scale-102"
                    : "hover:bg-white/60 text-brand-muted"
                }`}
              >
                <div
                  className={`text-[10px] font-mono font-extrabold ${
                    isSelected ? "text-brand-red" : "text-brand-muted"
                  }`}
                >
                  PHASE {step.step}
                </div>
                <div
                  className={`text-xs font-bold truncate mt-0.5 ${
                    isSelected ? "text-brand-charcoal" : "text-brand-charcoal/80"
                  }`}
                >
                  {step.title}
                </div>
              </button>
            );
          })}
        </div>

        {!reduceMotion && (
          <div className="mb-5 flex items-center justify-between gap-4">
            <div className="flex-1 h-1 overflow-hidden rounded-full bg-brand-lightgrey" aria-hidden="true">
              {isPlaying && (
                <motion.div
                  key={activeStep}
                  className="h-full origin-left rounded-full bg-brand-red"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: STAGE_DURATION_MS / 1000, ease: "linear" }}
                />
              )}
            </div>
            <button
              type="button"
              onClick={() => setIsPaused((paused) => !paused)}
              className="inline-flex items-center gap-2 rounded-lg border border-brand-border px-3 py-2 text-xs font-semibold text-brand-charcoal hover:bg-brand-lightgrey"
            >
              {isPaused ? <Play className="h-3.5 w-3.5" aria-hidden="true" /> : <Pause className="h-3.5 w-3.5" aria-hidden="true" />}
              {isPaused ? "Play walkthrough" : "Pause walkthrough"}
            </button>
          </div>
        )}

        {/* Active Stage Detailed Spotlight */}
        <div className="bg-gradient-to-br from-brand-lightgrey to-white rounded-3xl p-6 sm:p-10 border border-brand-border/80 shadow-card">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <motion.div key={`stage-${activeStep}`} {...stageAnimation} className="lg:col-span-4 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 text-brand-red font-mono font-extrabold text-sm mb-2">
                <span className="w-8 h-8 rounded-xl bg-brand-softred flex items-center justify-center text-brand-red font-bold text-sm">
                  {DEVELOPMENT_PROCESS[activeStep].step}
                </span>
                <span>STAGE {DEVELOPMENT_PROCESS[activeStep].step} OF 07</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-brand-charcoal tracking-tight">
                {DEVELOPMENT_PROCESS[activeStep].title}
              </h3>
              <p className="text-sm font-semibold text-brand-red mt-1">
                {DEVELOPMENT_PROCESS[activeStep].tagline}
              </p>
            </motion.div>

            <div className="lg:col-span-8 space-y-4">
              <motion.p key={`description-${activeStep}`} {...stageAnimation} className="text-sm sm:text-base text-brand-charcoal/90 leading-relaxed bg-white p-5 rounded-2xl border border-brand-border/50 shadow-xs">
                {DEVELOPMENT_PROCESS[activeStep].description}
              </motion.p>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <div className="flex items-center gap-2 text-xs text-brand-muted font-medium">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>Clinical stakeholder alignment before next phase</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    disabled={activeStep === 0}
                    onClick={() => selectStep(Math.max(0, activeStep - 1))}
                    onFocus={() => setIsPaused(true)}
                    className="px-3 py-1.5 rounded-lg border border-brand-border text-xs font-semibold text-brand-charcoal disabled:opacity-30 hover:bg-white transition-colors"
                  >
                    Previous Phase
                  </button>
                  <button
                    disabled={activeStep === DEVELOPMENT_PROCESS.length - 1}
                    onClick={() => selectStep(Math.min(DEVELOPMENT_PROCESS.length - 1, activeStep + 1))}
                    onFocus={() => setIsPaused(true)}
                    className="px-4 py-1.5 rounded-lg bg-brand-red text-white text-xs font-semibold disabled:opacity-30 hover:bg-brand-darkred transition-colors flex items-center gap-1"
                  >
                    <span>Next Phase</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Vertical Stepper List */}
        <div className="lg:hidden mt-8 space-y-3">
          {DEVELOPMENT_PROCESS.map((s, idx) => (
            <button
              type="button"
              key={s.step}
              onClick={() => selectStep(idx)}
              onFocus={() => setIsPaused(true)}
              aria-pressed={activeStep === idx}
              className={`w-full text-left p-4 rounded-2xl border transition-colors duration-700 motion-reduce:transition-none cursor-pointer ${
                activeStep === idx
                  ? "bg-brand-softred/40 border-brand-red"
                  : "bg-white border-brand-border/70"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-brand-red">STEP {s.step}</span>
                <span className="text-xs font-bold text-brand-charcoal">{s.title}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
