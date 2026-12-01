// Creadores partner de VRes. Cada uno tiene una sección en la portada (su foto, sus redes y su
// código para copiar). El comprador escribe el código en /comprar; si es válido, baja el precio
// y el pago lleva `metadata.creator` (el Studio cuenta sus ventas con eso).

export type Social = "x" | "twitch" | "youtube" | "instagram";

export interface Creator {
  /** Identificador y valor de `metadata.creator`. */
  slug: string;
  /** Nombre como se muestra. */
  name: string;
  /** Nombre real y rol, en una línea. */
  tagline: { es: string; en: string; pt: string };
  /** Código de Whop (mismo texto que el creado en Whop). */
  code: string;
  /** Precio con el código. */
  price: string;
  /**
   * `false` mientras no haya acuerdo firmado: solo aparece en las vistas previas
   * (pago.vresolution.pages.dev), nunca en vresolution.pages.dev.
   */
  live: boolean;
  /** Foto en /public/creators. */
  photo: string;
  links: { kind: Social; label: string; url: string }[];
}

export const CREATORS: Creator[] = [
  {
    slug: "fazer",
    name: "Fazer",
    tagline: {
      es: "Tomás “Fazer” Petunchi · Pro de Fortnite en ShindeN · Argentina",
      en: "Tomás “Fazer” Petunchi · Fortnite pro for ShindeN · Argentina",
      pt: "Tomás “Fazer” Petunchi · Pro de Fortnite na ShindeN · Argentina",
    },
    code: "FAZER",
    price: "1,50 USD",
    live: false,
    photo: "/creators/fazer.jpg",
    links: [
      { kind: "twitch", label: "faazer", url: "https://www.twitch.tv/faazer" },
      { kind: "x", label: "@fazerfn", url: "https://x.com/fazerfn" },
      { kind: "youtube", label: "fazerfn", url: "https://www.youtube.com/c/fazerfn" },
      { kind: "instagram", label: "toto_fazer", url: "https://www.instagram.com/toto_fazer" },
    ],
  },
];

/** El sitio público solo muestra creadores con acuerdo; las vistas previas muestran todos. */
const isPreview = () => window.location.hostname !== "vresolution.pages.dev";

/** Creadores visibles en este sitio. */
export function visibleCreators(): Creator[] {
  return CREATORS.filter((c) => c.live || isPreview());
}

/** Creador dueño de un código escrito por el comprador (sin distinguir mayúsculas ni espacios). */
export function creatorByCode(code: string): Creator | null {
  const clean = code.trim().toUpperCase();
  return visibleCreators().find((c) => c.code === clean) ?? null;
}
