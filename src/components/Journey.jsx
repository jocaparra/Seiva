import { useEffect, useRef } from "react";
import { Card } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Titulo } from "./shared.jsx";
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

// Cards que empilham com a rolagem: cada um gruda abaixo do menu e o seguinte sobe e cobre o anterior.
const TOPO = 80; // px: menu (64) + respiro
const DEGRAU = 12; // px: quanto cada card fica abaixo do anterior, para a pilha aparecer

// Deixa todos com a altura do maior (para um cobrir o outro) e, se o card não couber na tela,
// ele só gruda depois de aparecer por inteiro (top menor que o normal, até negativo).
function useEmpilhar() {
  const ref = useRef(null);
  useEffect(() => {
    const itens = [...ref.current.children];
    const cards = itens.map((li) => li.firstElementChild);
    const ajustar = () => {
      cards.forEach((c) => (c.style.minHeight = ""));
      const altura = Math.max(...cards.map((c) => c.offsetHeight));
      itens.forEach((li, i) => {
        cards[i].style.minHeight = `${altura}px`;
        li.style.top = `${Math.min(TOPO + i * DEGRAU, window.innerHeight - altura - 12)}px`;
      });
    };
    ajustar();
    // o conteúdo muda de altura quando a fonte e o gráfico terminam de carregar
    const observador = new ResizeObserver(ajustar);
    cards.forEach((c) => observador.observe(c.firstElementChild));
    window.addEventListener("resize", ajustar);
    return () => { observador.disconnect(); window.removeEventListener("resize", ajustar); };
  }, []);
  return ref;
}

export default function Journey({ content }) {
  const j = content.journey;
  const pilha = useEmpilhar();
  return (
    <section id={j.id} className="secao">
      <div className="container-s">
        <Titulo partes={j.title} />
        <ol ref={pilha} className="mt-10">
          {j.steps.map((s, i) => (
            // focus-within: quem navega pelo teclado vê o card em foco por cima da pilha
            <li key={s.title} className={`sticky focus-within:!z-20 ${i < j.steps.length - 1 ? "mb-[18svh]" : ""}`} style={{ zIndex: i + 1 }}>
              <Card className="flex flex-col justify-center rounded-2xl p-5 shadow-[0_-16px_36px_-24px_rgba(15,42,46,0.35)] md:p-10">
                <div className={`grid gap-8 lg:items-center ${s.recursos ? "lg:grid-cols-[2fr_3fr] lg:gap-10" : "lg:grid-cols-2 lg:gap-14"}`}>
                  <div>
                    <span className="text-[15px] font-medium tabular-nums text-action">{numero(i)} / {numero(j.steps.length - 1)}</span>
                    <h3 className="mt-3 font-display text-[28px] font-medium leading-[1.15] tracking-[-0.02em] md:text-[34px]">{s.title}</h3>
                    <p className="mt-4 max-w-[30rem] text-mute">{s.text}</p>
                  </div>
                  <figure className={`min-w-0 rounded-2xl bg-soft md:p-5 ${s.recursos ? "-mx-2 p-1 md:mx-0" : "p-3"}`}>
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
                    <figcaption className="mt-2 text-[14px] text-mute">{s.recursos?.legenda ?? s.grafico?.legenda ?? s.tabela?.legenda ?? s.esperaLegenda ?? j.legenda}</figcaption>
                  </figure>
                </div>
              </Card>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
