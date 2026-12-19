import { Reveal, Titulo } from "./shared.jsx";
import DemoVideo from "./DemoVideo.jsx";

export default function Value({ content }) {
  const v = content.value;
  return (
    <section id={v.id} className="secao">
      <div className="container-s">
        <Titulo partes={v.title} />
        <Reveal as="figure" delay={100} className="mt-10">
          <div className="rounded-2xl border border-line md:rounded-3xl">
            <DemoVideo video={v.video} />
          </div>
          <figcaption className="mt-3 text-[14px] text-mute">{v.legenda}</figcaption>
        </Reveal>
      </div>
    </section>
  );
}
