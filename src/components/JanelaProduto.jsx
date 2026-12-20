import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Reveal } from "./shared.jsx";

const TONS = {
  acao: "bg-soft text-actionDark",
  alerta: "bg-[#FBEBD0] text-[#7A4B00] dark:bg-[#3D3016] dark:text-[#F3D29A]",
  medico: "bg-[#ECE7F8] text-[#4B3A8C] dark:bg-[#2F2854] dark:text-[#CBBFF5]",
};

export default function JanelaProduto({ content }) {
  const j = content.janela;
  return (
    <div className="border-t border-line fundo-topo px-3 py-8 md:px-12 md:py-16">
      <Reveal>
        <Card className="mx-auto max-w-[880px] overflow-hidden rounded-2xl shadow-[0_30px_60px_-30px_rgba(15,42,46,0.45)]">
          <div className="flex items-center gap-2 border-b border-line px-4 py-3" aria-hidden="true">
            {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => <span key={c} className="bolinha h-3 w-3" style={{ backgroundColor: c }} />)}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-4 md:px-6">
            <h2 className="text-[17px] font-semibold">{j.titulo}</h2>
            <Badge variant="outline" className="rounded-full border-ink/30 py-1 text-[12px] text-ink">{j.selo}</Badge>
          </div>
          <Table className="text-[11.5px] sm:text-[15px]">
            <TableHeader>
              <TableRow>
                {j.colunas.map((c) => <TableHead key={c} className="px-1 text-mute first:pl-3 md:px-4 md:first:pl-6">{c}</TableHead>)}
              </TableRow>
            </TableHeader>
            <TableBody>
              {j.linhas.map((l) => (
                <TableRow key={l.guia}>
                  <TableCell className="whitespace-nowrap px-1 py-4 pl-3 font-medium md:px-4 md:pl-6">{l.guia}</TableCell>
                  <TableCell className="whitespace-nowrap px-1 tabular-nums md:px-4">{l.valor}</TableCell>
                  <TableCell className="px-1 md:px-4"><Badge variant="outline" className={`rounded-full border-transparent px-2 text-[11px] leading-tight shadow-none sm:text-[13px] ${TONS[l.tom]}`}>{l.situacao}</Badge></TableCell>
                  <TableCell className="whitespace-nowrap px-1 tabular-nums md:px-4">{l.prazo}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </Reveal>
    </div>
  );
}
