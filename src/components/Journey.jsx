import { useEffect, useRef, useState } from "react";
import { Card } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { CtaButton, Titulo } from "./shared.jsx";
import JourneyArt from "./JourneyArt.jsx";
import GraficoGlosas from "./GraficoGlosas.jsx";
import TabelaRecursos from "./TabelaRecursos.jsx";

// Um card por etapa, com o texto e o desenho (tabela, ilustração ou gráfico).
const moeda = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const numero = (i) => String(i + 1).padStart(2, "0");

// Tabela da etapa 1. Usa três das colunas da janela do topo: guia, situação e valor.
function TabelaDiagnostico({ janela, tabela, descricao }) {
  const [guia, valor, situacao] = janela.colunas;
  const linhas = [...janela.linhas, ...tabela.linhas];
  // "R$ 1.234,50" -> centavos, para somar sem erro de arredondamento
  const total = linhas.reduce((soma, l) => soma + Number(l.valor.replace(/\D/g, "")), 0) / 100;
  return (
    <div className="py-2 md:px-[6.25%] md:py-3">
      <Card className="overflow-hidden rounded-2xl border-0 shadow-none">
        {/* rola quando a lista passa da altura; as bordas esmaecem para mostrar que há mais */}
        <div tabIndex={0} role="region" aria-label={tabela.rolagem} className="scroll-fade scroll-fade-24 max-h-80 overflow-y-auto">
        <Table aria-label={descricao} className="text-[11px] sm:text-[14px]">
          <TableHeader>
            <TableRow>
              <TableHead className="px-2 sm:px-3 text-mute">{guia}</TableHead>
              <TableHead className="px-1 text-mute sm:px-2">{situacao}</TableHead>
              <TableHead className="px-2 sm:px-3 text-right text-mute">{valor}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {linhas.map((l) => (
              <TableRow key={l.guia}>
                <TableCell className="whitespace-nowrap px-2 sm:px-3 py-4 font-medium">{l.guia}</TableCell>
                <TableCell className="px-1 leading-tight sm:px-2">{l.situacao}</TableCell>
                <TableCell className="whitespace-nowrap px-2 sm:px-3 text-right tabular-nums">{l.valor}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        </div>
        {/* o total fica fora da rolagem, sempre visível */}
        <div className="flex justify-between gap-4 border-t border-line bg-soft/50 px-2 py-4 text-[11px] font-medium sm:px-3 sm:text-[14px]">
          <span>{tabela.total}</span>
          <span className="whitespace-nowrap tabular-nums">{moeda.format(total)}</span>
        </div>
      </Card>
    </div>
  );
}

// Cards que empilham com a rolagem: cada um sobe e cobre o anterior, deixando à mostra a faixa com o nome da etapa.
const TOPO = 64; // px: altura do menu; o card começa colado nele
const FAIXA = 48; // px: faixa do nome de cada etapa (h-12)
// fundo do painel de cada etapa
const FUNDOS = [
  "bg-[linear-gradient(150deg,#D6E6F7,#F1F6FC_55%,#BFD8F2)]",
  "bg-[linear-gradient(150deg,#C9DEF5,#EAF2FB_50%,#D9ECDD)]",
  "bg-[linear-gradient(150deg,#E4EEF9,#C4DAF3_55%,#F4EBDA)]",
  "bg-[linear-gradient(150deg,#D9ECDD,#EEF5FC_50%,#C6DBF4)]",
];

// Deixa todos com a mesma altura e calcula onde cada um gruda. Se a tela for baixa, a faixa à mostra
// encolhe; se o card não couber, ele só gruda depois de aparecer por inteiro (top menor, até negativo).
function useEmpilhar() {
  const ref = useRef(null);
  const nav = useRef(null);
  const medidas = useRef({ altura: 0, tops: [] });
  const [ativa, setAtiva] = useState(0);
  useEffect(() => {
    const itens = [...ref.current.children];
    const cards = itens.map((li) => li.firstElementChild);
    const marcar = () => {
      const { tops } = medidas.current;
      let atual = 0;
      itens.forEach((li, i) => { if (li.getBoundingClientRect().top <= tops[i] + window.innerHeight * 0.35) atual = i; });
      setAtiva(atual);
    };
    const ajustar = () => {
      cards.forEach((c) => (c.style.minHeight = ""));
      // todos com a altura do maior
      const altura = Math.max(...cards.map((c) => c.offsetHeight));
      const degrau = Math.max(8, Math.min(FAIXA, Math.floor((window.innerHeight - TOPO - altura - 12) / (itens.length - 1))));
      const tops = itens.map((_, i) => Math.min(TOPO + i * degrau, window.innerHeight - altura - 12));
      // as margens fazem todos soltarem juntos no fim, sem abrir espaço entre um card e outro
      const sobra = tops.map((t) => tops[tops.length - 1] - t);
      itens.forEach((li, i) => {
        cards[i].style.minHeight = `${altura}px`;
        li.style.top = `${tops[i]}px`;
        li.style.marginBottom = `${sobra[i]}px`;
        li.style.marginTop = i ? `-${sobra[i - 1]}px` : "0px";
      });
      if (nav.current) nav.current.style.marginBottom = `${Math.max(0, tops[tops.length - 1] + altura - TOPO - nav.current.offsetHeight)}px`;
      medidas.current = { altura, tops };
      marcar();
    };
    ajustar();
    // o conteúdo muda de altura quando a fonte e o gráfico terminam de carregar
    const observador = new ResizeObserver(ajustar);
    cards.forEach((c) => observador.observe(c.firstElementChild));
    window.addEventListener("resize", ajustar);
    window.addEventListener("scroll", marcar, { passive: true });
    return () => { observador.disconnect(); window.removeEventListener("resize", ajustar); window.removeEventListener("scroll", marcar); };
  }, []);
  const irPara = (i) => {
    const { altura, tops } = medidas.current;
    window.scrollTo({ top: ref.current.getBoundingClientRect().top + window.scrollY + i * altura - tops[i] });
  };
  return { ref, nav, ativa, irPara };
}

export default function Journey({ content }) {
  const j = content.journey;
  const { ref, nav, ativa, irPara } = useEmpilhar();
  return (
    <section id={j.id} className="secao !pb-0">
      <div className="container-s">
        <Titulo partes={j.title} />
      </div>
        {/* fora do container-s: os cards encostam nas linhas laterais da página */}
        <div className="mt-10 border-t border-line xl:grid xl:grid-cols-[220px_1fr]">
          <nav ref={nav} aria-label={j.topicos} className="sticky top-16 hidden self-start xl:block">
            <ul>
              {j.steps.map((s, i) => (
                <li key={s.topico} className="border-b border-line">
                  <button type="button" onClick={() => irPara(i)} aria-current={i === ativa ? "step" : undefined} className={`flex h-12 w-full items-center gap-3 px-4 text-left text-[13px] font-medium uppercase tracking-wide transition-colors ${i === ativa ? "text-ink" : "text-mute hover:text-ink"}`}>
                    <span aria-hidden="true" className={`size-1.5 shrink-0 rounded-full transition-colors ${i === ativa ? "bg-action" : "bg-line"}`} />
                    {s.topico}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
          <ol ref={ref} className="flex min-w-0 flex-col">
            {j.steps.map((s, i) => (
              // focus-within: quem navega pelo teclado vê o card em foco por cima da pilha
              <li key={s.title} className="sticky focus-within:!z-20" style={{ zIndex: i + 1 }}>
                <Card className="grid overflow-hidden rounded-none border-x-0 border-b-0 shadow-[0_-18px_36px_-26px_rgba(15,42,46,0.4)] lg:grid-cols-[2fr_3fr] xl:border-l">
                  <div className="flex flex-col">
                    <p className="flex h-12 shrink-0 items-center px-5 text-[12px] font-medium uppercase tracking-wide md:px-8">
                      <span className="tabular-nums">{numero(i)}</span>
                      <span aria-hidden="true" className="mx-1.5">·</span>
                      {s.topico}
                    </p>
                    <div className="px-5 pb-8 pt-3 md:px-8 lg:my-auto lg:px-12 lg:py-8">
                      <h3 className="font-display text-[26px] font-medium leading-[1.15] tracking-[-0.02em] md:text-[30px]">{s.title}</h3>
                      <p className="mt-4 max-w-[30rem] text-mute">{s.text}</p>
                      <CtaButton content={content} size="default" className="mt-6" />
                    </div>
                  </div>
                  <figure className={`flex min-w-0 flex-col items-center justify-center border-t border-line p-2 md:p-5 lg:border-l lg:border-t-0 ${FUNDOS[i % FUNDOS.length]}`}>
                    <div className="w-full max-w-[500px]">
                    {s.recursos ? (
                      <TabelaRecursos recursos={s.recursos} descricao={s.alt} />
                    ) : s.grafico ? (
                      <GraficoGlosas grafico={s.grafico} descricao={s.alt} />
                    ) : s.tabela ? (
                      <TabelaDiagnostico janela={content.janela} tabela={s.tabela} descricao={s.alt} />
                    ) : (
                      <JourneyArt id={s.art} label={s.alt} />
                    )}
                    {s.espera ? (
                      // mesma largura do card branco do desenho (40 de 640 unidades de margem em cada lado)
                      <div className="px-[6.25%]">
                        <Card className="flex items-center gap-3 rounded-2xl border-0 px-4 py-3 shadow-none md:gap-4 md:px-5 md:py-4">
                          {/* enfeite: o texto ao lado já diz o que é */}
                          <Spinner aria-hidden="true" role="presentation" className="size-5 shrink-0 text-action" />
                          <div className="flex min-w-0 flex-1 flex-col gap-1 text-[14px] leading-snug sm:flex-row sm:items-center sm:justify-between sm:gap-4 md:text-[15px]">
                            <span>{s.espera}</span>
                            <span className="whitespace-nowrap font-semibold tabular-nums">{s.esperaValor}</span>
                          </div>
                        </Card>
                      </div>
                    ) : null}
                    <figcaption className="mt-2 px-1 text-[13px] text-mute">{s.recursos?.legenda ?? s.grafico?.legenda ?? s.tabela?.legenda ?? s.esperaLegenda ?? j.legenda}</figcaption>
                    </div>
                  </figure>
                </Card>
              </li>
            ))}
          </ol>
        </div>
    </section>
  );
}
