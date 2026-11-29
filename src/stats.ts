import { useEffect, useState } from "react";

/** Descargas del instalador y miembros del Discord, en vivo (se renuevan cada minuto). */
export interface LiveStats {
  downloads: number | null;
  members: number | null;
  online: number | null;
}

const REFRESH_MS = 60_000;

async function fetchStats(): Promise<LiveStats | null> {
  try {
    // /api/stats es un rewrite al panel de VRes (mismo origen: no hace falta abrir la CSP).
    const response = await fetch("/api/stats", { cache: "no-store" });
    if (!response.ok) return null;
    const data = (await response.json()) as Partial<LiveStats>;
    return {
      downloads: typeof data.downloads === "number" ? data.downloads : null,
      members: typeof data.members === "number" ? data.members : null,
      online: typeof data.online === "number" ? data.online : null,
    };
  } catch {
    return null;
  }
}

export function useLiveStats(): LiveStats | null {
  const [stats, setStats] = useState<LiveStats | null>(null);
  useEffect(() => {
    let active = true;
    const load = () =>
      void fetchStats().then((value) => {
        if (active && value) setStats(value);
      });
    load();
    const id = window.setInterval(() => {
      if (document.visibilityState === "visible") load();
    }, REFRESH_MS);
    return () => {
      active = false;
      window.clearInterval(id);
    };
  }, []);
  return stats;
}

/** Número que sube animado hasta el valor nuevo (respeta «reducir movimiento»). */
export function useCountUp(target: number | null, durationMs = 900): number | null {
  const [value, setValue] = useState<number | null>(target);
  useEffect(() => {
    if (target === null) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const from = value ?? Math.max(0, target - Math.min(target, 60));
    if (reduce || from === target) {
      setValue(target);
      return;
    }
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs);
      const eased = 1 - (1 - t) ** 3;
      setValue(Math.round(from + (target - from) * eased));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target]);
  return value;
}
