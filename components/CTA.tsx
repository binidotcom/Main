"use client";

import { Button } from "@/components/ui/button";

const getWhatsappUrl = () =>
  process.env.NEXT_PUBLIC_WHATSAPP_URL ?? "https://wa.me/55SEUNUMERO";

type CTAProps = {
  onDiagnoseClick: () => void;
};

export function CTA({ onDiagnoseClick }: CTAProps) {
  return (
    <section id="cta" className="section">
      <div className="container-default">
        <div className="glass-card flex flex-col items-start gap-6 p-10 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="section-title">Próximo passo</p>
            <h2 className="section-heading">Quer clareza e um plano que dá pra executar?</h2>
          </div>
          <div className="flex flex-wrap gap-4">
            <Button size="lg" onClick={onDiagnoseClick}>
              Agendar diagnóstico agora
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href={getWhatsappUrl()} target="_blank" rel="noreferrer">
                Falar no WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
