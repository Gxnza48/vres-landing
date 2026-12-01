import { loadWhop } from "@whop/elements";
import { Checkout, CheckoutElement, WhopElements } from "@whop/elements-react";
import { BadgeCheck, Check, Copy, Download, KeyRound, Loader2, ShieldCheck, Sparkles, Ticket, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import { type Creator, creatorByCode } from "../creators";
import { useLang } from "../lang";
import { BUY_URL, RELEASE_PC_URL, useRelease } from "../release";
import { DiscordIcon } from "./ui";

/** Plan de 2 USD de por vida (Whop). */
const PLAN_ID = "plan_ReSrIUq7SaJUj";
const LICENSE_API = "https://vres-license.vres-license.workers.dev";

const TEXT = {
  es: {
    eyebrow: "Licencia de por vida",
    title: "Un pago. Para siempre.",
    price: "2 USD",
    once: "pago único",
    includes: [
      "Saturación hasta 300 % y vibrance NVIDIA · AMD",
      "Resolución estirada que no corta el juego",
      "Crosshair propio y códigos de VALORANT y CS2",
      "Potato para ROB RUN, Fortnite y FiveM (NVIDIA)",
      "Todas las actualizaciones futuras incluidas",
      "Rol Customer en el Discord",
    ],
    alpha: "¿Ya usabas VRes antes de las licencias? No compres: tu licencia de alpha tester es gratis y se activa sola al actualizar.",
    steps: ["Paga aquí abajo (tarjeta, Apple Pay o cripto)", "Copia tu key en esta misma página", "Pégala en VRes y listo"],
    secure: "Pago procesado por Whop. VRes nunca ve los datos de tu tarjeta.",
    loading: "Cargando el pago seguro…",
    doneTitle: "¡Listo! Esta es tu key",
    waiting: "Confirmando tu pago… (unos segundos)",
    slow: "Tu pago está confirmado pero la key tarda en aparecer. Recarga en un minuto o búscala en tu cuenta de Whop (Membresías → Vres Lifetime).",
    copy: "Copiar",
    copied: "¡Copiada!",
    next: ["Descarga e instala VRes", "Ábrelo y pega la key en «Tu key»", "Conecta tu Discord para recibir el rol Customer"],
    download: "Descargar VRes",
    discord: "Conectar Discord",
    keep: "Guarda esta página o tu key: también está en tu cuenta de Whop. Si cambias de PC,",
    release: "libérala aquí",
    saved: "Esta key quedó guardada en este navegador: si vuelves a esta página la vas a ver acá.",
    another: "Comprar otra licencia",
    already: "¿Ya compraste? Tu key también está en tu cuenta de Whop, en «Vres Lifetime».",
    alreadyLink: "Ver mi compra en Whop",
    codeApplied: "Código {code} aplicado: pagas {price} en vez de 2 USD.",
    codeLabel: "¿Tienes un código de creador?",
    codePlaceholder: "Ej.: FAZER",
    codeApply: "Aplicar",
    codeInvalid: "Ese código no existe. Revisa que esté bien escrito.",
    codeRemove: "Quitar código",
    supporting: "Estás apoyando a {name}, partner oficial de VRes.",
  },
  en: {
    eyebrow: "Lifetime license",
    title: "Pay once. Keep it forever.",
    price: "2 USD",
    once: "one-time",
    includes: [
      "Up to 300% saturation and NVIDIA · AMD vibrance",
      "Stretched resolution that doesn't cut your game",
      "Custom crosshair plus VALORANT and CS2 codes",
      "Potato for ROB RUN, Fortnite and FiveM (NVIDIA)",
      "Every future update included",
      "Customer role on Discord",
    ],
    alpha: "Already used VRes before licenses? Don't buy: your alpha tester license is free and activates by itself when you update.",
    steps: ["Pay below (card, Apple Pay or crypto)", "Copy your key right on this page", "Paste it in VRes and you're done"],
    secure: "Payment processed by Whop. VRes never sees your card details.",
    loading: "Loading secure checkout…",
    doneTitle: "Done! Here's your key",
    waiting: "Confirming your payment… (a few seconds)",
    slow: "Your payment is confirmed but the key is taking a while. Reload in a minute or find it in your Whop account (Memberships → Vres Lifetime).",
    copy: "Copy",
    copied: "Copied!",
    next: ["Download and install VRes", "Open it and paste the key in «Your key»", "Connect your Discord to get the Customer role"],
    download: "Download VRes",
    discord: "Connect Discord",
    keep: "Save this page or your key: it's also in your Whop account. If you change PCs,",
    release: "release it here",
    saved: "This key is saved in this browser: come back to this page and you'll see it here.",
    another: "Buy another license",
    already: "Already bought it? Your key is also in your Whop account, under «Vres Lifetime».",
    alreadyLink: "See my purchase on Whop",
    codeApplied: "Code {code} applied: you pay {price} instead of 2 USD.",
    codeLabel: "Got a creator code?",
    codePlaceholder: "E.g. FAZER",
    codeApply: "Apply",
    codeInvalid: "That code doesn't exist. Check the spelling.",
    codeRemove: "Remove code",
    supporting: "You're supporting {name}, official VRes partner.",
  },
  pt: {
    eyebrow: "Licença vitalícia",
    title: "Pague uma vez. Para sempre.",
    price: "2 USD",
    once: "pagamento único",
    includes: [
      "Saturação até 300% e vibrance NVIDIA · AMD",
      "Resolução esticada que não corta o jogo",
      "Crosshair próprio e códigos de VALORANT e CS2",
      "Potato para ROB RUN, Fortnite e FiveM (NVIDIA)",
      "Todas as atualizações futuras incluídas",
      "Cargo Customer no Discord",
    ],
    alpha: "Já usava o VRes antes das licenças? Não compre: sua licença de alpha tester é grátis e se ativa sozinha ao atualizar.",
    steps: ["Pague aqui embaixo (cartão, Apple Pay ou cripto)", "Copie sua key nesta mesma página", "Cole no VRes e pronto"],
    secure: "Pagamento processado pelo Whop. O VRes nunca vê os dados do seu cartão.",
    loading: "Carregando o pagamento seguro…",
    doneTitle: "Pronto! Esta é sua key",
    waiting: "Confirmando seu pagamento… (alguns segundos)",
    slow: "Seu pagamento está confirmado, mas a key está demorando. Recarregue em um minuto ou encontre-a na sua conta Whop (Assinaturas → Vres Lifetime).",
    copy: "Copiar",
    copied: "Copiada!",
    next: ["Baixe e instale o VRes", "Abra e cole a key em «Sua key»", "Conecte seu Discord para receber o cargo Customer"],
    download: "Baixar VRes",
    discord: "Conectar Discord",
    keep: "Salve esta página ou sua key: ela também está na sua conta Whop. Se trocar de PC,",
    release: "libere aqui",
    saved: "Esta key ficou salva neste navegador: se voltar a esta página, vai vê-la aqui.",
    another: "Comprar outra licença",
    already: "Já comprou? Sua key também está na sua conta Whop, em «Vres Lifetime».",
    alreadyLink: "Ver minha compra no Whop",
    codeApplied: "Código {code} aplicado: você paga {price} em vez de 2 USD.",
    codeLabel: "Tem um código de criador?",
    codePlaceholder: "Ex.: FAZER",
    codeApply: "Aplicar",
    codeInvalid: "Esse código não existe. Confira se está escrito certo.",
    codeRemove: "Remover código",
    supporting: "Você está apoiando {name}, parceiro oficial do VRes.",
  },
} as const;

type Purchase = { state: "idle" } | { state: "waiting"; payment: string; slow: boolean } | { state: "ready"; key: string; manage: string | null };

const STORE_KEY = "vres.license";
const STORE_PENDING = "vres.pendingPayment";
const WHOP_PRODUCT_URL = "https://whop.com/vres-742c/vres-lifetime/";

type Saved = { key: string; manage: string | null };

function storeGet(name: string): string | null {
  try {
    return window.localStorage.getItem(name);
  } catch {
    return null;
  }
}
function storeSet(name: string, value: string | null) {
  try {
    if (value === null) window.localStorage.removeItem(name);
    else window.localStorage.setItem(name, value);
  } catch {
    // Sin almacenamiento (modo privado): la key igual se muestra en pantalla.
  }
}
function savedLicense(): Saved | null {
  try {
    const value = JSON.parse(storeGet(STORE_KEY) ?? "null") as Saved | null;
    return value && typeof value.key === "string" ? value : null;
  } catch {
    return null;
  }
}

/** El pago viene en la URL (vuelta de Whop) o quedó guardado si la página se cerró a mitad de camino. */
function paymentFromUrl(): string | null {
  const params = new URLSearchParams(window.location.search);
  const payment = params.get("payment");
  if (payment && params.get("status") !== "failed" && params.get("status") !== "canceled") return payment;
  return storeGet(STORE_PENDING);
}

/** Busca la key del pago (Whop puede tardar unos segundos en crearla). */
function usePurchase(payment: string | null): [Purchase, (value: Purchase) => void] {
  const [result, setResult] = useState<Purchase>(() => {
    const saved = savedLicense();
    if (saved && !payment) return { state: "ready", key: saved.key, manage: saved.manage };
    return payment ? { state: "waiting", payment, slow: false } : { state: "idle" };
  });
  useEffect(() => {
    if (!payment) return;
    setResult({ state: "waiting", payment, slow: false });
    let cancelled = false;
    let tries = 0;
    const poll = async () => {
      if (cancelled) return;
      tries++;
      try {
        const response = await fetch(`${LICENSE_API}/v1/purchase`, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ payment }),
        });
        const data = (await response.json()) as { ok: boolean; code?: string; ready?: boolean; key?: string; manage?: string | null };
        if (!data.ok && (data.code === "not_found" || data.code === "bad_request")) {
          // Pago que no es de VRes o no existe: se descarta y vuelve el checkout.
          storeSet(STORE_PENDING, null);
          if (!cancelled) setResult({ state: "idle" });
          return;
        }
        if (data.ok && data.ready && data.key) {
          storeSet(STORE_KEY, JSON.stringify({ key: data.key, manage: data.manage ?? null }));
          storeSet(STORE_PENDING, null);
          if (!cancelled) setResult({ state: "ready", key: data.key, manage: data.manage ?? null });
          return;
        }
      } catch {
        // Se reintenta.
      }
      if (!cancelled) {
        if (tries === 15) setResult({ state: "waiting", payment, slow: true });
        window.setTimeout(poll, tries < 15 ? 2000 : 10000);
      }
    };
    void poll();
    return () => {
      cancelled = true;
    };
  }, [payment]);
  return [result, setResult];
}

