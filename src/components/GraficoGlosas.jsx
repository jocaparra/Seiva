import { useState } from "react";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { usePrefersReducedMotion } from "./shared.jsx";

// Gráfico da etapa 4: quantidade de glosas sem e com a Seiva.
// Os números são uma SIMULAÇÃO (content.journey), não são resultado medido.
export default function GraficoGlosas({ grafico, descricao }) {
  const [meses, setMeses] = useState(String(grafico.periodos[0].meses));
  const parado = usePrefersReducedMotion();
  const config = {
    sem: { label: grafico.sem, color: "#8A96A0" },
    com: { label: grafico.com, color: "rgb(var(--c-action))" },
  };
  const dados = grafico.dados.slice(0, Number(meses)).map((d, i) => ({ mes: `${grafico.mes} ${i + 1}`, ...d }));

  return (
    <Card className="overflow-hidden rounded-2xl border-0 shadow-none">
      <CardHeader className="gap-3 space-y-0 border-b border-line p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-[15px] font-semibold">{grafico.titulo}</p>
          <Select value={meses} onValueChange={setMeses}>
            <SelectTrigger className="h-9 w-[150px] rounded-full text-[13px]" aria-label={grafico.periodo}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="rounded-xl">
              {grafico.periodos.map((p) => <SelectItem key={p.meses} value={String(p.meses)}>{p.label}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
        <Badge variant="outline" className="self-start rounded-full border-[#B7791F]/40 bg-[#FBEBD0] text-[12px] text-[#5C3900] dark:bg-[#3D3016] dark:text-[#F3D29A]">{grafico.selo}</Badge>
      </CardHeader>
      <CardContent className="px-2 pb-3 pt-4">
        <ChartContainer config={config} className="aspect-auto h-[240px] w-full" role="img" aria-label={descricao}>
          <AreaChart data={dados} margin={{ left: 0, right: 8 }}>
            <defs>
              {["sem", "com"].map((k) => (
                <linearGradient key={k} id={`preenche-${k}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={`var(--color-${k})`} stopOpacity={0.6} />
                  <stop offset="95%" stopColor={`var(--color-${k})`} stopOpacity={0.05} />
                </linearGradient>
              ))}
            </defs>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="mes" tickLine={false} axisLine={false} tickMargin={8} minTickGap={24} />
            <YAxis width={32} tickLine={false} axisLine={false} />
            <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
            {["sem", "com"].map((k) => (
              <Area key={k} dataKey={k} type="natural" fill={`url(#preenche-${k})`} stroke={`var(--color-${k})`} strokeWidth={2} isAnimationActive={!parado} />
            ))}
            <ChartLegend content={<ChartLegendContent />} />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
