import { useEffect, useId, useRef, useState } from "react";
import { Reveal, CtaButton, usePrefersReducedMotion } from "./shared.jsx";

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
      <label htmlFor={id} className="block text-[15px] font-medium text-ink">{label}</label>
      <input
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
        className="mt-2 w-full rounded-xl border border-ink/25 bg-white px-4 py-3.5 font-display text-[22px] font-medium tabular-nums text-ink placeholder:text-ink/35 focus:border-action"
      />
    </div>
  );
}

export function CampoPercentual({ label, ajuda, min, max, passo, valor, onChange }) {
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
        <label htmlFor={`${id}-n`} className="block text-[15px] font-medium text-ink">{label}</label>
        <div className={`flex items-center rounded-xl border bg-white pr-3 focus-within:border-action ${erro ? "border-[#B42318]" : "border-ink/25"}`}>
          <input
            id={`${id}-n`}
            type="text"
            inputMode="decimal"
            autoComplete="off"
            value={texto}
            aria-invalid={erro}
            aria-describedby={`${id}-ajuda${erro ? ` ${id}-erro` : ""}`}
            onChange={(e) => digitar(e.target.value.replace(/[^\d.,]/g, "").slice(0, 5))}
            onBlur={() => { setTexto(pctTexto(valor)); setErro(false); }}
            className="w-[4.5rem] rounded-xl bg-transparent py-2 pl-3 text-right font-display text-[20px] font-medium tabular-nums text-ink focus:outline-none"
          />
          <span className="font-display text-[20px] font-medium text-ink" aria-hidden="true">%</span>
        </div>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={passo}
        value={valor}
        aria-label={label}
        aria-valuetext={`${pctTexto(valor)}%`}
        onChange={(e) => { onChange(Number(e.target.value)); setErro(false); }}
        className="faixa mt-4"
        style={{ "--preenchido": `${((valor - min) / (max - min)) * 100}%` }}
      />
      <div className="mt-1 flex justify-between text-[13px] text-mute" aria-hidden="true"><span>{min}%</span><span>{max}%</span></div>
      <p id={`${id}-ajuda`} className="mt-2 text-[14px] text-mute">{ajuda}</p>
      {erro ? <p id={`${id}-erro`} className="mt-1 text-[14px] text-[#B42318]">Use um valor entre {min}% e {max}%.</p> : null}
    </div>
  );
}

// ---------- seção ----------

const COR = { recuperado: "#76ACE1", potencial: "#BBD7F3", resto: "rgba(255,255,255,0.16)" };

