"use client";

// Página inteira. É interativa (menu, abas, calculadora), por isso roda também no navegador.
import { content } from "./content.js";
import Layout from "./components/Layout.jsx";
import Hero from "./components/Hero.jsx";
import JanelaProduto from "./components/JanelaProduto.jsx";
import Value from "./components/Value.jsx";
import Journey from "./components/Journey.jsx";
import Revisao from "./components/Revisao.jsx";
import Security from "./components/Security.jsx";
import Calculadora from "./components/Calculadora.jsx";
import Perguntas from "./components/Perguntas.jsx";
import Testimonials from "./components/Testimonials.jsx";

export default function App() {
  return (
    <Layout content={content}>
      <Hero content={content} />
      <JanelaProduto content={content} />
      <Value content={content} />
      <Journey content={content} />
      <Revisao content={content} />
      <Security content={content} />
      <Calculadora content={content} />
      <Perguntas content={content} />
      {content.testimonials.visivel ? <Testimonials content={content} /> : null}
    </Layout>
  );
}
