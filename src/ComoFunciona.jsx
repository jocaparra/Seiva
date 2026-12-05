import { comoFunciona as c } from "./content-como-funciona.js";
import { Reveal } from "./components/shared.jsx";
import { PaginaDetalhe, Secao, Etapas, Lista, Quem, Check, Xis, texto } from "./components/Detalhe.jsx";

// Página /como-funciona/: infraestrutura e inteligência artificial
const SECOES = [c.porque, c.stac, c.treino, c.dadosTreino, c.dadosClinica, c.humano];

export default function ComoFunciona() {
  return (
    <PaginaDetalhe pagina={c} secoes={SECOES}>
      <Secao s={c.porque}>
        <p className="mt-5 max-w-[44rem] text-ink">{c.porque.intro}</p>
        <div className="mt-9 grid gap-4 md:grid-cols-3">
          {c.porque.itens.map((it, i) => (
            <Reveal key={it.titulo} delay={i * 80} className="rounded-3xl border border-line p-7">
              <h3 className="font-display text-[22px] font-medium text-ink">{it.titulo}</h3>
              <p className={`mt-2 ${texto}`}>{it.texto}</p>
            </Reveal>
          ))}
        </div>
      </Secao>

      <Secao s={c.stac}>
        <p className="mt-5 max-w-[44rem] text-ink">
          {c.stac.introAntes} (<a href={c.stac.link.href} target="_blank" rel="noopener noreferrer" className="text-action underline underline-offset-4 hover:text-actionDark">{c.stac.link.label}</a>){c.stac.introDepois}
        </p>
        <dl className="mt-9 grid gap-x-10 md:grid-cols-2">
          {c.stac.itens.map((it) => (
            <div key={it.titulo} className="border-t border-line py-5">
              <dt className="font-medium text-ink">{it.titulo}</dt>
              <dd className={`mt-1 ${texto}`}>{it.texto}</dd>
            </div>
          ))}
        </dl>
        <Reveal className="mt-8 rounded-3xl bg-soft p-7 md:p-8">
          <h3 className="font-display text-[22px] font-medium text-ink">{c.stac.servidores.titulo}</h3>
          <p className="mt-2 text-ink">{c.stac.servidores.texto}</p>
        </Reveal>
      </Secao>

      <Secao s={c.treino}>
        <p className="mt-5 max-w-[44rem] text-ink">{c.treino.intro}</p>
        <Etapas itens={c.treino.etapas}>
          {(e) => (
            <>
              {e.lista ? <Lista itens={e.lista} /> : null}
              {e.destaque ? <p className="mt-5 border-l-2 border-action pl-4 font-medium text-ink">{e.destaque}</p> : null}
            </>
          )}
        </Etapas>
      </Secao>

      <Secao s={c.dadosTreino}>
        <div className="mt-9 grid gap-4 md:grid-cols-2">
          <Reveal className="rounded-3xl bg-soft p-7 md:p-8">
            <h3 className="font-display text-[22px] font-medium text-ink">{c.dadosTreino.entra.titulo}</h3>
            <p className="mt-1 text-[15px] font-medium text-action">{c.dadosTreino.entra.condicao}</p>
            <ul className="mt-5 space-y-4">
              {c.dadosTreino.entra.itens.map((t) => <li key={t} className="flex gap-3 text-ink"><Check />{t}</li>)}
            </ul>
          </Reveal>
          <Reveal delay={80} className="rounded-3xl border border-line p-7 md:p-8">
            <h3 className="font-display text-[22px] font-medium text-ink">{c.dadosTreino.naoEntra.titulo}</h3>
            <ul className="mt-5 space-y-4 md:mt-[46px]">
              {c.dadosTreino.naoEntra.itens.map((t) => <li key={t} className="flex gap-3 text-ink"><Xis />{t}</li>)}
            </ul>
          </Reveal>
        </div>
        <p className="mt-6 max-w-[44rem] text-ink">
          <strong className="font-medium">{c.dadosTreino.isolado.titulo}:</strong> {c.dadosTreino.isolado.texto}
        </p>
      </Secao>

      <Secao s={c.dadosClinica}>
        <div className="mt-9 grid gap-x-10 md:grid-cols-2">
          {c.dadosClinica.itens.map((it) => (
            <div key={it.titulo} className="border-t border-line py-6">
              <h3 className="font-medium text-ink">{it.titulo}</h3>
              <p className={`mt-1 ${texto}`}>{it.texto}</p>
            </div>
          ))}
        </div>
      </Secao>

      <Secao s={c.humano}>
        <p className="mt-5 max-w-[44rem] text-ink">{c.humano.intro}</p>
        <Reveal className="on-dark mt-9 rounded-[28px] bg-deep p-6 md:p-9">
          <ol className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            {c.humano.etapas.map((e, i) => (
              <li key={e.titulo} className={`flex flex-col rounded-2xl p-5 ${e.quem === "IA" ? "bg-white/[0.06]" : "bg-white/[0.12] ring-1 ring-white/20"}`}>
                <div className="flex items-center justify-between">
                  <Quem quem={e.quem} escuro />
                  <span className="text-[13px] text-white/50">{i + 1}/{c.humano.etapas.length}</span>
                </div>
                <h3 className="mt-5 font-display text-[20px] font-medium leading-snug text-white">{e.titulo}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-white/80">{e.texto}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </Secao>
    </PaginaDetalhe>
  );
}
