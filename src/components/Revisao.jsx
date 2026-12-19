import { ScanText, Stethoscope, UserCheck } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Reveal, Titulo } from "./shared.jsx";

const ICONES = { ia: ScanText, pessoa: UserCheck, medico: Stethoscope };

export default function Revisao({ content }) {
  const r = content.revisao;
  return (
    <section id={r.id} className="secao">
      <div className="container-s">
        <Titulo partes={r.title} />
        <ul className="mt-10 grid gap-4 lg:grid-cols-3">
          {r.itens.map((it, i) => {
            const Icone = ICONES[it.icone];
            return (
              <Reveal as="li" key={it.titulo} delay={i * 80}>
                <Card className="h-full rounded-2xl shadow-none">
                  <CardHeader><Icone aria-hidden="true" className="h-8 w-8 text-action" strokeWidth={1.5} /></CardHeader>
                  <CardContent>
                    <h3 className="text-[20px] font-medium">{it.titulo}</h3>
                    <p className="mt-2 text-mute">{it.texto}</p>
                  </CardContent>
                </Card>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
