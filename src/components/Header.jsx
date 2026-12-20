import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, navigationMenuTriggerStyle } from "@/components/ui/navigation-menu";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { CtaButton } from "./shared.jsx";
import { ModeToggle } from "./mode-toggle.jsx";

function Marca({ site }) {
  return (
    <a href="#top" className="flex items-center gap-2.5" aria-label={`${site.name}, início`}>
      <img src={site.logo} alt={site.logoAlt} className="h-8 w-8 dark:hidden" />
      <img src={site.logoEscuro} alt={site.logoAlt} className="hidden h-8 w-8 dark:block" />
      <span className="font-display text-[22px] font-semibold tracking-tight">{site.name}</span>
    </a>
  );
}

export function Nav({ content }) {
  const m = content.menu;
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/90 backdrop-blur-md">
      <div className="moldura">
      <div className="container-s flex h-16 items-center justify-between gap-4">
        <Marca site={content.site} />
        <NavigationMenu aria-label={m.principal} className="hidden lg:flex">
          <NavigationMenuList>
            {content.nav.map((l) => (
              <NavigationMenuItem key={l.href}>
                <NavigationMenuLink href={l.href} className={`${navigationMenuTriggerStyle()} rounded-full bg-transparent text-[15px]`}>{l.label}</NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>
        <div className="flex items-center gap-2">
        <div className="hidden lg:block"><CtaButton size="sm" content={content} /></div>
        <ModeToggle textos={m.tema} className="h-11 w-11 lg:h-9 lg:w-9" />
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="h-11 w-11 lg:hidden" aria-label={m.abrir}><Menu /></Button>
          </SheetTrigger>
          <SheetContent className="flex w-[85%] flex-col bg-bg pt-20">
            <SheetTitle className="sr-only">{m.titulo}</SheetTitle>
            <SheetDescription className="sr-only">{m.principal}</SheetDescription>
            <nav aria-label={m.principal} className="flex flex-col">
              {content.nav.map((l) => (
                <SheetClose asChild key={l.href}>
                  <a href={l.href} className="border-b border-line py-4 text-[24px] font-medium">{l.label}</a>
                </SheetClose>
              ))}
            </nav>
            <CtaButton className="mt-6" content={content} />
          </SheetContent>
        </Sheet>
        </div>
      </div>
      </div>
    </header>
  );
}
