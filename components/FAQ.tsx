import { faqs } from "@/data/content";
import { SectionWrapper } from "@/components/SectionWrapper";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from "@/components/ui/accordion";

export function FAQ() {
  return (
    <section id="faq" className="section">
      <SectionWrapper className="container-default space-y-10">
        <div>
          <p className="section-title">FAQ</p>
          <h2 className="section-heading">Perguntas comuns antes de começar</h2>
        </div>
        <Accordion type="single" collapsible className="space-y-2">
          {faqs.map((faq) => (
            <AccordionItem key={faq.question} value={faq.question}>
              <AccordionTrigger>{faq.question}</AccordionTrigger>
              <AccordionContent>{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </SectionWrapper>
    </section>
  );
}