function KeyPanel({ purchase, t, onAnother }: { purchase: Purchase; t: (typeof TEXT)[keyof typeof TEXT]; onAnother: () => void }) {
  const release = useRelease();
  const [copied, setCopied] = useState(false);
  if (purchase.state === "waiting") {
    return (
      <div className="flex flex-col items-center gap-4 py-10 text-center">
        <Loader2 className="size-8 animate-spin text-lime" aria-hidden />
        <p className="text-white/80">{purchase.slow ? t.slow : t.waiting}</p>
      </div>
    );
  }
  if (purchase.state !== "ready") return null;
  return (
    <div className="flex flex-col gap-6">
      <h2 className="flex items-center gap-3 font-display text-2xl font-black uppercase sm:text-3xl">
        <KeyRound className="size-7 text-lime" aria-hidden /> {t.doneTitle}
      </h2>
      <div className="flex flex-col gap-3 border border-lime/50 bg-lime/[0.07] p-4 sm:flex-row sm:items-center">
        <code className="flex-1 font-mono text-lg font-bold tracking-wider break-all text-white sm:text-xl">{purchase.key}</code>
        <button
          type="button"
          onClick={() => {
            void navigator.clipboard.writeText(purchase.key).then(() => {
              setCopied(true);
              window.setTimeout(() => setCopied(false), 2000);
            });
          }}
          className="cut-sm inline-flex items-center justify-center gap-2 bg-lime px-5 py-3 font-display text-sm font-black tracking-wider text-ink uppercase"
        >
          {copied ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />}
          {copied ? t.copied : t.copy}
        </button>
      </div>
      <ol className="flex flex-col gap-3">
        {t.next.map((step, i) => (
          <li key={step} className="flex items-center gap-3 text-white/85">
            <span className="grid size-7 shrink-0 place-items-center border border-lime/50 font-mono text-xs font-bold text-lime">{i + 1}</span>
            {step}
          </li>
        ))}
      </ol>
      <div className="flex flex-col gap-3 sm:flex-row">
        <a
          href={release?.url ?? BUY_URL}
          className="cut inline-flex items-center justify-center gap-3 bg-lime px-6 py-3.5 font-display text-sm font-black tracking-wider text-ink uppercase"
        >
          <Download className="size-4" aria-hidden /> {t.download}
        </a>
        {purchase.manage && (
          <a
            href={purchase.manage}
            target="_blank"
            rel="noreferrer"
            className="cut inline-flex items-center justify-center gap-3 border border-white/20 bg-white/5 px-6 py-3.5 font-display text-sm font-black tracking-wider text-white uppercase hover:bg-discord/30"
          >
            <DiscordIcon className="size-4" /> {t.discord}
          </a>
        )}
      </div>
      <p className="text-xs text-white/55">
        {t.keep}{" "}
        <a className="underline hover:text-lime" href={RELEASE_PC_URL} target="_blank" rel="noreferrer">
          {t.release}
        </a>
        .
      </p>
      <p className="text-xs text-white/55">{t.saved}</p>
      <button type="button" onClick={onAnother} className="self-start text-xs text-white/55 underline hover:text-lime">
        {t.another}
      </button>
    </div>
  );
}

