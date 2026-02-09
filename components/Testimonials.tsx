import { testimonials } from "@/data/content";
import { SectionWrapper } from "@/components/SectionWrapper";

export function Testimonials() {
  return (
    <section id="testimonials" className="section">
      <SectionWrapper className="container-default space-y-10">
        <div>
          <p className="section-title">Depoimentos</p>
          <h2 className="section-heading">Confiança construída na prática</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div key={testimonial.name} className="glass-card p-6">
              <p className="text-sm text-base-200">“{testimonial.text}”</p>
              <p className="mt-4 text-sm font-semibold text-white">
                {testimonial.name} — {testimonial.niche}
              </p>
            </div>
          ))}
        </div>
      </SectionWrapper>
    </section>
  );
}
