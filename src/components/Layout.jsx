import { Nav } from "./Header.jsx";
import FinalBanner from "./FinalBanner.jsx";
import Footer from "./Footer.jsx";

// Moldura da página: menu, chamada final e rodapé.
export default function Layout({ content, children }) {
  return (
    <>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[70] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2">{content.menu.pular}</a>
      <Nav content={content} />
      <main id="conteudo" className="moldura">
        {children}
        <FinalBanner content={content} />
      </main>
      <Footer content={content} />
    </>
  );
}
