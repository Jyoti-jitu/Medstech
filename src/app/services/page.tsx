"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServiceCard from "@/components/ServiceCard";
import ConsultationModal from "@/components/ConsultationModal";
import { SERVICES } from "@/lib/data";

export default function ServicesPage() {
  const [consultationOpen, setConsultationOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar onOpenConsultation={() => setConsultationOpen(true)} />
      <main className="site-container flex-1 py-12 sm:py-16">
        <h1 className="text-4xl font-semibold tracking-tight">Services</h1>
        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => <ServiceCard key={service.id} service={service} />)}
        </div>
        <section className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-brand-border bg-brand-lightgrey/50 p-5">
          <div>
            <h2 className="text-lg font-semibold">Need a mix of services?</h2>
            <p className="mt-1 text-sm text-brand-muted">We can combine websites, practice software, and mobile apps around your needs.</p>
          </div>
          <button type="button" className="premium-button button-teal" onClick={() => setConsultationOpen(true)}>Book a consultation</button>
        </section>
      </main>
      <Footer />
      <ConsultationModal isOpen={consultationOpen} onClose={() => setConsultationOpen(false)} />
    </div>
  );
}
