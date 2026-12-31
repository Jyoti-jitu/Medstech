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
      </main>
      <Footer />
      <ConsultationModal isOpen={consultationOpen} onClose={() => setConsultationOpen(false)} />
    </div>
  );
}
