import { Reveal, Titulo, CtaButton } from "./shared.jsx";

export default function FinalBanner({ content }) {
  const b = content.finalBanner;
  return (
    <section id={b.id} className="secao">
      <div className="container-s">
        <Titulo partes={b.title} />
        <Reveal delay={100} className="mt-8"><CtaButton content={content} /></Reveal>
      </div>
    </section>
  );
}
