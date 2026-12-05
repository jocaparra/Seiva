import { useEffect, useState } from "react";
import { CtaButton } from "./shared.jsx";

export function Announcement({ content }) {
  const a = content.announcement;
  return (
    <div className="bg-deep px-4 py-2 text-center text-[14px] text-white on-dark">
      <span>{a.text}</span>{" "}
      <a href={a.link} className="ml-1 whitespace-nowrap font-medium text-[#BBD7F3] underline underline-offset-4 hover:text-white">
        {a.linkLabel}
      </a>
    </div>
  );
}

// Aparência da barra flutuante conforme o que está atrás dele
const ESTILOS = {
  topo: "border-white/15 bg-white/10 text-white on-dark", // vidro escuro sobre o vídeo do topo
  claro: "border-ink/10 bg-bg/80 text-ink shadow-[0_8px_30px_-12px_rgba(27,42,51,0.25)]",
  azul: "border-white/20 bg-action/85 text-white on-dark shadow-[0_8px_30px_-12px_rgba(15,42,46,0.45)]", // no azul do final
};

function fundoDoMenu() {
  if (window.scrollY <= 40) return "topo";
  const passagem = document.getElementById("passagem-final");
  const topo = passagem ? passagem.getBoundingClientRect().top : Infinity;
  // 44px = meio da barra flutuante; vira azul quando esse ponto alcança o azul forte do degradê
  return 44 - topo >= 175 ? "azul" : "claro";
}

// Depois da hero a barra se esconde. Ela volta quando o mouse chega perto do topo da página,
// quando recebe foco pelo teclado ou, em telas de toque (sem mouse), quando a pessoa rola para cima.
const ZONA_DO_MOUSE = 100; // px a partir do topo da janela

function passouDaHero() {
  const hero = document.getElementById("top");
  return hero ? hero.getBoundingClientRect().bottom <= 80 : window.scrollY > window.innerHeight;
}

export function Nav({ content, claro = false }) {
  const [open, setOpen] = useState(false);
  const [fundo, setFundo] = useState(claro ? "claro" : "topo");
  const [escondida, setEscondida] = useState(false);
  const [mouseNoTopo, setMouseNoTopo] = useState(false);
  const [subindo, setSubindo] = useState(false);
  const [focada, setFocada] = useState(false);
  useEffect(() => {
    const temMouse = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    let ultimoY = window.scrollY;
    const f = () => {
      const f0 = fundoDoMenu();
      setFundo(claro && f0 === "topo" ? "claro" : f0); // página sem vídeo no topo: menu já começa claro
      setEscondida(passouDaHero());
      const y = window.scrollY;
      if (!temMouse && Math.abs(y - ultimoY) > 6) setSubindo(y < ultimoY);
      ultimoY = y;
    };
    const mover = (e) => setMouseNoTopo(e.clientY <= ZONA_DO_MOUSE);
    const sair = () => setMouseNoTopo(false);
    f();
    window.addEventListener("scroll", f, { passive: true });
    window.addEventListener("resize", f);
    if (temMouse) {
      window.addEventListener("mousemove", mover, { passive: true });
      document.documentElement.addEventListener("mouseleave", sair);
    }
    return () => {
      window.removeEventListener("scroll", f);
      window.removeEventListener("resize", f);
      window.removeEventListener("mousemove", mover);
      document.documentElement.removeEventListener("mouseleave", sair);
    };
  }, [claro]);
  const visivel = open || focada || !escondida || mouseNoTopo || subindo;
  const estilo = ESTILOS[open ? "claro" : fundo];
  // sobre o azul a logo azul sumiria: usa a versão na cor do fundo
  const sobreAzul = !open && fundo === "azul";
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 px-3 pt-3 md:px-5 md:pt-4">
      <div
        onFocus={() => setFocada(true)}
        onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setFocada(false); }}
        className={`mx-auto flex h-[60px] max-w-[1180px] items-center justify-between rounded-full border pl-5 pr-2 backdrop-blur-md transition-[background-color,border-color,color,box-shadow,transform,opacity] duration-300 ease-out motion-reduce:transition-none md:pl-6 ${estilo} ${visivel ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none -translate-y-[calc(100%+24px)] opacity-0"}`}
      >
        <a href="/#top" className="flex items-center gap-2.5" aria-label={`${content.site.name}, início`}>
          <img src={sobreAzul ? content.site.logoClaro : content.site.logo} alt={content.site.logoAlt} className="h-8 w-8" />
          <span className={`font-display text-[24px] font-semibold tracking-tight ${sobreAzul ? "text-bg" : ""}`}>{content.site.name}</span>
        </a>
        <nav aria-label="Principal" className="hidden items-center gap-8 lg:flex">
          {content.nav.map((l) => (
            <a key={l.href} href={l.href} className="text-[16px] hover:opacity-70">{l.label}</a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <div className="hidden lg:block"><CtaButton className={`${estilo.includes("text-ink") ? "btn-primary" : "btn-light"} px-4 py-2 font-normal`} content={content} /></div>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-current/50 lg:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            onClick={() => setOpen(!open)}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
              {open ? <path d="M4 4l12 12M16 4 4 16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /> : <path d="M3 6h14M3 14h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div id="menu-mobile" className="fixed inset-0 z-50 flex flex-col bg-bg text-ink lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="container-s flex h-[72px] items-center justify-between">
            <span className="flex items-center gap-2.5">
              <img src={content.site.logo} alt="" className="h-9 w-9" />
              <span className="font-display text-[26px] font-semibold">{content.site.name}</span>
            </span>
            <button type="button" className="grid h-11 w-11 place-items-center rounded-full border border-ink/30" aria-label="Fechar menu" onClick={() => setOpen(false)} autoFocus>
              <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 4l12 12M16 4 4 16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
            </button>
          </div>
          <nav className="container-s flex flex-1 flex-col justify-center gap-5" aria-label="Menu móvel">
            {content.nav.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="font-display text-[40px] leading-tight text-ink">{l.label}</a>
            ))}
            <div className="pt-6" onClick={() => setOpen(false)}><CtaButton content={content} /></div>
          </nav>
        </div>
      )}
    </header>
  );
}
