"use client";

import { useState } from "react";
import Link from "next/link";
import { CalendarDays, Check, ClipboardList, Globe2, HeartHandshake, Layers3, MessageSquareText, MonitorSmartphone, Plus, SlidersHorizontal, Stethoscope } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroVisual from "@/components/HeroVisual";
import ServiceCard from "@/components/ServiceCard";
import ConsultationModal from "@/components/ConsultationModal";
import { SERVICES } from "@/lib/data";

const clients = [
  "Sandeep Kumar",
  "Satyajeet Acharya",
  "Gochayat",
  "NB Panda",
  "Lingaraj",
  "Kishore",
  "Angle Heathcare",
  "Shaswat Mishra",
];

const steps = [
  { icon: MessageSquareText, title: "First, we listen.", copy: "Tell us about your specialty, your patients, and the way your practice works." },
  { icon: SlidersHorizontal, title: "Then, we make a plan.", copy: "Align on the right features, design direction, scope, and cost before development starts." },
  { icon: MonitorSmartphone, title: "You see it take shape.", copy: "Review the design and key workflows together, with room for thoughtful refinements." },
  { icon: HeartHandshake, title: "Launch with clarity.", copy: "Plan the handover, team training, and ongoing support your practice will need." },
];
const questions = [
  { question: "Can I start with just a doctor portfolio?", answer: "Yes. Your website can be a standalone project, focused on your profile, expertise, clinic details, and appointment enquiries. We can discuss clinic software separately whenever you need it." },
  { question: "Can the clinic software fit the way my team works?", answer: "We start by understanding your reception, consultation, and billing workflows. Your proposal will define the features and any customisation needed, so you know what is included before development begins." },
  { question: "How much does a project cost?", answer: "Pricing depends on the scope: the pages or modules you need, integrations, content, and support. After our initial discussion, we prepare a proposal with deliverables, cost, and an estimated timeline." },
  { question: "How do we discuss patient data and privacy?", answer: "Data access, hosting, backups, and any applicable privacy requirements should be agreed during scoping, before real patient information is introduced. Use only sample data when exploring the public demo." },
];

