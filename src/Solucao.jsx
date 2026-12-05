import { solucao as s } from "./content-solucao.js";
import { Reveal } from "./components/shared.jsx";
import { PaginaDetalhe, Secao, Etapas, Lista, Quem, texto } from "./components/Detalhe.jsx";

// Página /solucao/: como a Seiva recupera as glosas da clínica
const SECOES = [s.problema, s.passos, s.documentos, s.custo, s.piloto, s.testes, s.perguntas];
const CORES_PILOTO = ["bg-action", "bg-[#76ACE1]", "bg-deep"];
const preencher = (t, v) => t.replace("{percentual}", v.percentual).replace("{valor}", v.valor);

function Destaque({ d }) {
  return <p className="mt-5 border-l-2 border-action pl-4 text-ink">{d.antes}<strong className="font-semibold">{d.forte}</strong>{d.depois}</p>;
}

export default function Solucao() {
  const pct = s.custo.percentual.trim();
  const valores = pct ? { percentual: `${pct}%`, valor: `R$ ${(10000 * Number(pct.replace(",", ".")) / 100).toLocaleString("pt-BR")}` } : null;
  return (
    <PaginaDetalhe pagina={s} secoes={SECOES}>
      <Secao s={s.problema}>
        <div className="mt-8 grid gap-10 md:grid-cols-[1fr_300px] md:gap-12">
          <div className="space-y-5">
            {s.problema.paragrafos.map((p) => <p key={p} className="text-ink">{p}</p>)}
          </div>
          <Reveal as="figure" className="self-start rounded-3xl bg-soft p-7">
            <p className="font-display text-[44px] font-medium leading-none tracking-[-0.02em] text-action">{s.problema.dado.numero}</p>
            <p className="mt-3 text-ink">{s.problema.dado.texto}</p>
            <figcaption className="mt-4 text-[14px] text-mute">Fonte: {s.problema.dado.fonte}. {s.problema.dado.nota}</figcaption>
          </Reveal>
        </div>
      </Secao>

      <Secao s={s.passos}>
        <Etapas itens={s.passos.itens}>
          {(e) => (
            <>
              {e.lista ? <Lista itens={e.lista} /> : null}
              {e.subpassos ? (
                <ol className="mt-5 grid gap-3 sm:grid-cols-2">
                  {e.subpassos.map((sp, k) => (
                    <li key={sp.titulo} className={`rounded-2xl p-5 ${sp.quem === "IA" ? "border border-line" : "bg-soft"}`}>
                      <div className="flex items-center justify-between">
                        <Quem quem={sp.quem} />
                        <span className="text-[13px] text-mute">{k + 1}/{e.subpassos.length}</span>
                      </div>
                      <h4 className="mt-4 font-medium text-ink">{sp.titulo}</h4>
                      <p className={`mt-1 ${texto}`}>{sp.texto}</p>
                    </li>
                  ))}
                </ol>
              ) : null}
              {e.nota ? <p className={`mt-5 ${texto}`}>{e.nota}</p> : null}
              {e.destaque ? <Destaque d={e.destaque} /> : null}
            </>
          )}
        </Etapas>
      </Secao>

      <Secao s={s.documentos}>
        <p className="mt-5 max-w-[44rem] text-ink">{s.documentos.intro}</p>
        <ol className="mt-9 grid gap-4 md:grid-cols-3">
          {s.documentos.fases.map((f, i) => (
            <Reveal as="li" key={f.fase} delay={i * 80} className={`flex flex-col rounded-3xl p-7 ${i === 0 ? "bg-soft" : "border border-line"}`}>
              <span className="text-[13px] font-medium text-mute">Fase {i + 1}</span>
              <h3 className="mt-1 font-display text-[22px] font-medium text-ink">{f.fase}</h3>
              <p className={`mt-3 ${texto}`}>{f.como}</p>
              <p className="mt-auto pt-5 text-[15px] text-ink"><span className="font-medium">O que você faz:</span> {f.voce}</p>
            </Reveal>
          ))}
        </ol>
        <p className="mt-6 max-w-[44rem] text-ink">{s.documentos.prontuario}</p>
        <p className={`mt-3 max-w-[44rem] ${texto}`}>
          {s.documentos.linkInfra.antes}
          <a href={s.documentos.linkInfra.href} className="text-action underline underline-offset-4 hover:text-actionDark">{s.documentos.linkInfra.label}</a>
          {s.documentos.linkInfra.depois}
        </p>
      </Secao>

      <Secao s={s.custo}>
        <dl className="mt-9 grid gap-x-10 md:grid-cols-2">
          {s.custo.itens.map((it) => (
            <div key={it.titulo} className="border-t border-line py-5">
              <dt className="font-medium text-ink">{it.titulo}</dt>
              <dd className={`mt-1 ${texto}`}>
                {/* sem percentual definido, a frase começa em "Um percentual" */}
                {it.texto.includes("{percentual}") && !valores ? `Um percentual${it.texto.replace("{percentual}", "")}` : valores ? preencher(it.texto, valores) : it.texto}
              </dd>
            </div>
          ))}
        </dl>
        <Reveal className="mt-8 rounded-3xl bg-soft p-7 md:p-8">
          {valores ? <p className="text-ink"><span className="font-medium">Exemplo:</span> {preencher(s.custo.exemplo, valores)}</p> : null}
          <p className={`font-display text-[22px] font-medium text-ink ${valores ? "mt-3" : ""}`}>{s.custo.semPagamento}</p>
        </Reveal>
      </Secao>

      <Secao s={s.piloto}>
        {/* barra proporcional aos dias de cada período */}
        <Reveal className="mt-10">
          <div className="hidden h-3 overflow-hidden rounded-full md:flex" aria-hidden="true">
            {s.piloto.periodos.map((p, i) => (
              <span key={i} style={{ flexGrow: p.ate - p.de + 1 }} className={CORES_PILOTO[i % 3] + (i ? " ml-1" : "")} />
            ))}
          </div>
          <ol className="grid gap-5 md:mt-6 md:grid-cols-3 md:gap-8">
            {s.piloto.periodos.map((p, i) => (
              <li key={i}>
                <p className="flex items-center gap-2.5 font-display text-[20px] font-medium text-ink">
                  <span aria-hidden="true" className={`h-2.5 w-2.5 rounded-full ${CORES_PILOTO[i % 3]}`} />Dias {p.de} a {p.ate}
                </p>
                <p className={`mt-1 ${texto}`}>{p.texto}</p>
              </li>
            ))}
          </ol>
        </Reveal>
        <p className="mt-8 max-w-[44rem] text-ink">{s.piloto.nota}</p>
      </Secao>

      <Secao s={s.testes}>
        <div className="mt-5 max-w-[44rem] space-y-5">
          {s.testes.paragrafos.map((p) => <p key={p} className="text-ink">{p}</p>)}
        </div>
        <Reveal as="figure" className="on-dark mt-9 rounded-[28px] bg-deep p-7 md:p-10">
          <dl className="grid gap-8 md:grid-cols-3 md:gap-6">
            {s.testes.metricas.map((m) => (
              <div key={m.numero} className="flex flex-col">
                <dt className="order-2 mt-3 text-[16px] text-white/80">{m.texto}</dt>
                <dd className="order-1 font-display text-[52px] font-medium leading-none tracking-[-0.03em] text-white md:text-[64px]">{m.numero}</dd>
              </div>
            ))}
          </dl>
          <figcaption className="mt-8 border-t border-white/15 pt-5 text-[14px] italic text-white/70">{s.testes.legenda}</figcaption>
        </Reveal>
      </Secao>

      <Secao s={s.perguntas}>
        <div className="mt-8 border-b border-line">
          {s.perguntas.itens.filter((q) => q.visivel !== false && q.r).map((q) => (
            <details key={q.p} className="group border-t border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-medium text-ink [&::-webkit-details-marker]:hidden">
                {q.p}
                <span aria-hidden="true" className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-ink/25 transition-transform duration-200 group-open:rotate-45">
                  <svg width="12" height="12" viewBox="0 0 12 12"><path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
                </span>
              </summary>
              <p className={`max-w-[44rem] pb-6 ${texto}`}>{q.r}</p>
            </details>
          ))}
        </div>
      </Secao>
    </PaginaDetalhe>
  );
}
