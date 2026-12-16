import Nav from "./Nav.jsx";
// Implementação do frame "Body" do Figma (1440 px). Textos, cores, tamanhos e espaçamentos como no design.
// WhatsApp da equipe (DDI 55 + DDD 19 + número)
const WHATSAPP = `https://wa.me/5519999560806?text=${encodeURIComponent("Olá! Vim pelo site da Seiva e gostaria de falar com a equipe.")}`;

const LINKS = [
  { label: "O que fazemos", href: "#o-que-fazemos" },
  { label: "Para quem", href: "#para-quem" },
];

const Botao = ({ children, className = "", href = "#" }) => (
  <a href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className={`flex min-h-[40px] items-center justify-center rounded-[4px] border border-linha bg-areia px-[20px] py-[9px] font-sfp text-[16px] font-medium leading-[19.2px] tracking-[-0.16px] text-tinta whitespace-nowrap ${className}`}>
    <span className="translate-y-px">{children}</span>
  </a>
);

const Rotulo = ({ children, className = "" }) => (
  <p className={`font-sfc text-[13px] font-semibold uppercase leading-[16.9px] tracking-[1.56px] whitespace-nowrap ${className}`}>{children}</p>
);

const passos = [
  ["01", "Diagnóstico", "Lemos seus demonstrativos e guias e mostramos o que foi glosado e por quê."],
  ["02", "Recurso", "Separamos o que vale recorrer, preparamos a defesa e uma pessoa revisa."],
  ["03", "Acompanhamento", "Cuidamos dos prazos e conferimos no demonstrativo o que o convênio pagou."],
];

const itens = [
  ["Demonstrativos e guias", "Os demonstrativos e guias que a sua clínica exporta.Sem acesso ao seu sistema."],
  ["Motivos e prazos", "Os convênios e o período que você quer analisar."],
  ["Revisão humana", "Você confere a lista de glosas em aberto antes de começarmos os recursos."],
];

