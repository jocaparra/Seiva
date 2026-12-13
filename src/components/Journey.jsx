import { Reveal, Img } from "./shared.jsx";
import JourneyArt from "./JourneyArt.jsx";

// Cada etapa é um cartão que ocupa a tela. Ao rolar, o próximo sobe e cobre o anterior
// (cartões "sticky" empilhados, com um pequeno desnível no topo para ver a pilha).
const TOPO = 20; // px: distância do primeiro cartão ao topo da janela
const DESNIVEL = 12; // px: quanto cada cartão seguinte fica abaixo do anterior

export default function Journey({ content }) {
  const j = content.journey;
  const n = j.steps.length;
  return (
    <section id={j.id} className="secao">
      <div className="container-s">
        <Reveal as="h2" className="h-section max-w-[16ch]">{j.title}</Reveal>
        <ol className="mt-12 lg:mt-[5svh]">
          {j.steps.map((s, i) => (
            <li
              key={s.title}
              className={`sticky ${i < n - 1 ? "mb-[14svh]" : ""}`}
              style={{ top: TOPO + i * DESNIVEL, zIndex: i + 1 }}
            >
              <article
                aria-label={`${i + 1} de ${n}: ${s.title}`}
                className={`grainy grid min-h-[calc(100svh-96px)] content-start gap-8 lg:content-normal rounded-3xl p-6 shadow-[0_-18px_40px_-24px_rgba(15,42,46,0.35)] md:p-10 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-14 lg:p-14`}
              >
                <div className="flex flex-col lg:max-w-[30rem] lg:self-center">
                  <span className="font-display text-[15px] font-medium text-action">{String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}</span>
                  <h3 className="mt-3 font-display text-[34px] font-medium leading-[1.08] tracking-[-0.02em] text-ink md:text-[48px]">{s.title}</h3>
                  <p className="mt-5 text-ink">{s.text}</p>
                </div>
                <div className="w-full lg:w-[min(46vw,calc((100svh-260px)*4/3))] lg:justify-self-end">
                  {s.image ? (
                    <Img src={s.image} alt={s.alt} className="aspect-[4/3] w-full" />
                  ) : (
                    <JourneyArt id={s.art} label={s.alt} />
                  )}
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
