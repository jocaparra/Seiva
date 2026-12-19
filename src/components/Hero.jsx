import { Button } from "@/components/ui/button";
import { CtaButton, Titulo, Reveal } from "./shared.jsx";
import Logos from "./Logos.jsx";

export default function Hero({ content }) {
  const h = content.hero;
  return (
    <section id="top" className="pb-12 pt-16 md:pb-16 md:pt-24">
      <div className="container-s">
        <Titulo as="h1" partes={h.title} className="max-w-[18ch] font-display font-medium leading-[1.04] tracking-[-0.035em] text-ink [font-size:clamp(2.5rem,6.4vw,4.75rem)] [text-wrap:balance]" />
        <Reveal as="p" delay={80} className="mt-6 max-w-[36rem] text-[18px] text-mute md:text-[20px]">{h.subtitle}</Reveal>
        <Reveal delay={140} className="mt-8 flex flex-col gap-3 sm:flex-row">
          <CtaButton content={content} />
          <Button asChild variant="outline" size="lg"><a href={h.secundario.href}>{h.secundario.label}</a></Button>
        </Reveal>
        {/* apoiadores: ocultos até content.logos.visivel ser true (logos brancas, por isso o fundo escuro) */}
        {content.logos.visivel ? <div className="on-dark mt-12 rounded-2xl bg-deep p-6"><Logos content={content} /></div> : null}
      </div>
    </section>
  );
}