/** Campo para el código de creador: valida contra los creadores partner y lo aplica. */
function CreatorCode({ creator, onChange, t }: { creator: Creator | null; onChange: (c: Creator | null) => void; t: (typeof TEXT)[keyof typeof TEXT] }) {
  const [value, setValue] = useState("");
  const [invalid, setInvalid] = useState(false);
  if (creator) {
    return (
      <div className="mb-4 flex items-center gap-3 border border-lime/60 bg-lime/[0.08] p-3">
        <img src={creator.photo} alt="" className="size-11 shrink-0 border border-lime/60 object-cover" />
        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-1.5 font-display text-sm font-black tracking-wider text-lime uppercase">
            <BadgeCheck className="size-4" aria-hidden /> {creator.code}
          </p>
          <p className="text-xs text-white/75">{t.supporting.replace("{name}", creator.name)}</p>
        </div>
        <button type="button" onClick={() => onChange(null)} className="p-1 text-white/55 hover:text-white" aria-label={t.codeRemove} title={t.codeRemove}>
          <X className="size-4" aria-hidden />
        </button>
      </div>
    );
  }
  const apply = () => {
    const found = creatorByCode(value);
    setInvalid(!found);
    if (found) onChange(found);
  };
  return (
    <form
      className="mb-4"
      onSubmit={(event) => {
        event.preventDefault();
        apply();
      }}
    >
      <label htmlFor="creator-code" className="flex items-center gap-2 text-xs font-semibold text-white/70">
        <Ticket className="size-4 text-lime" aria-hidden /> {t.codeLabel}
      </label>
      <div className="mt-2 flex gap-2">
        <input
          id="creator-code"
          value={value}
          onChange={(event) => {
            setValue(event.target.value);
            setInvalid(false);
          }}
          placeholder={t.codePlaceholder}
          autoComplete="off"
          spellCheck={false}
          className="min-w-0 flex-1 border border-line-strong bg-ink/70 px-3 py-2.5 font-mono text-sm tracking-widest text-white uppercase outline-none placeholder:normal-case placeholder:tracking-normal placeholder:text-white/35 focus:border-lime/70"
        />
        <button
          type="submit"
          disabled={!value.trim()}
          className="cut-sm bg-lime px-4 font-display text-xs font-black tracking-wider text-ink uppercase disabled:opacity-40"
        >
          {t.codeApply}
        </button>
      </div>
      {invalid && <p className="mt-2 text-xs text-red-400">{t.codeInvalid}</p>}
    </form>
  );
}

