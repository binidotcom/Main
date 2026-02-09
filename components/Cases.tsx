"use client";

import { cases } from "@/data/content";
import { SectionWrapper } from "@/components/SectionWrapper";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "@/components/ui/dialog";

export function Cases() {
  return (
    <section id="cases" className="section">
      <SectionWrapper className="container-default space-y-10">
        <div>
          <p className="section-title">Cases & provas</p>
          <h2 className="section-heading">Resultados reais com foco em processo e clareza</h2>
          <p className="mt-4 max-w-2xl text-base-200">
            Exemplos anonimizados. Resultados variam conforme execução, nicho e maturidade do negócio.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {cases.map((item) => (
            <div key={item.title} className="glass-card flex h-full flex-col p-6">
              <h3 className="text-lg font-semibold text-white">{item.title}</h3>
              <div className="mt-4 space-y-3 text-sm text-base-200">
                <p>
                  <span className="text-white">Problema:</span> {item.problem}
                </p>
                <p>
                  <span className="text-white">O que foi feito:</span> {item.solution}
                </p>
                <p>
                  <span className="text-white">Resultado:</span> {item.result}
                </p>
              </div>
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="mt-6" variant="outline">
                    Ver prova
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Prova anonimizada</DialogTitle>
                    <DialogDescription>
                      Placeholder para imagem ou vídeo com dados ocultos.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="mt-6 flex h-48 items-center justify-center rounded-2xl border border-dashed border-white/20 bg-white/5 text-sm text-base-200">
                    Conteúdo protegido / borrado
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          ))}
        </div>
      </SectionWrapper>
    </section>
  );
}
