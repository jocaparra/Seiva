import { useEffect, useState } from "react";

// Barra flutuante no estilo da v1: cápsula translúcida com a logo, os links e o botão de contato.
// Depois da hero ela se esconde; volta quando o mouse chega perto do topo, com foco do teclado ou, em telas de toque, ao rolar para cima.
const ZONA_DO_MOUSE = 100;
const passouDaHero = () => {
  const hero = document.getElementById("top");
  return hero ? hero.getBoundingClientRect().bottom <= 80 : window.scrollY > window.innerHeight;
};

export default function Nav({ links, whatsapp, cta }) {
  const [open, setOpen] = useState(false);
  const [escondida, setEscondida] = useState(false);
  const [mouseNoTopo, setMouseNoTopo] = useState(false);
  const [subindo, setSubindo] = useState(false);
  const [focada, setFocada] = useState(false);

  useEffect(() => {
    const temMouse = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    let ultimoY = window.scrollY;
    const f = () => {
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
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open]);

  const visivel = open || focada || !escondida || mouseNoTopo || subindo;
  const botao = "flex min-h-[34px] items-center justify-center rounded-[4px] border border-linha bg-areia px-[14px] py-[4px] font-sfp text-[16px] font-normal leading-[24px] tracking-[0px] text-tinta whitespace-nowrap hover:bg-[#d8d0bf]";

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 px-3 pt-3 md:px-5 md:pt-4">
      <div
        onFocus={() => setFocada(true)}
        onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setFocada(false); }}
        className={`mx-auto flex h-[50px] max-w-[1080px] items-center justify-between rounded-[14px] border border-tinta/10 bg-papel/80 pl-4 pr-[7px] text-tinta shadow-[0_8px_30px_-12px_rgba(23,23,21,0.25)] backdrop-blur-md transition-[transform,opacity] duration-300 ease-out motion-reduce:transition-none md:pl-5 ${visivel ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none -translate-y-[calc(100%+24px)] opacity-0"}`}
      >
        <a href="#top" className="flex items-center gap-2.5" aria-label="Seiva, início">
          <img src="/logo.svg" alt="Logo da Seiva, uma árvore azul em três camadas" className="h-7 w-7" />
          <span className="font-sfd text-[20px] font-semibold tracking-tight">Seiva</span>
        </a>
        <div className="flex items-center gap-5">
          <nav aria-label="Principal" className="hidden items-center gap-5 font-sfp lg:flex">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="text-[16px] font-normal leading-[24px] tracking-[0px] hover:opacity-70">{l.label}</a>
            ))}
          </nav>
          <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={`${botao} hidden lg:flex`}>{cta}</a>
          <button
            type="button"
            className="grid h-9 w-9 place-items-center rounded-full border border-current/50 lg:hidden"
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
        <div id="menu-mobile" className="pointer-events-auto fixed inset-0 z-50 flex flex-col bg-papel text-tinta lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="flex h-[72px] items-center justify-between px-5">
            <span className="flex items-center gap-2.5">
              <img src="/logo.svg" alt="" className="h-9 w-9" />
              <span className="font-sfd text-[26px] font-semibold">Seiva</span>
            </span>
            <button type="button" className="grid h-11 w-11 place-items-center rounded-full border border-tinta/30" aria-label="Fechar menu" onClick={() => setOpen(false)} autoFocus>
              <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 4l12 12M16 4 4 16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
            </button>
          </div>
          <nav className="flex flex-1 flex-col justify-center gap-5 px-5 font-sfd" aria-label="Menu móvel">
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-[40px] leading-tight">{l.label}</a>
            ))}
            <div className="pt-6" onClick={() => setOpen(false)}>
              <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={`${botao} w-fit`}>{cta}</a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
