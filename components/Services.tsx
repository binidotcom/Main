import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { services } from "@/data/content";
import { SectionWrapper } from "@/components/SectionWrapper";

export function Services() {
  return (
    <section id="services" className="section">
      <SectionWrapper className="container-default space-y-10">
        <div>
          <p className="section-title">Serviços estratégicos</p>
          <h2 className="section-heading">Estruturas sob medida para crescer com previsibilidade</h2>
          <p className="mt-4 max-w-2xl text-base-200">
            Cada entrega é pensada para gerar clareza, execução e conversão. Você escolhe o
            nível de profundidade, mantendo consistência e foco no que move receita.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {services.map((service) => (
            <Card key={service.title} className="bg-white/5">
              <CardHeader>
                <CardTitle>{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-base-200">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </SectionWrapper>
    </section>
  );
}
