import { useCallback, useMemo, useState } from "react";
import { ModalContext } from "./shared.jsx";
import { Nav } from "./Header.jsx";
import FinalBanner from "./FinalBanner.jsx";
import Footer from "./Footer.jsx";
import Modal from "./Modal.jsx";

// Moldura comum às páginas: menu flutuante, chamada final + rodapé e o formulário de contato.
// navClara: a página não começa sobre vídeo escuro, então o menu já nasce claro.
export default function Layout({ content, navClara = false, pularPara = "#solucao", children }) {
  const [open, setOpen] = useState(false);
  const openFn = useCallback(() => setOpen(true), []);
  const closeFn = useCallback(() => setOpen(false), []);
  const ctx = useMemo(() => ({ open: openFn }), [openFn]);
  return (
    <ModalContext.Provider value={ctx}>
      <a href={pularPara} className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[70] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2">Ir para o conteúdo</a>
      <Nav content={content} claro={navClara} />
      <main>{children}</main>
      {/* chamada final e rodapé formam uma única tela azul */}
      <div id="passagem-final" className="passagem-final flex flex-col lg:min-h-[100svh]">
        <FinalBanner content={content} />
        <Footer content={content} />
      </div>
      {open && <Modal content={content} onClose={closeFn} />}
    </ModalContext.Provider>
  );
}
