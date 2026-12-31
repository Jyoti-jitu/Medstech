"use client";

import { useState } from "react";
import Link from "next/link";
import { Building2, Cpu, Smartphone, Stethoscope } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroVisual from "@/components/HeroVisual";
import ServiceCard from "@/components/ServiceCard";
import ProductCard from "@/components/ProductCard";
import PlatformPreview from "@/components/PlatformPreview";
import WhyChooseUs from "@/components/WhyChooseUs";
import ProcessTimeline from "@/components/ProcessTimeline";
import PortfolioGrid from "@/components/PortfolioGrid";
import ContactForm from "@/components/ContactForm";
import ConsultationModal from "@/components/ConsultationModal";
import RequestDemoModal from "@/components/RequestDemoModal";
import { CAPABILITY_HIGHLIGHTS, COMPANY_INFO, CORE_VALUES, PRODUCTS, SERVICES } from "@/lib/data";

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

const sectionLinks = [
  { id: "capabilities", label: "Capabilities" },
  { id: "services", label: "Services" },
  { id: "products", label: "Products" },
  { id: "platform-preview", label: "Sample screens" },
  { id: "why-medstech", label: "Why MedsTech" },
  { id: "approach", label: "Our process" },
  { id: "work", label: "Portfolio" },
  { id: "clients", label: "Clients" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

const capabilityIcons = { Stethoscope, Building2, Smartphone, Cpu };

export default function HomePage() {
  const [consultationOpen, setConsultationOpen] = useState(false);
  const [demoProduct, setDemoProduct] = useState<string | null>(null);
  const openConsultation = () => setConsultationOpen(true);

  return (
    <div className="premium-site">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar onOpenConsultation={openConsultation} />

      <main id="main-content">
        <section className="premium-hero">
          <div className="site-container hero-layout">
            <div className="hero-copy">
              <h1>Websites and software for <span>healthcare</span></h1>
              <p>Help patients find your practice and manage appointments, records, and billing in one place.</p>
              <div className="hero-actions">
                <a href="#services" className="premium-button button-teal">Explore services</a>
                <button type="button" className="premium-button button-outline" onClick={openConsultation}>Book a consultation</button>
              </div>
              <Link href="/demo" className="text-link mt-3">Try the clinic demo</Link>
            </div>
            <HeroVisual />
          </div>
        </section>

        <nav className="border-b border-brand-border" aria-label="Homepage sections">
          <ul className="site-container flex flex-wrap gap-x-5 gap-y-1 py-2">
            {sectionLinks.map(({ id, label }) => (
              <li key={id}>
                <a href={`#${id}`} className="inline-flex min-h-10 items-center text-sm text-brand-muted hover:text-brand-red hover:underline">{label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <section id="capabilities" className="site-container py-9 sm:py-12" aria-labelledby="capabilities-heading">
          <h2 id="capabilities-heading" className="mb-5 sm:mb-6">Capabilities</h2>
          <div className="grid items-start gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {CAPABILITY_HIGHLIGHTS.map((capability) => {
              const Icon = capabilityIcons[capability.icon as keyof typeof capabilityIcons] ?? Cpu;
              return (
                <details key={capability.title} className="rounded-xl border border-brand-border bg-white px-4">
                  <summary className="cursor-pointer py-4 text-sm font-semibold text-brand-red hover:underline">
                    <Icon size={17} className="mx-1.5 inline-block align-text-bottom" aria-hidden="true" />
                    {capability.title}
                  </summary>
                  <div className="space-y-3 pb-4 text-sm leading-relaxed text-brand-muted">
                    <p>{capability.description}</p>
                    <ul className="list-disc space-y-1 pl-5">
                      {capability.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                    </ul>
                  </div>
                </details>
              );
            })}
          </div>
        </section>

        <section id="services" className="border-t border-brand-border bg-brand-lightgrey/50" aria-labelledby="services-heading">
          <div className="site-container py-9 sm:py-12">
            <div className="mb-5 flex flex-wrap items-baseline justify-between gap-x-4 sm:mb-6">
              <h2 id="services-heading">Our services</h2>
              <Link href="/services" className="text-link">All services</Link>
            </div>
            <div className="grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {SERVICES.map((service) => <ServiceCard key={service.id} service={service} />)}
            </div>
          </div>
        </section>

        <section id="products" className="site-container py-9 sm:py-12" aria-labelledby="products-heading">
          <div className="mb-5 flex flex-wrap items-baseline justify-between gap-x-4 sm:mb-6">
            <h2 id="products-heading">Our products</h2>
            <Link href="/products" className="text-link">All products</Link>
          </div>
          <div className="grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCTS.map((product) => (
              <ProductCard key={product.id} product={product} onRequestDemo={setDemoProduct} headingLevel={3} />
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-brand-border bg-brand-softred/50 px-5 py-4">
            <h3 className="font-semibold">Interactive clinic and hospital demo</h3>
            <Link href="/demo" className="premium-button button-teal">Open demo</Link>
          </div>
        </section>

        <section id="platform-preview" className="border-y border-brand-border bg-brand-lightgrey/50" aria-labelledby="preview-heading">
          <div className="site-container py-9 sm:py-12">
            <h2 id="preview-heading" className="mb-5">Sample screens</h2>
            <details className="rounded-xl border border-brand-border bg-white px-4 sm:px-6">
              <summary className="cursor-pointer py-4 font-semibold text-brand-red hover:underline">Explore clinic, hospital, and patient screens</summary>
              <div className="overflow-hidden pb-8 pt-3 sm:px-6">
                <p className="mb-4 text-sm text-brand-muted">These previews use sample data.</p>
                <PlatformPreview />
              </div>
            </details>
          </div>
        </section>

        <WhyChooseUs id="why-medstech" />
        <ProcessTimeline id="approach" />
        <PortfolioGrid id="work" />

        <section id="clients" className="border-t border-brand-border" aria-labelledby="clients-heading">
          <div className="site-container py-9 sm:py-12">
            <h2 id="clients-heading" className="mb-5 sm:mb-6">Our clients</h2>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {clients.map((client) => (
                <li key={client} className="flex items-center rounded-lg border border-brand-border bg-brand-lightgrey/60 px-3 py-3 text-sm font-medium sm:px-4 sm:text-base">
                  {client}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="about" className="border-y border-brand-border bg-brand-lightgrey/50" aria-labelledby="about-heading">
          <div className="site-container grid gap-6 py-9 sm:py-12 lg:grid-cols-2 lg:gap-10">
            <div>
              <h2 id="about-heading">About MedsTech</h2>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-brand-muted">{COMPANY_INFO.aboutDescription}</p>
              <div className="mt-4 space-y-2">
                {[
                  { title: "Our vision", description: COMPANY_INFO.vision },
                  { title: "Our mission", description: COMPANY_INFO.mission },
                ].map(({ title, description }) => (
                  <details key={title} className="rounded-lg border border-brand-border bg-white px-4">
                    <summary className="cursor-pointer py-3 text-sm font-semibold text-brand-red hover:underline">{title}</summary>
                    <p className="pb-3 text-sm leading-relaxed text-brand-muted">{description}</p>
                  </details>
                ))}
              </div>
              <Link href="/about" className="text-link mt-3">Company story, team, and milestones</Link>
            </div>
            <div>
              <h3 className="mb-3 text-lg font-semibold">Our values</h3>
              <div className="space-y-2">
                {CORE_VALUES.map((value) => (
                  <details key={value.title} className="rounded-lg border border-brand-border bg-white px-4">
                    <summary className="cursor-pointer py-3 text-sm font-semibold text-brand-red hover:underline">{value.title}</summary>
                    <p className="pb-3 text-sm leading-relaxed text-brand-muted">{value.description}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        <ContactForm headingLevel={2} onOpenConsultation={openConsultation} />
      </main>

      <Footer />
      <ConsultationModal isOpen={consultationOpen} onClose={() => setConsultationOpen(false)} />
      <RequestDemoModal isOpen={demoProduct !== null} productName={demoProduct ?? undefined} onClose={() => setDemoProduct(null)} />
    </div>
  );
}
