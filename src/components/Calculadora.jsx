import { useEffect, useId, useRef, useState } from "react";
import { Info } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Reveal, Titulo, CtaButton, usePrefersReducedMotion } from "./shared.jsx";

// Calculadora de estimativa: quanto a clínica perde em glosas e quanto a Seiva poderia recuperar.
// Textos, limites e a hipótese de recuperação ficam em content.calculadora.

const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const inteiro = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 0 });
const limitar = (v, min, max) => Math.min(Math.max(v, min), max);
const pctTexto = (v) => String(v).replace(".", ",");

// Cálculo puro (fácil de testar e reaproveitar)
export function calcular({ faturamento, glosa, recuperacao, hipotese, precoMensal }) {
  const glosado = Math.max(faturamento, 0) * (glosa / 100);
  const recuperado = glosado * (recuperacao / 100);
  const perdido = glosado - recuperado;
  const potencial = perdido * hipotese;
  const roi = precoMensal > 0 ? ((potencial - precoMensal) / precoMensal) * 100 : null;
  return { glosado, recuperado, perdido, potencial, anual: potencial * 12, roi };
}

// Número que desliza até o novo valor (sem animação para quem prefere menos movimento)
function useAnimado(alvo, duracao = 450) {
  const reduzir = usePrefersReducedMotion();
  const [valor, setValor] = useState(alvo);
  const atual = useRef(alvo);
  useEffect(() => {
    if (reduzir) { atual.current = alvo; setValor(alvo); return; }
    const de = atual.current;
    const inicio = performance.now();
    let id;
    const passo = (t) => {
      const k = Math.min((t - inicio) / duracao, 1);
      const v = de + (alvo - de) * (1 - Math.pow(1 - k, 3));
      atual.current = v;
      setValor(v);
      if (k < 1) id = requestAnimationFrame(passo);
    };
    id = requestAnimationFrame(passo);
    return () => cancelAnimationFrame(id);
  }, [alvo, duracao, reduzir]);
  return valor;
}

export function ValorAnimado({ valor, className = "" }) {
  const v = useAnimado(valor);
  return <span className={`tabular-nums ${className}`}>{brl.format(v)}</span>;
}

// ---------- campos ----------

export function CampoMoeda({ label, placeholder, max, valor, onChange }) {
  const id = useId();
  return (
    <div>
      <Label htmlFor={id} className="block text-[15px] text-ink">{label}</Label>
      <Input
        id={id}
        type="text"
        inputMode="numeric"
        autoComplete="off"
        placeholder={placeholder}
        value={valor === null ? "" : `R$ ${inteiro.format(valor)}`}
        onChange={(e) => {
          const digitos = e.target.value.replace(/\D/g, "").slice(0, 12);
          onChange(digitos ? limitar(Number(digitos), 0, max) : null);
        }}
        className="mt-2 h-14 bg-card text-[22px] font-medium tabular-nums md:text-[22px]"
      />
    </div>
  );
}

export function CampoPercentual({ label, ajuda, min, max, passo, valor, onChange, mensagemErro }) {
  const id = useId();
  const [texto, setTexto] = useState(pctTexto(valor));
  const [erro, setErro] = useState(false);
  // mantém a caixa em sincronia quando o valor muda pelo slider
  useEffect(() => { setTexto((t) => (Number(t.replace(",", ".")) === valor ? t : pctTexto(valor))); }, [valor]);
  const digitar = (t) => {
    setTexto(t);
    const n = Number(t.replace(",", "."));
    const valido = t.trim() !== "" && Number.isFinite(n) && n >= min && n <= max;
    setErro(!valido);
    if (t.trim() !== "" && Number.isFinite(n)) onChange(limitar(n, min, max));
  };
  return (
    <div>
      <div className="flex items-end justify-between gap-4">
        <Label htmlFor={`${id}-n`} className="block text-[15px] leading-snug text-ink">{label}</Label>
        <div className="flex items-center gap-1">
          <Input
            id={`${id}-n`}
            type="text"
            inputMode="decimal"
            autoComplete="off"
            value={texto}
            aria-invalid={erro}
            aria-describedby={`${id}-ajuda${erro ? ` ${id}-erro` : ""}`}
            onChange={(e) => digitar(e.target.value.replace(/[^\d.,]/g, "").slice(0, 5))}
            onBlur={() => { setTexto(pctTexto(valor)); setErro(false); }}
            className={`h-11 w-[4.5rem] bg-card text-right text-[18px] font-medium tabular-nums md:text-[18px] ${erro ? "border-destructive" : ""}`}
          />
          <span className="text-[18px] font-medium" aria-hidden="true">%</span>
        </div>
      </div>
      <Slider
        min={min}
        max={max}
        step={passo}
        value={[valor]}
        onValueChange={([v]) => { onChange(v); setErro(false); }}
        thumbLabel={label}
        thumbText={`${pctTexto(valor)}%`}
        className="mt-3"
      />
      <div className="flex justify-between text-[13px] text-mute" aria-hidden="true"><span>{min}%</span><span>{max}%</span></div>
      <p id={`${id}-ajuda`} className="mt-2 text-[14px] text-mute">{ajuda}</p>
      {erro ? <p id={`${id}-erro`} className="mt-1 text-[14px] text-destructive">{mensagemErro(min, max)}</p> : null}
    </div>
  );
}

