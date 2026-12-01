import { Check, RotateCcw, ShieldCheck, Wifi, Zap } from "lucide-react";

import { useLang } from "../lang";
import { BUY_URL } from "../release";
import { Reveal } from "./ui";

const TEXT = {
  es: {
    eyebrow: "Nuevo en la 0.14",
    title: ["Tu PC,", "a otro nivel."],
    subtitle:
      "La pestaña Tweaks ajusta Windows para jugar con un clic: FPS más estables y menos input lag, sin overclock. Solo ajustes con evidencia real: los trucos placebo quedan afuera.",
    items: [
      "Grabación en segundo plano de la Game Bar apagada",
      "Modo de juego y modo de energía de máximo rendimiento",
      "Optimizaciones para juegos en ventana (menos input lag)",
      "Sin aceleración del mouse: puntería constante",
      "Windows Update deja de usar tu conexión mientras juegas",
    ],
    safe: "Punto de restauración y «Revertir todo»: tu PC vuelve exactamente a como estaba.",
    ping: "Sin promesas falsas: ningún programa acorta la distancia al servidor, pero sí sacamos los picos de ping que causa Windows.",
    cta: "Conseguir VRes",
    mock: { score: "optimizado", optimize: "Optimizar", done: "Optimizado", restore: "Punto de restauración creado", bars: ["FPS", "Input lag", "Red", "Segundo plano"] },
  },
  en: {
    eyebrow: "New in 0.14",
    title: ["Your PC,", "next level."],
    subtitle:
      "The Tweaks tab tunes Windows for gaming in one click: steadier FPS and less input lag, no overclocking. Only evidence-backed settings: placebo tricks stay out.",
    items: [
      "Game Bar background recording off",
      "Game Mode and best-performance power mode",
      "Optimizations for windowed games (less input lag)",
      "No mouse acceleration: consistent aim",
      "Windows Update stops using your connection while you play",
    ],
    safe: "Restore point and «Revert all»: your PC goes back exactly as it was.",
    ping: "No false promises: no program shortens the distance to the server, but we do remove the ping spikes Windows causes.",
    cta: "Get VRes",
    mock: { score: "optimized", optimize: "Optimize", done: "Optimized", restore: "Restore point created", bars: ["FPS", "Input lag", "Network", "Background"] },
  },
  pt: {
    eyebrow: "Novo na 0.14",
    title: ["Seu PC,", "em outro nível."],
    subtitle:
      "A aba Tweaks ajusta o Windows para jogar com um clique: FPS mais estável e menos input lag, sem overclock. Só ajustes com evidência real: os truques placebo ficam de fora.",
    items: [
      "Gravação em segundo plano da Game Bar desligada",
      "Modo de jogo e modo de energia de melhor desempenho",
      "Otimizações para jogos em janela (menos input lag)",
      "Sem aceleração do mouse: mira constante",
      "O Windows Update para de usar sua conexão enquanto você joga",
    ],
    safe: "Ponto de restauração e «Reverter tudo»: seu PC volta exatamente ao que era.",
    ping: "Sem promessas falsas: nenhum programa encurta a distância até o servidor, mas tiramos os picos de ping que o Windows causa.",
    cta: "Obter o VRes",
    mock: { score: "otimizado", optimize: "Otimizar", done: "Otimizado", restore: "Ponto de restauração criado", bars: ["FPS", "Input lag", "Rede", "Segundo plano"] },
  },
} as const;

const BARS = [100, 100, 100, 50];