/** /comprar: precio, código de creador opcional, checkout de Whop dentro de la página y la key apenas se paga. */
export function BuyPage() {
  const { lang } = useLang();
  const t = TEXT[lang];
  const [creator, setCreator] = useState<Creator | null>(null);
  const [payment, setPayment] = useState<string | null>(paymentFromUrl);
  const [purchase, setPurchase] = usePurchase(payment);
  const elements = useMemo(() => loadWhop(), []);
  const returnUrl = `${window.location.origin}/comprar`;

  return (
    <section className="relative px-5 pt-28 pb-20 sm:px-8 sm:pt-36">
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_50%_20%,#000,transparent_70%)]" />
      <div className="relative mx-auto grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,1fr)_460px] lg:gap-14">
        <div className="flex flex-col gap-6">
          <p className="font-mono text-xs font-semibold tracking-[0.35em] text-lime uppercase">
            <span className="text-lime/50">// </span>
            {t.eyebrow}
          </p>
          <h1 className="font-display text-4xl leading-[0.95] font-black tracking-tight uppercase sm:text-6xl">{t.title}</h1>
          <p className="flex items-baseline gap-3">
            <span className="font-display text-6xl font-black text-lime [text-shadow:0_0_40px_rgb(158_250_18/0.35)]">{creator ? creator.price : t.price}</span>
            {creator && <span className="font-display text-2xl font-black text-white/40 line-through">{t.price}</span>}
            <span className="font-mono text-sm tracking-widest text-white/60 uppercase">{t.once}</span>
          </p>
          {creator && (
            <p className="flex items-center gap-3 border border-lime/50 bg-lime/[0.08] px-4 py-3 text-sm font-semibold text-white">
              <Sparkles className="size-5 shrink-0 text-lime" aria-hidden />
              {t.codeApplied.replace("{code}", creator.code).replace("{price}", creator.price)}
            </p>
          )}
          <ul className="flex flex-col gap-2.5">
            {t.includes.map((item) => (
              <li key={item} className="flex items-start gap-3 text-white/85">
                <Check className="mt-0.5 size-5 shrink-0 text-lime" aria-hidden /> {item}
              </li>
            ))}
          </ul>
          <ol className="grid gap-2 border-t border-line pt-5 sm:grid-cols-3">
            {t.steps.map((step, i) => (
              <li key={step} className="text-sm text-white/70">
                <span className="mb-1 block font-mono text-xs font-bold text-lime">0{i + 1}</span>
                {step}
              </li>
            ))}
          </ol>
          <p className="flex items-start gap-3 border border-lime/30 bg-lime/[0.05] p-4 text-sm text-white/80">
            <Sparkles className="mt-0.5 size-5 shrink-0 text-lime" aria-hidden /> {t.alpha}
          </p>
        </div>

        <div className="w-full min-w-0 border border-line-strong bg-panel/80 p-3 backdrop-blur sm:p-5">
          {purchase.state === "idle" ? (
            <>
              <CreatorCode creator={creator} onChange={setCreator} t={t} />
              <WhopElements key={creator?.slug ?? "none"} elements={elements} locale={lang === "pt" ? "pt" : lang} appearance={{ theme: { appearance: "dark", accentColor: "lime" } }}>
                <Checkout
                  plan={PLAN_ID}
                  returnUrl={returnUrl}
                  promoCode={creator?.code}
                  metadata={creator ? { creator: creator.slug } : undefined}
                  onComplete={(completion) => {
                    if (completion.result === "payment") {
                      // Se guarda antes de que Whop navegue: si la página se cierra, al volver sigue esperando la key.
                      storeSet(STORE_PENDING, completion.paymentId);
                      setPayment(completion.paymentId);
                    }
                  }}
                  fallback={
                    <p className="flex items-center gap-3 py-16 text-white/70">
                      <Loader2 className="size-5 animate-spin text-lime" aria-hidden /> {t.loading}
                    </p>
                  }
                >
                  <CheckoutElement />
                </Checkout>
              </WhopElements>
              <p className="mt-4 flex items-center gap-2 text-xs text-white/55">
                <ShieldCheck className="size-4 text-lime" aria-hidden /> {t.secure}
              </p>
              <p className="mt-2 text-xs text-white/55">
                {t.already}{" "}
                <a className="underline hover:text-lime" href={WHOP_PRODUCT_URL} target="_blank" rel="noreferrer">
                  {t.alreadyLink}
                </a>
              </p>
            </>
          ) : (
            <KeyPanel
              purchase={purchase}
              t={t}
              onAnother={() => {
                setPayment(null);
                setPurchase({ state: "idle" });
              }}
            />
          )}
        </div>
      </div>
    </section>
  );
}
