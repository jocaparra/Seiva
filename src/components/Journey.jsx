import { Card } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import { Table, TableBody, TableCell, TableFooter, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Reveal, Titulo } from "./shared.jsx";
import JourneyArt from "./JourneyArt.jsx";

// Uma aba por etapa e um card grande com o texto e o desenho da etapa escolhida.
const numero = (i) => String(i + 1).padStart(2, "0");

// Tabela da etapa 1. Usa três das colunas da janela do topo: guia, situação e valor.
function TabelaDiagnostico({ janela, tabela, descricao }) {
  const [guia, valor, situacao] = janela.colunas;
  return (
    <div className="py-2 md:px-[6.25%] md:py-3">
      <Card className="overflow-hidden rounded-2xl border-0 shadow-none">
        <Table aria-label={descricao} className="text-[11px] sm:text-[14px]">
          <TableHeader>
            <TableRow>
              <TableHead className="px-2 sm:px-3 text-mute">{guia}</TableHead>
              <TableHead className="px-1 text-mute sm:px-2">{situacao}</TableHead>
              <TableHead className="px-2 sm:px-3 text-right text-mute">{valor}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {janela.linhas.map((l) => (
              <TableRow key={l.guia}>
                <TableCell className="whitespace-nowrap px-2 sm:px-3 py-4 font-medium">{l.guia}</TableCell>
                <TableCell className="px-1 leading-tight sm:px-2">{l.situacao}</TableCell>
                <TableCell className="whitespace-nowrap px-2 sm:px-3 text-right tabular-nums">{l.valor}</TableCell>
              </TableRow>
            ))}
          </TableBody>
          <TableFooter>
            <TableRow>
              <TableCell colSpan={2} className="px-2 sm:px-3 py-4">{tabela.total}</TableCell>
              <TableCell className="whitespace-nowrap px-2 sm:px-3 text-right tabular-nums">{tabela.valorTotal}</TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      </Card>
    </div>
  );
}

export default function Journey({ content }) {
  const j = content.journey;
  return (
    <section id={j.id} className="secao">
      <div className="container-s">
        <Titulo partes={j.title} />
        <Reveal delay={100} className="mt-10">
          <Tabs defaultValue="0">
            {/* no celular as quatro abas ficam em duas colunas, sem rolar para o lado */}
            <TabsList aria-label={j.abas} className="grid h-auto w-full grid-cols-2 gap-1 rounded-2xl bg-soft p-1 md:grid-cols-4 md:rounded-full">
              {j.steps.map((s, i) => (
                <TabsTrigger key={s.title} value={String(i)} className="min-h-11 gap-2 rounded-xl text-[14px] data-[state=active]:bg-white data-[state=active]:text-ink md:rounded-full md:text-[15px]">
                  <span className="tabular-nums text-action">{numero(i)}</span>
                  {s.aba}
                </TabsTrigger>
              ))}
            </TabsList>
            {j.steps.map((s, i) => (
              <TabsContent key={s.title} value={String(i)} className="mt-4">
                <Card className="grid animate-in fade-in gap-8 rounded-2xl p-5 shadow-none duration-500 md:p-10 lg:min-h-[480px] lg:grid-cols-2 lg:items-center lg:gap-14">
                  <div>
                    <span className="text-[15px] font-medium tabular-nums text-action">{numero(i)}</span>
                    <h3 className="mt-3 font-display text-[28px] font-medium leading-[1.15] tracking-[-0.02em] md:text-[34px]">{s.title}</h3>
                    <p className="mt-4 max-w-[30rem] text-mute">{s.text}</p>
                  </div>
                  <figure className="rounded-2xl bg-soft p-3 md:p-5">
                    {s.tabela ? (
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
                    <figcaption className="mt-2 text-[14px] text-mute">{s.tabela?.legenda ?? s.esperaLegenda ?? j.legenda}</figcaption>
                  </figure>
                </Card>
              </TabsContent>
            ))}
          </Tabs>
        </Reveal>
      </div>
    </section>
  );
}
