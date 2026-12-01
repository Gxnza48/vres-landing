import { ArrowRight, BadgeCheck, Check, Copy } from "lucide-react";
import { useState } from "react";

import { type Creator, type Social, visibleCreators } from "../creators";
import { useLang } from "../lang";
import { BUY_URL } from "../release";
import { Reveal } from "./ui";

const TEXT = {
  es: {
    badge: "Partner oficial",
    pitch: "Juega con VRes. Usa su código de creador al pagar y te ahorras 0,50 USD: pagas {price} de por vida.",
    code: "Código de creador",
    copy: "Copiar código",
    copied: "¡Copiado!",
    buy: "Ir a comprar",
  },
  en: {
    badge: "Official partner",
    pitch: "Plays with VRes. Use their creator code at checkout and save 0.50 USD: you pay {price} for life.",
    code: "Creator code",
    copy: "Copy code",
    copied: "Copied!",
    buy: "Go to checkout",
  },
  pt: {
    badge: "Parceiro oficial",
    pitch: "Joga com o VRes. Use o código de criador ao pagar e economize 0,50 USD: você paga {price} para sempre.",
    code: "Código de criador",
    copy: "Copiar código",
    copied: "Copiado!",
    buy: "Ir para a compra",
  },
} as const;

/** Íconos de marca (trazos de Simple Icons, CC0). */
export function SocialIcon({ kind, className = "size-5" }: { kind: Social; className?: string }) {
  if (kind === "instagram") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden>
        <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="17.6" cy="6.4" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  const paths: Record<Exclude<Social, "instagram">, string> = {
    x: "M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z",
    twitch:
      "M11.571 4.714h1.715v5.143H11.57zm4.715 0H18v5.143h-1.714zM6 0L1.714 4.286v15.428h5.143V24l4.286-4.286h3.428L22.286 12V0zm14.571 11.143l-3.428 3.428h-3.429l-3 3v-3H6.857V1.714h13.714Z",
    youtube:
      "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
  };
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d={paths[kind]} />
    </svg>
  );
}

function CreatorCard({ creator }: { creator: Creator }) {
  const { lang } = useLang();
  const t = TEXT[lang];
  const [copied, setCopied] = useState(false);
  return (
    <Reveal className="mx-auto max-w-6xl">
      <div className="cut relative overflow-hidden border border-lime/45 bg-lime/[0.05] shadow-[0_0_70px_rgb(158_250_18/0.14)]">
        <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_20%_50%,#000,transparent_70%)]" />
        <div className="relative grid gap-8 p-7 sm:p-10 md:grid-cols-[auto_minmax(0,1fr)] md:items-center">
          <img
            src={creator.photo}
            alt={creator.name}
            loading="lazy"
            className="cut aspect-square w-40 border-2 border-lime/70 object-cover shadow-[0_0_50px_rgb(158_250_18/0.3)] sm:w-56"
          />
          <div className="flex min-w-0 flex-col gap-5">
            <div>
              <p className="flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.35em] text-lime uppercase">
                <BadgeCheck className="size-5" aria-hidden /> {t.badge}
              </p>
              <h2 className="mt-2 font-display text-6xl leading-none font-black tracking-tight uppercase sm:text-7xl">{creator.name}</h2>
              <p className="mt-2 text-sm text-white/65">{creator.tagline[lang]}</p>
            </div>
            <p className="max-w-xl text-white/85">{t.pitch.replace("{price}", creator.price)}</p>
            <div className="flex flex-wrap items-stretch gap-3">
              <div className="flex items-center gap-4 border border-lime/60 bg-ink/70 py-2 pr-2 pl-4">
                <span className="flex flex-col">
                  <span className="font-mono text-[10px] tracking-widest text-white/55 uppercase">{t.code}</span>
                  <span className="font-display text-2xl font-black tracking-[0.2em] text-lime">{creator.code}</span>
                </span>
                <button
                  type="button"
                  onClick={() => {
                    void navigator.clipboard.writeText(creator.code).then(() => {
                      setCopied(true);
                      window.setTimeout(() => setCopied(false), 2000);
                    });
                  }}
                  className="cut-sm inline-flex items-center gap-2 bg-lime px-4 py-3 font-display text-xs font-black tracking-wider text-ink uppercase transition-[filter] hover:brightness-110"
                >
                  {copied ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />}
                  {copied ? t.copied : t.copy}
                </button>
              </div>
              <a
                href={BUY_URL}
                className="cut inline-flex items-center gap-3 border border-white/20 bg-white/5 px-6 py-3 font-display text-sm font-black tracking-wider text-white uppercase transition hover:border-lime/60 hover:text-lime"
              >
                {t.buy} <ArrowRight className="size-4" aria-hidden />
              </a>
            </div>
            <ul className="flex flex-wrap gap-2">
              {creator.links.map((link) => (
                <li key={link.url}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 border border-line-strong bg-panel/70 px-3 py-2 text-sm text-white/80 transition hover:border-lime/60 hover:text-lime"
                  >
                    <SocialIcon kind={link.kind} className="size-4" /> {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

/** Creadores partner en la portada (solo los que tienen acuerdo, salvo en vistas previas). */
export function CreatorPartners() {
  const creators = visibleCreators();
  if (!creators.length) return null;
  return (
    <section id="creadores" className="relative scroll-mt-16 flex flex-col gap-6 px-5 py-12 sm:px-8 sm:py-16">
      {creators.map((creator) => (
        <CreatorCard key={creator.slug} creator={creator} />
      ))}
    </section>
  );
}
