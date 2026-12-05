import { useEffect, useRef } from "react";
import { CtaButton, Video, Reveal } from "./shared.jsx";
import Logos from "./Logos.jsx";

// Shrinking hero: ao rolar, a moldura do vídeo encolhe e arredonda os cantos,
// revelando o fundo creme da página. O progresso vai para a variável --p (0 a 1),
// sem re-render do React.
function useEncolher() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let pedido = 0;
    const atualizar = () => {
      pedido = 0;
      const p = Math.min(Math.max(window.scrollY / (el.offsetHeight * 0.75), 0), 1);
      el.style.setProperty("--p", p.toFixed(4));
    };
    const agendar = () => { if (!pedido) pedido = requestAnimationFrame(atualizar); };
    atualizar();
    window.addEventListener("scroll", agendar, { passive: true });
    window.addEventListener("resize", agendar);
    return () => {
      cancelAnimationFrame(pedido);
      window.removeEventListener("scroll", agendar);
      window.removeEventListener("resize", agendar);
    };
  }, []);
  return ref;
}

export default function Hero({ content }) {
  const h = content.hero;
  const ref = useEncolher();
  return (
    <section id="top" ref={ref} className="hero-encolhe bg-bg">
      <div className="hero-moldura relative isolate flex min-h-[100svh] items-end overflow-hidden bg-deep on-dark">
        <div className="absolute inset-0 -z-10">
          {h.video || h.poster ? (
            <Video src={h.video} srcMobile={h.videoMobile} poster={h.poster} alt={h.posterAlt} background className="h-full w-full -scale-x-100" />
          ) : null}
          {/* véu preto chapado: o vídeo clínico é muito claro, então ele mantém o hero escuro e o texto legível */}
          <div className="absolute inset-0 bg-black/70" />
        </div>
        {/* um único Reveal: texto, botão e logos entram juntos ao abrir a página */}
        <Reveal className={`container-s pt-32 ${content.logos.visivel ? "pb-8 md:pb-10" : "pb-20 md:pb-24"}`}>
          <h1 className="max-w-[22ch] whitespace-pre-line font-display font-medium leading-[1.02] tracking-[-0.025em] text-white" style={{ fontSize: "clamp(2.75rem, 8vw, 5.25rem)" }}>
            {h.title}
          </h1>
          <p className="mt-6 max-w-[34rem] text-[18px] text-white md:text-[20px]">{h.subtitle}</p>
          <div className="mt-9"><CtaButton className="btn-light" content={content} /></div>
          {content.logos.visivel ? (
            <div className="mt-14 md:mt-16"><Logos content={content} /></div>
          ) : null}
        </Reveal>
      </div>
    </section>
  );
}
