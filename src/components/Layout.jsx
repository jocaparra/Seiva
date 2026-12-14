import { Nav } from "./Header.jsx";
import FinalBanner from "./FinalBanner.jsx";
import Footer from "./Footer.jsx";

// Moldura comum às páginas: menu flutuante, chamada final + rodapé.
// O contato agora é pelo WhatsApp (content.site.whatsapp). O formulário (Modal.jsx) está guardado, sem uso.
// navClara: a página não começa sobre vídeo escuro, então o menu já nasce claro.
export default function Layout({ content, navClara = false, pularPara = "#solucao", children }) {
  return (
    <>
      <a href={pularPara} className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[70] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2">Ir para o conteúdo</a>
      <Nav content={content} claro={navClara} />
      <main>{children}</main>
      {/* chamada final e rodapé formam uma única tela azul */}
      <div id="passagem-final" className="passagem-final flex flex-col lg:min-h-[100svh]">
        <FinalBanner content={content} />
        <Footer content={content} />
      </div>
    </>
  );
}
