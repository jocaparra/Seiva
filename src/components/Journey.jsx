import { Reveal, Titulo } from "./shared.jsx";
import JourneyArt from "./JourneyArt.jsx";

export default function Journey({ content }) {
  const j = content.journey;
  return (
    <section id={j.id} className="secao !pb-0">
      <div className="container-s"><Titulo partes={j.title} /></div>
      <ol className="mt-12">
        {j.steps.map((s, i) => (
          <li key={s.title} className="border-t border-line">
            <Reveal className="container-s grid gap-8 py-12 md:py-16 lg:grid-cols-2 lg:items-center lg:gap-16">
              <div>
                <span className="text-[15px] font-medium tabular-nums text-action">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 font-display text-[28px] font-medium leading-[1.15] tracking-[-0.02em] md:text-[34px]">{s.title}</h3>
                <p className="mt-4 max-w-[30rem] text-mute">{s.text}</p>
              </div>
              <figure>
                <JourneyArt id={s.art} label={s.alt} />
                <figcaption className="mt-2 text-[14px] text-mute">{j.legenda}</figcaption>
              </figure>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
