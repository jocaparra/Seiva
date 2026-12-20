import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Reveal, Titulo } from "./shared.jsx";

export default function Perguntas({ content }) {
  const p = content.perguntas;
  return (
    <section id={p.id} className="secao">
      <div className="container-s grid gap-8 lg:grid-cols-[2fr_3fr] lg:gap-16">
        <Titulo partes={p.title} />
        <Reveal>
          {/* sem quadro, no mesmo fundo da página, só com as linhas entre as perguntas; a primeira começa aberta */}
          <Accordion type="single" collapsible defaultValue="0" className="border-t border-line">
            {p.itens.map((it, i) => (
              <AccordionItem key={it.p} value={String(i)}>
                <AccordionTrigger>{it.p}</AccordionTrigger>
                <AccordionContent>{it.r}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