function Indicador({ rotulo, valor, cor, forte = false }) {
  return (
    <div className={`rounded-2xl p-5 ${forte ? "bg-white/[0.12] ring-1 ring-white/25" : "bg-white/[0.06]"}`}>
      <p className="flex items-start gap-2 text-[14px] leading-snug text-white/75">
        {cor ? <span aria-hidden="true" className="mt-[5px] h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: cor }} /> : null}
        {rotulo}
      </p>
      <ValorAnimado valor={valor} className={`mt-2 block font-display text-[22px] font-medium leading-tight md:text-[24px] ${forte ? "text-white" : "text-white/95"}`} />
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
  const hipotesePct = `${Math.round(c.hipoteseRecuperacao * 100)}%`;

  // leitores de tela ouvem só o resultado final, depois que a pessoa para de digitar
  const [anuncio, setAnuncio] = useState("");
  useEffect(() => {
    const t = setTimeout(() => setAnuncio(temResultado ? `${c.destaque.antes} ${brl.format(r.potencial)} ${c.destaque.depois}` : ""), 700);
    return () => clearTimeout(t);
  }, [temResultado, r.potencial, c.destaque]);

  const parte = (v) => (r.glosado > 0 ? (v / r.glosado) * 100 : 0);

  return (
    <section id={c.id} className="secao">
      <div className="container-s">
        <Reveal as="h2" className="h-section max-w-[20ch]">{c.title}</Reveal>
        <Reveal as="p" delay={80} className="mt-5 max-w-[40rem] text-ink">{c.intro}</Reveal>

        <div className="mt-12 grid gap-5 lg:mt-[5svh] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-6">
          {/* Entradas */}
          <Reveal as="form" onSubmit={(e) => e.preventDefault()} aria-label="Dados da sua clínica" className="space-y-9 rounded-3xl border border-line bg-white/60 p-6 md:p-9">
            <CampoMoeda {...f.faturamento} valor={faturamento} onChange={setFaturamento} />
            <CampoPercentual {...f.glosa} valor={glosa} onChange={setGlosa} />
            <CampoPercentual {...f.recuperacao} valor={recuperacao} onChange={setRecuperacao} />
          </Reveal>

          {/* Resultados */}
          <Reveal delay={100} className="on-dark flex flex-col rounded-[28px] bg-deep p-6 md:p-10">
            <p className="sr-only" aria-live="polite">{anuncio}</p>
            {temResultado ? (
              <>
                <div aria-hidden="true">
                  <p className="text-[17px] text-white/80">{c.destaque.antes}</p>
                  <ValorAnimado valor={r.potencial} className="mt-2 block font-display font-medium leading-none tracking-[-0.03em] text-white [font-size:clamp(2.5rem,6vw,4.25rem)]" />
                  <p className="mt-3 text-[17px] text-white/80">{c.destaque.depois}</p>
                </div>

                {/* para onde vai o valor glosado */}
                <div className="mt-8">
                  <div className="flex h-3 overflow-hidden rounded-full bg-white/10" aria-hidden="true">
                    <span className="transition-[width] duration-500 ease-out" style={{ width: `${parte(r.recuperado)}%`, background: COR.recuperado }} />
                    <span className="transition-[width] duration-500 ease-out" style={{ width: `${parte(r.potencial)}%`, background: COR.potencial }} />
                    <span className="transition-[width] duration-500 ease-out" style={{ width: `${parte(r.perdido - r.potencial)}%`, background: COR.resto }} />
                  </div>
                  <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[13px] text-white/70">
                    {["recuperado", "potencial", "resto"].map((k) => (
                      <li key={k} className="flex items-center gap-2"><span aria-hidden="true" className="h-2 w-2 rounded-full" style={{ background: COR[k] }} />{c.barra[k]}</li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <Indicador rotulo={c.indicadores.glosado} valor={r.glosado} />
                  <Indicador rotulo={c.indicadores.recuperado} valor={r.recuperado} cor={COR.recuperado} />
                  <Indicador rotulo={c.indicadores.perdido} valor={r.perdido} cor="rgba(255,255,255,0.45)" />
                  <Indicador rotulo={c.indicadores.potencial} valor={r.potencial} cor={COR.potencial} forte />
                </div>

                <div className="mt-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 rounded-2xl bg-white/[0.06] p-5">
                  <p className="text-[15px] text-white/80">{c.anual}</p>
                  <ValorAnimado valor={r.anual} className="font-display text-[26px] font-medium text-white" />
                </div>
                {r.roi !== null ? (
                  <div className="mt-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 rounded-2xl bg-white/[0.06] p-5">
                    <p className="text-[15px] text-white/80">{c.roi}</p>
                    <span className="font-display text-[26px] font-medium tabular-nums text-white">{inteiro.format(Math.round(r.roi))}%</span>
                  </div>
                ) : null}
              </>
            ) : (
              <div className="grid flex-1 place-items-center py-16 text-center">
                <p className="max-w-[24rem] text-[18px] text-white/80">{c.vazio}</p>
              </div>
            )}

            <div className="mt-8 flex flex-col gap-4 border-t border-white/15 pt-7 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-[24rem] text-[15px] text-white/80">{c.ctaTexto}</p>
              <CtaButton className="btn-light shrink-0" content={content}>{c.cta}</CtaButton>
            </div>
          </Reveal>
        </div>

        <p className="mt-6 max-w-[56rem] text-[14px] text-mute">{c.aviso(hipotesePct)}</p>
      </div>
    </section>
  );
}