export default function Home() {
  return (
    <div className="home-v4 flex min-h-[1922.328px] w-full flex-col items-center bg-papel">
      <Nav links={LINKS} whatsapp={WHATSAPP} cta="Falar com a nossa equipe" />
      {/* Header */}
      <header className="relative w-full shrink-0">
        <div className="relative mx-auto flex h-[56px] w-full max-w-[1440px] items-center justify-between border-b border-transparent px-[80px] max-lg:px-5">
        </div>
      </header>

      <main className="flex w-full flex-1 flex-col items-start">
        {/* Hero */}
        <section id="top" className="relative flex h-[max(610.391px,calc(100svh-56px))] w-full flex-col items-start overflow-clip pt-[max(0px,calc((100svh-56px-610.391px)/2))] max-lg:h-[calc(100svh-56px)] max-lg:justify-center max-lg:pb-0 max-lg:pt-0">
          <div className="flex w-full flex-col items-center">
            <div className="flex w-[1280px] flex-col items-start pt-[36px] max-lg:w-full max-lg:px-5">
              <div className="w-[680px] max-w-[680px] max-lg:w-full">
                <h1 className="m-0 w-[680px] font-sfd text-[56px] font-normal leading-[58.8px] tracking-[-2.24px] text-tinta [text-wrap:balance] max-lg:w-full max-lg:text-[40px] max-lg:leading-[42px] max-lg:tracking-[-1.6px]">
                  Receba o que o convênio deixou de pagar.
                </h1>
              </div>
              <div className="pt-[18px]">
                <p className="m-0 w-[680px] font-sfp text-[20px] font-normal leading-[26px] tracking-[-0.4px] text-cinza max-lg:w-full">
                  Preparamos os recursos das glosas. Você só paga sobre o que o convênio pagar de fato.
                </p>
              </div>
              <div className="pt-[28px]"><Botao href={WHATSAPP}>Falar com a nossa equipe</Botao></div>
            </div>
          </div>
          <img alt="" src="/img/arvore.png" className="mt-6 block aspect-[3/2] w-full object-cover lg:hidden" />
          {/* faixa verde e árvore ficam ancorados na base da hero, onde ela encontra a próxima seção */}
          <div className="absolute bottom-0 left-1/2 h-0 w-[1280px] -translate-x-1/2 max-lg:hidden">
            <div className="absolute bottom-[83.4px] left-[-86px] h-[120px] w-[1151.094px]">
              <div className="absolute inset-[0_-84.99%_0_0]">
                <img alt="" className="block size-full max-w-none" src="/img/faixa.svg" />
              </div>
              {/* completa o verde da faixa até a borda esquerda da página, em qualquer largura de tela (cobre também o fio de 1 px da borda esquerda da faixa) */}
              <div aria-hidden className="absolute right-[calc(100%-1px)] top-0 h-full w-screen border-t border-[#171715]/5 bg-[#DBE2CF]" />
            </div>
            <div className="absolute bottom-[-28px] left-[232px] h-[770px] w-[1154px]">
              <img alt="" className="pointer-events-none absolute inset-0 size-full max-w-none object-cover" src="/img/arvore.png" />
            </div>
          </div>
        </section>

        {/* O que fazemos */}
        <section id="o-que-fazemos" className="flex w-full scroll-mt-0 flex-col items-center bg-papel">
          <div className="relative h-[497.539px] w-[1280px] max-lg:h-auto max-lg:w-full max-lg:px-5 max-lg:py-8">
            <Rotulo className="absolute left-0 top-[32px] text-cinza max-lg:static">O que fazemos</Rotulo>
            <p className="absolute left-0 top-[80px] m-0 w-[480px] whitespace-pre-wrap font-sfd text-[40px] font-normal leading-[44px] tracking-[-1.6px] text-tinta [text-wrap:balance] max-lg:static max-lg:mt-4 max-lg:w-full">
              {"Da glosa ao "}
              <br aria-hidden />
              dinheiro na conta
            </p>
            <p className="absolute left-[570.66px] top-[86px] m-0 w-[620px] font-sfp text-[19px] font-normal leading-[27.55px] tracking-[-0.285px] text-tinta max-lg:static max-lg:mt-6 max-lg:w-full">
              A Seiva ajuda clínicas a receber o que o convênio, deixou de pagar.
              <br aria-hidden />
              Nós fazemos o trabalho de recurso por você.
            </p>
            <div className="absolute left-0 top-[216.64px] grid w-[1280px] grid-cols-[410.66px_410.66px_410.66px] grid-rows-[168.9px] gap-[24px] max-lg:static max-lg:mt-8 max-lg:w-full max-lg:grid-cols-1 max-lg:grid-rows-none">
              {passos.map(([n, t, d]) => (
                <div key={n} className="flex flex-col items-start self-stretch justify-self-stretch rounded-[10px] border border-linha bg-cartao px-[24px] pb-[28px] pt-[24px]">
                  <div className="flex w-full flex-col items-start">
                    <div className="flex h-[28.891px] w-[360.656px] flex-col items-start pb-[12px] max-lg:w-full">
                      <Rotulo className="text-cinza !normal-case !uppercase">{n}</Rotulo>
                    </div>
                    <div className="relative h-[25.008px] w-[360.664px] max-lg:w-full">
                      <p className="absolute left-0 top-[0.51px] m-0 font-sfp text-[20px] font-medium leading-[25px] tracking-[-0.4px] text-tinta whitespace-nowrap">{t}</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-start pt-[10px]">
                    <p className="m-0 w-[360px] font-sfp text-[17px] font-normal leading-[25.5px] tracking-[0px] text-cinza max-lg:w-full">{d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Para quem */}
        <section id="para-quem" className="flex w-full flex-col items-start border-t border-linha bg-cartao">
          <div className="flex w-full flex-col items-center">
            <div className="relative h-[636.398px] w-[1280px] max-lg:h-auto max-lg:w-full max-lg:px-5 max-lg:py-8">
              <Rotulo className="absolute left-0 top-[104px] text-cinza max-lg:static">Para quem</Rotulo>
              <div className="absolute left-0 top-[152px] inline-grid grid-cols-[1280px] grid-rows-[372.4px] gap-[24px] max-lg:static max-lg:mt-4 max-lg:grid max-lg:w-full max-lg:grid-cols-1 max-lg:grid-rows-none">
                <article className="relative grid grid-cols-[479.16px_670.84px] grid-rows-[51.9px_35.2px_147.3px_68px] gap-x-[64px] self-stretch justify-self-stretch rounded-[10px] border border-linha bg-papel px-[32px] pb-[36px] pt-[32px] max-lg:grid-cols-1 max-lg:grid-rows-none max-lg:gap-y-4 max-lg:px-5">
                  <div className="[grid-column:1/span_2] row-start-1 flex flex-col items-start justify-self-start self-stretch pb-[24px] max-lg:[grid-column:1]">
                    <div className="relative flex h-[28px] w-[87px] flex-col items-start rounded-[4px] bg-areia px-[10px] pb-[5px] pt-[6px]">
                      <Rotulo className="text-tinta">Clínicas</Rotulo>
                    </div>
                  </div>
                  <div className="col-start-1 row-start-2 flex flex-col items-start self-stretch">
                    <p className="m-0 font-sfd text-[32px] font-normal leading-[35.2px] tracking-[-1.28px] text-tinta [text-wrap:balance] whitespace-nowrap max-lg:whitespace-normal max-lg:text-[28px]">Clínicas que atendem convênio</p>
                  </div>
                  <div className="col-start-1 row-start-3 flex h-[66.188px] max-w-[620px] flex-col items-start self-start pt-[14px] max-lg:h-auto">
                    <p className="m-0 w-[479.164px] font-sfp text-[18px] font-normal leading-[26.1px] tracking-[-0.27px] text-tinta max-lg:w-full">Para quem quer receber o que o convênio recusou, sem sobrecarregar a equipe.</p>
                  </div>
                  <div className="col-start-2 [grid-row:2/span_3] flex h-[250.5px] flex-col items-start self-start border-t border-linha max-lg:[grid-column:1] max-lg:[grid-row:auto] max-lg:h-auto">
                    {itens.map(([t, d], i) => (
                      <div key={t} className={`grid w-full grid-cols-[670.84px] grid-rows-[22.5px_24px] gap-[4px] py-[16px] max-lg:grid-cols-1 max-lg:grid-rows-none ${i ? "border-t border-linha" : ""}`}>
                        <p className="m-0 font-sfp text-[18px] font-medium leading-[22.5px] tracking-[-0.36px] text-tinta whitespace-nowrap">{t}</p>
                        <p className="m-0 font-sfp text-[16px] font-normal leading-[24px] tracking-[0px] text-cinza whitespace-nowrap max-lg:whitespace-normal">{d}</p>
                      </div>
                    ))}
                  </div>
                  <div className="relative col-start-1 row-start-4 flex w-[100px] flex-col items-center self-stretch justify-self-start pt-[28px] max-lg:[grid-column:1] max-lg:[grid-row:auto] max-lg:h-[68px]">
                    <Botao href={WHATSAPP} className="absolute left-0 top-[27.67px]">Fale conosco</Botao>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="flex w-[1280px] shrink-0 items-center justify-between border-t border-rodape pb-[22px] pt-[14px] max-lg:w-full max-lg:px-5">
        <p className="m-0 font-sfc text-[14px] font-normal leading-[21px] text-cinza whitespace-nowrap">© 2026 Seiva, Inc.</p>
        <nav className="flex items-start gap-[24px]">
          {["Privacidade", "Termos"].map((l) => (
            <a key={l} href="#" className="flex min-h-[44px] items-center self-stretch font-sfc text-[14px] font-normal leading-[21px] text-cinza whitespace-nowrap">{l}</a>
          ))}
        </nav>
      </footer>
    </div>
  );
}
