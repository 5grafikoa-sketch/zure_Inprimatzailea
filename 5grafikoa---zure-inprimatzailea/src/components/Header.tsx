import { useEffect, useState } from "react";
import { logos } from "../assets";
import { cn } from "../utils/cn";
import { btn, ChevronIcon, CloseIcon, MenuIcon } from "./ui";

const SERVICES_MENU = [
  { to: "/impression", label: "Atelier d’impression numérique" },
  { to: "/creation", label: "Création graphique, Web & Formations" },
  { to: "/realisations", label: "Réalisations & fiches de fabrication" },
];

export function Header({ path }: { path: string }) {
  const [shrunk, setShrunk] = useState(false);
  const [open, setOpen] = useState(false);
  const [dropdown, setDropdown] = useState(false);

  useEffect(() => {
    const onScroll = () => setShrunk((s) => (s ? window.scrollY > 10 : window.scrollY > 80));
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setDropdown(false);
  }, [path]);

  const item = (active: boolean) =>
    cn(
      "relative whitespace-nowrap py-1.5 text-[14.5px] font-medium text-ink transition-colors hover:text-title",
      "after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:transition-colors",
      active ? "after:bg-brand-rust" : "after:bg-transparent hover:after:bg-brand",
    );
  const inServices = SERVICES_MENU.some((s) => s.to === path && s.to !== "/cap-2027");

  return (
    <header className={cn("sticky top-0 z-40 transition-colors", shrunk || open ? "bg-white/90 shadow-sm backdrop-blur-md" : "bg-white")}>
      <div
        className={cn(
          "mx-auto flex w-[90%] max-w-[1400px] items-center justify-between gap-4 transition-[height] duration-200",
          shrunk ? "h-[64px] md:h-[76px]" : "h-[64px] md:h-[100px]",
        )}
      >
        <a href="#/" className="shrink-0" aria-label="5grafikoa – Accueil">
          <img
            src={logos.compact}
            alt="5grafikoa"
            className={cn("h-8 w-auto md:h-9", !shrunk && "min-[1400px]:hidden")}
          />
          {!shrunk && (
            <img
              src={logos.full}
              alt="5grafikoa, Irarkola eta ekodiseinu grafikoa · Atelier d’impression et d’éco-conception graphique"
              className="hidden w-[340px] min-[1400px]:block min-[1500px]:w-[420px] min-[1600px]:w-[470px]"
            />
          )}
        </a>

        <div className="hidden items-center gap-4 min-[1180px]:flex">
          <nav aria-label="Menu principal" className="flex items-center gap-4">
            <a href="#/" className={item(path === "/")}>
              Accueil • Haziera
            </a>
            <a href="#/atelier" className={item(path === "/atelier")}>
              À Propos • Nor gira?
            </a>
            <div className="relative" onMouseEnter={() => setDropdown(true)} onMouseLeave={() => setDropdown(false)}>
              <button
                type="button"
                onClick={() => setDropdown((d) => !d)}
                aria-expanded={dropdown}
                className={cn(item(inServices), "flex items-center gap-1")}
              >
                Services • Zerbitzuak <ChevronIcon className="h-3.5 w-3.5" />
              </button>
              {dropdown && (
                <div className="absolute left-0 top-full w-[310px] pt-2">
                  <ul className="rounded-b-[5px] bg-white py-2 shadow-[0_10px_20px_rgba(41,51,61,0.12)]">
                    {SERVICES_MENU.map((s) => (
                      <li key={s.to}>
                        <a
                          href={`#${s.to}`}
                          onClick={() => setDropdown(false)}
                          className="block px-4 py-2 text-[15px] font-medium text-title hover:text-brand-yellow"
                        >
                          {s.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
            <a href="#/cap-2027" className={cn(item(path === "/cap-2027"), "flex items-center gap-1.5")}>
              Atelier 2027
              <span className="h-2 w-2 rounded-full bg-brand-rust" title="Nouveau" />
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <a href="#/devis" className={btn("pale", "hidden min-h-[34px] whitespace-nowrap px-3 py-1.5 text-[14px] font-bold min-[1280px]:inline-flex")}>
              Double devis
            </a>
            <a href="#/devis?onglet=rdv" className={btn("brand", "min-h-[34px] whitespace-nowrap px-3.5 py-1.5 text-[14px] font-bold")}>
              Contact • Harremana
            </a>
          </div>
        </div>

        <button
          type="button"
          className="flex items-center gap-2 text-brand min-[1180px]:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label="Menu"
        >
          <span className="text-sm font-medium">Menu</span>
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {open && (
        <nav aria-label="Menu mobile" className="max-h-[calc(100vh-64px)] overflow-y-auto border-t border-brand-beige bg-white min-[1180px]:hidden">
          <ul className="container-site space-y-1 py-4 text-[18px] font-medium text-title">
            {[
              { to: "/", label: "Accueil • Haziera" },
              { to: "/atelier", label: "À Propos • Nor gira?" },
              ...SERVICES_MENU,
              { to: "/devis", label: "Double devis • Aurrekontua" },
            ].map((l) => (
              <li key={l.to}>
                <a
                  href={`#${l.to}`}
                  onClick={() => setOpen(false)}
                  className={cn("block py-1.5", path === l.to && "text-brand-olive")}
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="pt-3">
              <a href="#/devis?onglet=rdv" onClick={() => setOpen(false)} className={btn("brand", "w-full")}>
                Contact • Harremana
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