export default function HomePage() {
  const [consultation, setConsultation] = useState<string | null>(null);
  return (
    <div className="premium-site">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar onOpenConsultation={() => setConsultation("Doctor Website")} />
      <main id="main-content">
        <section className="premium-hero">
          <div className="site-container hero-layout">
            <div className="hero-copy">
              <div className="eyebrow"><span className="eyebrow-mark"><Plus size={14} aria-hidden="true" /></span> A thoughtful partner for your practice</div>
              <h1>You care for people.<br />We care for your<br /><span className="editorial-accent">digital practice.</span></h1>
              <p>Exceptional doctor portfolios. Intuitive clinic software. Thoughtfully designed to reflect your expertise and simplify your everyday.</p>
              <div className="hero-actions"><button type="button" className="premium-button button-teal" onClick={() => setConsultation("Doctor Website")}>Let’s build your practice</button><Link href="/demo" className="premium-button button-outline">Explore clinic demo</Link></div>
              <div className="hero-footnote"><Check size={16} aria-hidden="true" /><span>A conversation first. A clear plan next.</span></div>
            </div>
            <HeroVisual />
          </div>
        </section>
        <section className="practice-strip" aria-label="Our focus"><div className="site-container"><span>Healthcare is our focus.<br /><strong>Your practice is our priority.</strong></span><div><Stethoscope aria-hidden="true" /> Independent doctors</div><div><Plus aria-hidden="true" /> Specialist practices</div><div><Layers3 aria-hidden="true" /> Growing clinics</div></div></section>

        <section id="solutions" className="section-space site-container">
          <div className="section-heading"><div><span className="eyebrow">Two solutions. One thoughtful partner.</span><h2>A better presence.<br />A smoother practice.</h2></div><p>Make it easier for patients to find you.<br className="desktop-break" /> Make it simpler for your team to care for them.</p></div>
          <div className="solution-grid">
            <article className="solution-card portfolio-solution"><div className="solution-icon"><Globe2 aria-hidden="true" /></div><span className="eyebrow">FOR YOUR PROFESSIONAL PRESENCE</span><h3>A portfolio worthy<br />of your expertise.</h3><p>A considered, personal website that helps patients understand who you are, how you care, and where to find you.</p><ul className="feature-list"><li><Check aria-hidden="true" /> Your qualifications, specialty, and story</li><li><Check aria-hidden="true" /> Clinic locations and consultation timings</li><li><Check aria-hidden="true" /> Mobile-friendly appointment enquiries</li></ul><Link href="/services/doctor-website-development" className="premium-button button-outline">Discover doctor portfolios</Link><div className="solution-bottom"><MonitorSmartphone aria-hidden="true" /><span>Your own identity. On every screen.</span></div></article>
            <article className="solution-card clinic-solution"><div className="solution-icon"><ClipboardList aria-hidden="true" /></div><span className="eyebrow">FOR YOUR EVERYDAY OPERATIONS</span><h3>Less administration.<br />More room for care.</h3><p>Bring your daily clinic workflows into one considered workspace, shaped around your team and your practice.</p><ul className="feature-list"><li><Check aria-hidden="true" /> Appointments and reception queues</li><li><Check aria-hidden="true" /> Patient records and prescription workflows</li><li><Check aria-hidden="true" /> Billing and practice administration</li></ul><Link href="/services/clinical-management-system" className="premium-button button-white">Discover clinic software</Link><div className="solution-bottom"><CalendarDays aria-hidden="true" /><span>From the first appointment to the follow-up.</span></div></article>
          </div>
          <details id="services" className="mt-6 rounded-xl border border-brand-border px-4 sm:px-5">
            <summary className="cursor-pointer py-4 font-medium text-brand-teal hover:underline">Explore all services</summary>
            <div className="grid gap-3 pb-4 sm:grid-cols-2 lg:grid-cols-3">
              {SERVICES.map((service) => <ServiceCard key={service.id} service={service} />)}
            </div>
          </details>
        </section>

        <section className="care-section"><div className="site-container care-layout"><div><span className="eyebrow">The details make the difference</span><h2>Professional by design.<br /><span className="editorial-accent">Personal by approach.</span></h2><p>Healthcare technology should feel clear, considered, and easy to use. That starts with understanding the people on both sides of the screen.</p><Link href="/about" className="text-link">Meet your technology partner</Link></div><div className="principle-list">{[
          { icon: Stethoscope, title: "Your specialty comes first", text: "Your website should reflect your practice and explain your expertise in language patients understand." },
          { icon: MonitorSmartphone, title: "Clarity on every screen", text: "Readable layouts, simple navigation, and considered mobile experiences help people find what they need." },
          { icon: HeartHandshake, title: "Clear expectations, from day one", text: "Agree the scope, ownership, handover, and support arrangements before your project begins." },
        ].map(item => <div className="principle" key={item.title}><item.icon aria-hidden="true" /><div><h3>{item.title}</h3><p>{item.text}</p></div></div>)}</div></div></section>

        <section id="approach" className="section-space site-container"><div className="section-heading"><div><span className="eyebrow">A clear path forward</span><h2>Good work starts<br />with understanding.</h2></div><p>From the first conversation to launch,<br className="desktop-break" /> a process you can be part of.</p></div><div className="process-grid">{steps.map(step => <article key={step.title}><div className="process-icon"><step.icon aria-hidden="true" /></div><h3>{step.title}</h3><p>{step.copy}</p></article>)}</div></section>

        <section className="faq-section site-container"><div><span className="eyebrow">Before we begin</span><h2>A little more clarity.</h2><p>Have something else in mind?</p><button type="button" className="text-link" onClick={() => setConsultation("Other Healthcare IT Services")}>Talk it through with us</button></div><div className="faq-list">{questions.map(item => <details key={item.question}><summary>{item.question}<Plus size={18} aria-hidden="true" /></summary><p>{item.answer}</p></details>)}</div></section>

        <section id="clients" className="site-container pb-14 sm:pb-20" aria-labelledby="clients-heading">
          <h2 id="clients-heading" className="mb-5 sm:mb-6">Our clients</h2>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {clients.map((client) => (
              <li key={client} className="flex items-center rounded-lg border border-brand-border bg-brand-lightgrey/60 px-3 py-3 text-sm font-medium sm:px-4 sm:text-base">
                {client}
              </li>
            ))}
          </ul>
        </section>

        <section id="contact" className="site-container closing-section"><div className="closing-card"><div><span className="eyebrow">Your next chapter starts here</span><h2>Let’s build something<br /><span className="editorial-accent">worthy of your practice.</span></h2><p>Tell us where you are today, and where you want to go.</p></div><div><button type="button" className="premium-button button-white" onClick={() => setConsultation("Doctor Website")}>Start a conversation</button><span className="closing-note">Doctor portfolio or clinic software.<br />We’ll find the right place to start.</span></div></div></section>
      </main>
      <Footer />
      <ConsultationModal isOpen={consultation !== null} onClose={() => setConsultation(null)} defaultService={consultation ?? undefined} />
    </div>
  );
}
