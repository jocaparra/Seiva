export default function Footer({ content }) {
  const f = content.footer;
  const legais = [f.terms, f.privacy].filter((l) => l.visivel);
  return (
    <footer className="border-t border-line">
      <div className="moldura">
      <div className="container-s flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
        <a href="#top" className="flex items-center gap-2.5 self-start" aria-label={`${content.site.name}, início`}>
          <img src={content.site.logo} alt={content.site.logoAlt} loading="lazy" className="h-8 w-8 dark:hidden" />
          <img src={content.site.logoEscuro} alt={content.site.logoAlt} loading="lazy" className="hidden h-8 w-8 dark:block" />
          <span className="text-[22px] font-semibold tracking-tight">{content.site.name}</span>
        </a>
        <nav aria-label={f.navegacao} className="flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
          {[...content.nav, ...legais].map((l) => <a key={l.label} href={l.href} className="hover:text-action">{l.label}</a>)}
        </nav>
        <p className="text-[14px] text-mute">© {content.site.year} {content.site.name}. {f.rights}</p>
      </div>
      </div>
    </footer>
  );
}
