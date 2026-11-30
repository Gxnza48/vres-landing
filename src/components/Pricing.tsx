import { Check, ShoppingCart, Sparkles } from "lucide-react";

import { useLang } from "../lang";
import { BUY_URL } from "../release";
import { Reveal, SectionHeader } from "./ui";

const TEXT = {
  es: {
    eyebrow: "Precio",
    title: "2 USD. Una vez. Para siempre.",
    subtitle: "Sin suscripciones ni publicidad. Lo pagas una vez y te quedas con todas las actualizaciones.",
    plan: "Licencia de por vida",
    once: "pago único",
    items: ["Todas las funciones de VRes", "Todas las actualizaciones futuras", "1 PC (puedes cambiarla cada 30 días)", "Rol Customer en el Discord"],
    buy: "Comprar ahora",
    note: "Pagas con tarjeta, Apple Pay o cripto y la key aparece al instante.",
    alphaTitle: "¿Ya usabas VRes?",
    alpha: "Si lo usabas antes de las licencias, eres alpha tester: es gratis para ti de por vida. Actualiza desde la app y se activa solo.",
  },
  en: {
    eyebrow: "Pricing",
    title: "2 USD. Once. Forever.",
    subtitle: "No subscriptions, no ads. Pay once and keep every update.",
    plan: "Lifetime license",
    once: "one-time",
    items: ["Every VRes feature", "Every future update", "1 PC (switch it every 30 days)", "Customer role on Discord"],
    buy: "Buy now",
    note: "Pay with card, Apple Pay or crypto and your key shows up instantly.",
    alphaTitle: "Already used VRes?",
    alpha: "If you used it before licenses, you're an alpha tester: it's free for you for life. Update from the app and it activates by itself.",
  },
  pt: {
    eyebrow: "Preço",
    title: "2 USD. Uma vez. Para sempre.",
    subtitle: "Sem assinaturas nem anúncios. Pague uma vez e fique com todas as atualizações.",
    plan: "Licença vitalícia",
    once: "pagamento único",
    items: ["Todas as funções do VRes", "Todas as atualizações futuras", "1 PC (pode trocar a cada 30 dias)", "Cargo Customer no Discord"],
    buy: "Comprar agora",
    note: "Pague com cartão, Apple Pay ou cripto e a key aparece na hora.",
    alphaTitle: "Já usava o VRes?",
    alpha: "Se usava antes das licenças, você é alpha tester: é grátis para você para sempre. Atualize pelo app e ele se ativa sozinho.",
  },
} as const;

/** Sección de precio de la portada. */
export function Pricing() {
  const { lang } = useLang();
  const t = TEXT[lang];
  return (
    <section id="precio" className="relative scroll-mt-20 px-5 py-24 sm:px-8">
      <SectionHeader eyebrow={t.eyebrow} title={t.title} subtitle={t.subtitle} />
      <div className="mx-auto grid max-w-4xl gap-5 md:grid-cols-[1.2fr_1fr]">
        <Reveal className="relative overflow-hidden border border-lime/50 bg-lime/[0.06] p-7 shadow-[0_0_60px_rgb(158_250_18/0.12)]">
          <p className="font-mono text-xs font-semibold tracking-[0.3em] text-lime uppercase">{t.plan}</p>
          <p className="mt-3 flex items-baseline gap-3">
            <span className="font-display text-6xl font-black text-white">2 USD</span>
            <span className="font-mono text-xs tracking-widest text-white/60 uppercase">{t.once}</span>
          </p>
          <ul className="mt-6 flex flex-col gap-2.5">
            {t.items.map((item) => (
              <li key={item} className="flex items-center gap-3 text-white/85">
                <Check className="size-5 shrink-0 text-lime" aria-hidden /> {item}
              </li>
            ))}
          </ul>
          <a
            href={BUY_URL}
            className="cut mt-7 flex items-center justify-center gap-3 bg-lime px-7 py-4 font-display text-sm font-black tracking-wider text-ink uppercase shadow-[0_0_40px_rgb(158_250_18/0.3)] transition-[filter] hover:brightness-110"
          >
            <ShoppingCart className="size-5" aria-hidden /> {t.buy}
          </a>
          <p className="mt-3 text-center text-xs text-white/55">{t.note}</p>
        </Reveal>
        <Reveal className="flex flex-col justify-center gap-3 border border-line-strong bg-panel/70 p-7">
          <Sparkles className="size-7 text-lime" aria-hidden />
          <h3 className="font-display text-2xl font-black uppercase">{t.alphaTitle}</h3>
          <p className="text-white/75">{t.alpha}</p>
        </Reveal>
      </div>
    </section>
  );
}
