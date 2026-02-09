"use client";

import { Button } from "@/components/ui/button";
import { OwlMark } from "@/components/OwlMark";

const getWhatsappUrl = () =>
  process.env.NEXT_PUBLIC_WHATSAPP_URL ?? "https://wa.me/55SEUNUMERO";

type HeroProps = {
  onDiagnoseClick: () => void;
};

export function Hero({ onDiagnoseClick }: HeroProps) {
  return (
    <section className="section pt-24">
      <div className="container-default grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <p className="section-title">Consultoria estratégica & growth</p>
          <h1 className="text-4xl font-semibold leading-tight text-white md:text-6xl">
            Estratégia que vira demanda. Demanda que vira venda.
          </h1>
          <p className="text-lg text-base-200">
            Plano prático para transformar Instagram + WhatsApp em um canal previsível de
            clientes — sem achismo e sem dica genérica.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button size="lg" onClick={onDiagnoseClick}>
              Quero meu diagnóstico
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href={getWhatsappUrl()} target="_blank" rel="noreferrer">
                Falar no WhatsApp
              </a>
            </Button>
          </div>
          <div className="flex flex-wrap gap-6 text-sm text-base-200">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-white/60" />
              Estratégia aplicada
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-white/60" />
              Consultoria premium
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-white/60" />
              Execução guiada
            </div>
          </div>
        </div>
        <div className="relative flex justify-center">
          <div className="absolute inset-0 rounded-[40px] bg-gradient-to-br from-white/5 to-transparent blur-2xl" />
          <div className="glass-card relative flex h-[360px] w-[320px] items-center justify-center md:h-[420px] md:w-[360px]">
            <OwlMark className="h-40 w-40" />
          </div>
        </div>
      </div>
    </section>
  );
}
