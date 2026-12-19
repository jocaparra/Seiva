import { KeyRound, Lock, Trash2 } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Reveal, Titulo } from "./shared.jsx";

const ICONES = [KeyRound, Lock, Trash2];

export default function Security({ content }) {
  const s = content.security;
  return (
    <section id={s.id} className="secao">
      <div className="container-s">
        <Titulo partes={s.title} />
        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {s.items.map((it, i) => {
            const Icone = ICONES[i % ICONES.length];
            return (
              <Reveal key={it.title} delay={i * 80}>
                <Card className="h-full rounded-2xl shadow-none">
                  <CardHeader><Icone aria-hidden="true" className="h-8 w-8 text-action" strokeWidth={1.5} /></CardHeader>
                  <CardContent>
                    <h3 className="text-[20px] font-medium">{it.title}</h3>
                    <p className="mt-2 text-mute">{it.text}</p>
                  </CardContent>
                </Card>
              </Reveal>
            );
          })}
        </div>
        <p className="mt-8 max-w-[44rem]">{s.lgpd}</p>
      </div>
    </section>
  );
}
