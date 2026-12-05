import { useEffect, useState } from "react";
import { content } from "../content.js";
import Layout from "./Layout.jsx";
import { Reveal } from "./shared.jsx";

// Peças comuns às páginas de detalhe (Como funciona e Solução)

export const texto = "text-[16px] text-ink/85 md:text-[17px]";

// Marca no índice lateral a seção que está no meio da tela
function useSecaoAtual(secoes) {
  const [atual, setAtual] = useState(secoes[0].id);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entradas) => entradas.forEach((e) => e.isIntersecting && setAtual(e.target.id)),
      { rootMargin: "-35% 0px -60% 0px" }
    );
    secoes.forEach((s) => { const el = document.getElementById(s.id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [secoes]);
  return atual;
}

// Página: abertura (rótulo, título, "Em resumo"), índice lateral e as seções
export function PaginaDetalhe({ pagina, secoes, children }) {
  const atual = useSecaoAtual(secoes);
  return (
    <Layout content={content} navClara pularPara="#conteudo">
      <header id="top" className="container-s pb-14 pt-36 md:pb-20 md:pt-44">
        <Reveal>
          <p className="text-[15px] font-medium text-action">{pagina.rotulo}</p>
          <h1 className="h-display mt-4 max-w-[18ch]">{pagina.titulo}</h1>
        </Reveal>
        <Reveal delay={100} className="mt-12 md:mt-16">
          <h2 className="text-[15px] font-medium text-mute">Em resumo</h2>
          <ol className="mt-4 grid gap-4 md:grid-cols-3 md:gap-5">
            {pagina.resumo.map((t, i) => (
              <li key={i} className="rounded-3xl bg-soft p-7">
                <span className="font-display text-[15px] font-medium text-action">0{i + 1}</span>
                <p className="mt-3 text-ink">{t}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </header>

      <div id="conteudo" className="container-s grid gap-10 pb-10 lg:grid-cols-[220px_1fr] lg:gap-20">
        {/* Índice lateral (só em telas largas) */}
        <aside className="hidden lg:block">
          <nav aria-label="Nesta página" className="sticky top-10">
            <p className="text-[14px] font-medium text-mute">Nesta página</p>
            <ul className="mt-4 space-y-1 border-l border-line">
              {secoes.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    aria-current={atual === s.id ? "true" : undefined}
                    className={`-ml-px block border-l-2 py-1.5 pl-4 text-[15px] transition-colors ${atual === s.id ? "border-action font-medium text-ink" : "border-transparent text-mute hover:text-ink"}`}
                  >
                    {s.menu}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
        <div className="min-w-0 max-w-[880px]">{children}</div>
      </div>
    </Layout>
  );
}

export function Secao({ s, children }) {
  return (
    <section id={s.id} aria-labelledby={`${s.id}-titulo`} className="scroll-mt-10 border-t border-line py-14 first:border-t-0 first:pt-0 md:py-16">
      <Reveal as="h2" id={`${s.id}-titulo`} className="max-w-[24ch] font-display text-[30px] font-medium leading-[1.12] tracking-[-0.02em] text-ink md:text-[40px]">
        {s.titulo}
      </Reveal>
      {children}
    </section>
  );
}

export function Lista({ itens }) {
  return (
    <ul className="mt-4 space-y-2">
      {itens.map((l) => (
        <li key={l} className="flex gap-3 text-ink"><span aria-hidden="true" className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-action" />{l}</li>
      ))}
    </ul>
  );
}

// Etapas numeradas ligadas por uma linha vertical; children(etapa) desenha o conteúdo extra
export function Etapas({ itens, children }) {
  return (
    <ol className="mt-10">
      {itens.map((e, i) => (
        <Reveal as="li" key={e.titulo} className="relative grid grid-cols-[48px_1fr] gap-5 pb-12 last:pb-0 md:grid-cols-[56px_1fr] md:gap-7">
          {i < itens.length - 1 ? <span aria-hidden="true" className="absolute bottom-0 left-[23px] top-14 w-px bg-line md:left-[27px] md:top-16" /> : null}
          <span className="grid h-12 w-12 place-items-center rounded-full bg-action font-display text-[18px] font-medium text-white md:h-14 md:w-14 md:text-[20px]">{i + 1}</span>
          <div className="min-w-0 pt-2 md:pt-3">
            <h3 className="font-display text-[22px] font-medium text-ink md:text-[24px]">{e.titulo}</h3>
            {e.texto ? <p className="mt-2 text-ink">{e.texto}</p> : null}
            {children(e)}
          </div>
        </Reveal>
      ))}
    </ol>
  );
}

// Selo de quem faz a etapa: IA em tom neutro, pessoas em destaque
export function Quem({ quem, escuro = false }) {
  const ia = quem === "IA";
  const cor = escuro
    ? (ia ? "bg-white/10 text-white/80" : "bg-[#BBD7F3] text-deep")
    : (ia ? "bg-line/70 text-ink" : "bg-action text-white");
  return <span className={`inline-block rounded-full px-3 py-1 text-[13px] font-medium ${cor}`}>{quem}</span>;
}

export const Check = () => (
  <svg viewBox="0 0 20 20" className="mt-[5px] h-5 w-5 shrink-0" aria-hidden="true"><circle cx="10" cy="10" r="10" fill="#2F6DB5" /><path d="M6 10.3l2.6 2.5L14 7.5" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
export const Xis = () => (
  <svg viewBox="0 0 20 20" className="mt-[5px] h-5 w-5 shrink-0" aria-hidden="true"><circle cx="10" cy="10" r="9.25" fill="none" stroke="#1B2A33" strokeOpacity=".45" strokeWidth="1.5" /><path d="M7 7l6 6M13 7l-6 6" stroke="#1B2A33" strokeWidth="1.6" strokeLinecap="round" /></svg>
);
