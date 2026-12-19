import { content } from "./content.js";
import Layout from "./components/Layout.jsx";
import Hero from "./components/Hero.jsx";
import Value from "./components/Value.jsx";
import Journey from "./components/Journey.jsx";
import Security from "./components/Security.jsx";
import Testimonials from "./components/Testimonials.jsx";
import Calculadora from "./components/Calculadora.jsx";

export default function App() {
  return (
    <Layout content={content}>
      <Hero content={content} />
      <Value content={content} />
      <Journey content={content} />
      <Security content={content} />
      <Calculadora content={content} />
      {content.testimonials.visivel ? <Testimonials content={content} /> : null}
    </Layout>
  );
}
