import { ArrowDown, BadgeCheck, SlidersHorizontal, Ticket } from "lucide-react";

import type { Creator } from "../creators";
import { useLang } from "../lang";
import { BuyPage } from "./BuyPage";

const TEXT = {
  es: {
    badge: "Partner oficial de VRes",
    lead: "Los colores y la resolución que usa {name}, en tu PC. Con su código pagas {price} de por vida.",
    code: "Código",
    cta: "Comprar con su código",
    setupTitle: "Su configuración",
    setupSoon: "El Look {name} llega a VRes con la próxima actualización: lo eliges en Pantalla → Looks y queda igual que el suyo.",
  },
  en: {
    badge: "Official VRes partner",
    lead: "The colors and resolution {name} plays with, on your PC. With their code you pay {price} for life.",
    code: "Code",
    cta: "Buy with their code",
    setupTitle: "Their setup",
    setupSoon: "The {name} Look comes to VRes with the next update: pick it in Display → Looks and you're set like them.",
  },
  pt: {
    badge: "Parceiro oficial do VRes",
    lead: "As cores e a resolução que {name} usa, no seu PC. Com o código você paga {price} para sempre.",
    code: "Código",
    cta: "Comprar com o código",
    setupTitle: "A configuração",
    setupSoon: "O Look {name} chega ao VRes na próxima atualização: escolha em Tela → Looks e fica igual ao dele.",
  },
} as const;

/** Página de un creador partner (/fazer): su código ya aplicado y el checkout en la misma página. */
export function CreatorPage({ creator }: { creator: Creator }) {
  const { lang } = useLang();
  const t = TEXT[lang];
  const fill = (text: string) => text.replaceAll("{name}", creator.name).replaceAll("{price}", creator.price);
  return (
    <>
      <section className="relative overflow-hidden px-5 pt-28 pb-10 sm:px-8 sm:pt-36">
        <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_50%_20%,#000,transparent_70%)]" />
        <div className="relative mx-auto flex max-w-6xl flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex max-w-2xl flex-col gap-6">
            <p className="flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.35em] text-lime uppercase">
              <BadgeCheck className="size-5" aria-hidden /> {t.badge}
            </p>
            <h1 className="font-display text-7xl leading-[0.85] font-black tracking-tight uppercase [text-shadow:0_0_60px_rgb(158_250_18/0.25)] sm:text-9xl">
              {creator.name}
            </h1>
            <p className="text-lg text-white/80 sm:text-xl">{fill(t.lead)}</p>
            <div className="flex flex-wrap items-center gap-4">
              <span className="cut-sm inline-flex items-center gap-3 border border-lime/60 bg-lime/[0.08] px-5 py-3 font-mono text-lg font-bold tracking-[0.25em] text-white">
                <Ticket className="size-5 text-lime" aria-hidden />
                <span className="text-xs tracking-widest text-white/60">{t.code}</span> {creator.code}
              </span>
              <a
                href="#comprar"
                className="cut inline-flex items-center gap-3 bg-lime px-7 py-4 font-display text-sm font-black tracking-wider text-ink uppercase shadow-[0_0_40px_rgb(158_250_18/0.3)] transition-[filter] hover:brightness-110"
              >
                {t.cta} <ArrowDown className="size-5" aria-hidden />
              </a>
            </div>
            {creator.links && (
              <p className="flex flex-wrap gap-4 text-sm text-white/60">
                {creator.links.map((link) => (
                  <a key={link.url} href={link.url} target="_blank" rel="noreferrer" className="underline hover:text-lime">
                    {link.label}
                  </a>
                ))}
              </p>
            )}
          </div>
          {creator.photo && (
            <img
              src={creator.photo}
              alt={creator.name}
              className="cut aspect-[4/5] w-full max-w-sm border border-lime/40 object-cover shadow-[0_0_80px_rgb(158_250_18/0.15)]"
            />
          )}
        </div>
        <div className="relative mx-auto mt-12 max-w-6xl border border-line-strong bg-panel/70 p-6">
          <h2 className="flex items-center gap-3 font-display text-xl font-black uppercase">
            <SlidersHorizontal className="size-5 text-lime" aria-hidden /> {t.setupTitle}
          </h2>
          {creator.setup ? (
            <dl className="mt-4 grid gap-3 sm:grid-cols-3">
              {creator.setup.map((row) => (
                <div key={row.label} className="border border-line p-3">
                  <dt className="font-mono text-xs tracking-widest text-white/55 uppercase">{row.label}</dt>
                  <dd className="mt-1 font-display text-2xl font-black text-white">{row.value}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="mt-3 text-white/70">{fill(t.setupSoon)}</p>
          )}
        </div>
      </section>
      <BuyPage creator={creator} />
    </>
  );
}
