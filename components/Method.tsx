import { methodSteps } from "@/data/content";
import { SectionWrapper } from "@/components/SectionWrapper";
import { OwlMark } from "@/components/OwlMark";

export function Method() {
  return (
    <section id="method" className="section relative overflow-hidden">
      <div className="absolute right-10 top-10 hidden lg:block">
        <OwlMark watermark className="h-56 w-56" />
      </div>
      <SectionWrapper className="container-default space-y-12">
        <div>
          <p className="section-title">Método</p>
          <h2 className="section-heading">Um processo claro, sem ruído e com foco em conversão</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {methodSteps.map((step) => (
            <div key={step.number} className="glass-card p-6">
              <p className="text-xs uppercase tracking-[0.3em] text-base-200">
                {step.number}
              </p>
              <h3 className="mt-4 text-xl font-semibold text-white">{step.title}</h3>
              <p className="mt-2 text-sm text-base-200">{step.description}</p>
            </div>
          ))}
        </div>
      </SectionWrapper>
    </section>
  );
}
