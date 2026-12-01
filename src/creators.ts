// Creadores partner de VRes: cada uno tiene su página (/<slug>), su código de descuento en Whop
// y sus ventas se atribuyen por `metadata.creator` del pago (lo lee el Studio).

export interface Creator {
  /** Ruta de su página y valor de `metadata.creator`. */
  slug: string;
  /** Nombre como se muestra. */
  name: string;
  /** Código de Whop (se aplica solo en el checkout). */
  code: string;
  /** Precio con el código. */
  price: string;
  /**
   * `false` mientras no haya acuerdo firmado: la página solo existe en las vistas previas
   * (pago.vresolution.pages.dev) y nunca en el sitio público.
   */
  live: boolean;
  /** Foto en /public/creators (opcional). */
  photo?: string;
  /** Redes (opcional). */
  links?: { label: string; url: string }[];
  /** Su configuración real, tal cual la pasa el creador. `null` hasta tenerla. */
  setup: { label: string; value: string }[] | null;
}

export const CREATORS: Creator[] = [
  {
    slug: "fazer",
    name: "Fazer",
    code: "FAZER",
    price: "1,50 USD",
    live: false,
    setup: null,
  },
];

const REF_KEY = "vres.creator";
const REF_DAYS = 30;

/** El sitio público solo muestra creadores con acuerdo; las vistas previas muestran todos. */
const isPreview = () => window.location.hostname !== "vresolution.pages.dev";

export function creatorBySlug(slug: string | null | undefined): Creator | null {
  if (!slug) return null;
  const found = CREATORS.find((c) => c.slug === slug.toLowerCase());
  return found && (found.live || isPreview()) ? found : null;
}

/** Creador cuya página es la ruta actual (/fazer). */
export function creatorFromPath(): Creator | null {
  return creatorBySlug(window.location.pathname.replace(/^\/+|\/+$/g, ""));
}

/** Guarda el creador que trajo al visitante (por su página o por ?ref=) durante 30 días. */
export function rememberReferral(): void {
  const params = new URLSearchParams(window.location.search);
  const creator = creatorBySlug(params.get("ref") ?? params.get("code")) ?? creatorFromPath();
  if (!creator) return;
  try {
    window.localStorage.setItem(REF_KEY, JSON.stringify({ slug: creator.slug, at: Date.now() }));
  } catch {
    // Sin almacenamiento: la atribución vale solo en esta visita.
  }
}

/** Creador que refirió a este visitante, si sigue vigente. */
export function referral(): Creator | null {
  const direct = creatorFromPath();
  if (direct) return direct;
  try {
    const saved = JSON.parse(window.localStorage.getItem(REF_KEY) ?? "null") as { slug: string; at: number } | null;
    if (!saved || Date.now() - saved.at > REF_DAYS * 86_400_000) return null;
    return creatorBySlug(saved.slug);
  } catch {
    return null;
  }
}
