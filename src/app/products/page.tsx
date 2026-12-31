"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import PlatformPreview from "@/components/PlatformPreview";
import RequestDemoModal from "@/components/RequestDemoModal";
import ConsultationModal from "@/components/ConsultationModal";
import { PRODUCTS } from "@/lib/data";

export default function ProductsPage() {
  const [demoProduct, setDemoProduct] = useState<string | null>(null);
  const [consultationOpen, setConsultationOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar onOpenConsultation={() => setConsultationOpen(true)} />

      <main className="site-container flex-1 py-12 sm:py-16">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-4xl font-semibold tracking-tight">Products</h1>
          <Link href="/demo" className="premium-button button-teal">Try the clinic demo</Link>
        </div>

        <div className="mt-7 grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} onRequestDemo={setDemoProduct} />
          ))}
        </div>

        <details className="mt-8 rounded-xl border border-brand-border px-4 sm:px-6">
          <summary className="cursor-pointer py-4 font-medium text-brand-red hover:underline">View sample screens</summary>
          <div className="overflow-hidden pb-8 pt-5 sm:px-6">
            <PlatformPreview />
          </div>
        </details>

        <section className="mt-5 rounded-xl border border-brand-border bg-brand-lightgrey/50 p-5">
          <h2 className="text-lg font-semibold">Custom deployments</h2>
          <p className="mt-1 text-sm text-brand-muted">Discuss integrations with your billing tools, lab equipment, and existing software.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" className="premium-button button-teal" onClick={() => setDemoProduct("MedsTech Hospital")}>Request a hospital demo</button>
            <button type="button" className="premium-button button-outline" onClick={() => setConsultationOpen(true)}>Discuss your setup</button>
          </div>
        </section>
      </main>

      <Footer />
      <RequestDemoModal
        isOpen={demoProduct !== null}
        onClose={() => setDemoProduct(null)}
        productName={demoProduct ?? undefined}
      />
      <ConsultationModal isOpen={consultationOpen} onClose={() => setConsultationOpen(false)} />
    </div>
  );
}
