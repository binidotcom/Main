"use client";

import { useState } from "react";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Method } from "@/components/Method";
import { Cases } from "@/components/Cases";
import { Testimonials } from "@/components/Testimonials";
import { FAQ } from "@/components/FAQ";
import { CTA } from "@/components/CTA";
import { Footer } from "@/components/Footer";
import { WhatsAppFloating } from "@/components/WhatsAppFloating";
import { DiagnoseModal } from "@/components/DiagnoseModal";

export function LandingPage() {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-base-900 text-base-100">
      <Header />
      <main>
        <Hero onDiagnoseClick={() => setOpen(true)} />
        <Services />
        <Method />
        <Cases />
        <Testimonials />
        <FAQ />
        <CTA onDiagnoseClick={() => setOpen(true)} />
      </main>
      <Footer />
      <DiagnoseModal open={open} onOpenChange={setOpen} />
      <WhatsAppFloating />
    </div>
  );
}