/** Tarjeta que reproduce la pestaña Tweaks de la app (HTML liviano, sin capturas). */
function TweaksMock({ m }: { m: (typeof TEXT)[keyof typeof TEXT]["mock"] }) {
  const radius = 52;
  const length = 2 * Math.PI * radius;
  const score = 100;
  return (
    <div className="cut relative border border-lime/40 bg-panel/90 p-6 shadow-[0_0_80px_rgb(158_250_18/0.12)] sm:p-8">
      <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-center">
        <div className="relative grid size-36 shrink-0 place-items-center">
          <svg viewBox="0 0 120 120" className="absolute inset-0 -rotate-90" aria-hidden>
            <circle cx="60" cy="60" r={radius} fill="none" strokeWidth="10" className="stroke-white/10" />
            <circle
              cx="60"
              cy="60"
              r={radius}
              fill="none"
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={length}
              strokeDashoffset={length * (1 - score / 100)}
              className="stroke-lime"
            />
          </svg>
          <div className="flex flex-col items-center">
            <span className="font-display text-3xl font-black text-white">{score}%</span>
            <span className="text-[10px] font-semibold tracking-widest text-white/55 uppercase">{m.score}</span>
          </div>
        </div>
        <div className="flex w-full flex-col gap-4">
          <span className="cut-sm inline-flex items-center justify-center gap-2 self-start bg-lime px-6 py-3 font-display text-sm font-black tracking-wider text-ink uppercase">
            <Zap className="size-5" aria-hidden /> {m.optimize}
          </span>
          <span className="flex items-center gap-2 text-xs text-white/70">
            <ShieldCheck className="size-4 text-lime" aria-hidden /> {m.restore}
          </span>
          <div className="grid grid-cols-2 gap-3">
            {m.bars.map((label, i) => (
              <div key={label} className="flex flex-col gap-1">
                <span className="text-xs font-semibold text-white/85">{label}</span>
                <span className="h-1.5 overflow-hidden rounded-full bg-white/10">
                  <span className="block h-full rounded-full bg-lime" style={{ width: `${BARS[i]}%` }} />
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/** Sección de la pestaña Tweaks (v0.14). */
export function Tweaks() {
  const { lang } = useLang();
  const t = TEXT[lang];
  return (
    <section id="tweaks" className="relative scroll-mt-16 overflow-clip px-5 py-20 sm:px-8 sm:py-28">
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_70%_40%,#000,transparent_70%)]" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <Reveal>
          <p className="font-mono text-xs font-semibold tracking-[0.35em] text-lime uppercase">
            <span className="text-lime/50">// </span>
            {t.eyebrow}
          </p>
          <h2 className="mt-4 font-display text-4xl leading-[0.95] font-black tracking-tight uppercase sm:text-6xl">
            <span className="block">{t.title[0]}</span>
            <span className="block text-lime [text-shadow:0_0_40px_rgb(158_250_18/0.35)]">{t.title[1]}</span>
          </h2>
          <p className="mt-5 max-w-lg text-base text-pretty text-white/75 sm:text-lg">{t.subtitle}</p>
          <ul className="mt-6 flex flex-col gap-2.5">
            {t.items.map((item) => (
              <li key={item} className="flex items-start gap-3 text-white/85">
                <Check className="mt-0.5 size-5 shrink-0 text-lime" aria-hidden /> {item}
              </li>
            ))}
          </ul>
          <p className="mt-6 flex items-start gap-3 text-sm text-white/70">
            <RotateCcw className="mt-0.5 size-4 shrink-0 text-lime" aria-hidden /> {t.safe}
          </p>
          <p className="mt-3 flex items-start gap-3 text-sm text-white/70">
            <Wifi className="mt-0.5 size-4 shrink-0 text-lime" aria-hidden /> {t.ping}
          </p>
          <a
            href={BUY_URL}
            className="cut mt-8 inline-flex items-center gap-3 bg-lime px-7 py-4 font-display text-sm font-black tracking-wider text-ink uppercase shadow-[0_0_40px_rgb(158_250_18/0.3)] transition-[filter] hover:brightness-110"
          >
            <Zap className="size-5" aria-hidden /> {t.cta}
          </a>
        </Reveal>
        <Reveal>
          <TweaksMock m={t.mock} />
        </Reveal>
      </div>
    </section>
  );
}
