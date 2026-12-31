"use client";

import { useState } from "react";
import Link from "next/link";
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

export default function HomePage() {
  const [consultationOpen, setConsultationOpen] = useState(false);

  return (
    <div className="premium-site">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar onOpenConsultation={() => setConsultationOpen(true)} />

      <main id="main-content">
        <section className="premium-hero">
          <div className="site-container hero-layout">
            <div className="hero-copy">
              <h1>Websites and software for <span>healthcare</span></h1>
              <p>Help patients find your practice and manage appointments, records, and billing in one place.</p>
              <div className="hero-actions">
                <a href="#services" className="premium-button button-teal">Explore services</a>
                <Link href="/demo" className="premium-button button-outline">Try the clinic demo</Link>
              </div>
            </div>
            <HeroVisual />
          </div>
        </section>

        <section id="services" className="site-container py-12 sm:py-16" aria-labelledby="services-heading">
          <h2 id="services-heading" className="mb-6 sm:mb-8">Our services</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => <ServiceCard key={service.id} service={service} />)}
          </div>
        </section>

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

        <section id="contact" className="border-t border-brand-border bg-[#edf5f1]" aria-labelledby="contact-heading">
          <div className="site-container flex flex-col items-start justify-between gap-5 py-9 sm:flex-row sm:items-center sm:py-12">
            <div>
              <h2 id="contact-heading">Have a project in mind?</h2>
              <p className="mt-2 text-brand-muted">Tell us what your practice needs.</p>
            </div>
            <Link href="/contact" className="premium-button button-teal shrink-0">Contact us</Link>
          </div>
        </section>
      </main>

      <Footer />
      <ConsultationModal isOpen={consultationOpen} onClose={() => setConsultationOpen(false)} />
    </div>
  );
}