// ---------- seção ----------

function Linha({ rotulo, valor }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-t border-line py-4">
      <dt className="text-[15px] text-mute">{rotulo}</dt>
      <dd><ValorAnimado valor={valor} className="text-[20px] font-medium" /></dd>
    </div>
  );
}

export default function Calculadora({ content }) {
  const c = content.calculadora;
  const f = c.campos;
  const [faturamento, setFaturamento] = useState(null);
  const [glosa, setGlosa] = useState(f.glosa.inicial);
  const [recuperacao, setRecuperacao] = useState(f.recuperacao.inicial);
  const r = calcular({ faturamento: faturamento ?? 0, glosa, recuperacao, hipotese: c.hipoteseRecuperacao, precoMensal: c.precoMensal });
  const temResultado = faturamento !== null && faturamento > 0;

  // leitores de tela ouvem só o resultado final, depois que a pessoa para de digitar
  const [anuncio, setAnuncio] = useState("");
  useEffect(() => {
    const t = setTimeout(() => setAnuncio(temResultado ? `${c.destaque.antes}: ${brl.format(r.potencial)} ${c.destaque.depois}. ${c.aviso}.` : ""), 700);
    return () => clearTimeout(t);
  }, [temResultado, r.potencial, c]);

  return (
    <section id={c.id} className="secao">
      <div className="container-s">
        <Titulo partes={c.title} />
        <Reveal className="mt-6">
          <Alert role="note" className="rounded-xl border-[#B7791F]/40 bg-[#FBEBD0] text-[#5C3900] dark:bg-[#3D3016] dark:text-[#F3D29A] [&>svg]:text-[#5C3900] dark:[&>svg]:text-[#F3D29A] [&>svg]:!top-[9px]">
            <Info aria-hidden="true" className="h-5 w-5" />
            <AlertDescription className="text-[16px]"><strong className="font-semibold">{c.aviso}.</strong> {c.hipoteseTexto(Math.round(c.hipoteseRecuperacao * 100))}</AlertDescription>
          </Alert>
        </Reveal>

        <Reveal className="mt-4">
          <Card className="grid overflow-hidden rounded-2xl shadow-none lg:grid-cols-2">
            <form onSubmit={(e) => e.preventDefault()} aria-label={c.formulario} className="space-y-8 p-5 md:p-9">
              <CampoMoeda {...f.faturamento} valor={faturamento} onChange={setFaturamento} />
              <CampoPercentual {...f.glosa} mensagemErro={c.erro} valor={glosa} onChange={setGlosa} />
              <CampoPercentual {...f.recuperacao} mensagemErro={c.erro} valor={recuperacao} onChange={setRecuperacao} />
            </form>

            <div className="flex flex-col border-t border-line fundo-azul-verde p-5 md:p-9 lg:border-l lg:border-t-0">
              <p className="sr-only" aria-live="polite">{anuncio}</p>
              {temResultado ? (
                <>
                  <div aria-hidden="true">
                    <p className="text-mute">{c.destaque.antes}</p>
                    <ValorAnimado valor={r.potencial} className="mt-2 block break-words font-display font-medium leading-none tracking-[-0.03em] text-actionDark [font-size:clamp(2.25rem,5vw,3.75rem)]" />
                    <p className="mt-3 text-mute">{c.destaque.depois}</p>
                  </div>
                  <dl className="mt-8">
                    <Linha rotulo={c.indicadores.glosado} valor={r.glosado} />
                    <Linha rotulo={c.indicadores.recuperado} valor={r.recuperado} />
                    <Linha rotulo={c.indicadores.perdido} valor={r.perdido} />
                    <Linha rotulo={c.indicadores.anual} valor={r.anual} />
                    {r.roi !== null ? (
                      <div className="flex justify-between gap-4 border-t border-line py-4">
                        <dt className="text-[15px] text-mute">{c.roi}</dt>
                        <dd className="text-[20px] font-medium">{inteiro.format(Math.round(r.roi))}%</dd>
                      </div>
                    ) : null}
                  </dl>
                </>
              ) : (
                <div className="grid flex-1 place-items-center py-12 text-center">
                  <p className="max-w-[22rem] text-mute">{c.vazio}</p>
                </div>
              )}
              <CtaButton className="mt-6 self-start" content={content} />
            </div>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}
