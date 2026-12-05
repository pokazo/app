import audienceJson from "./audience.json";
import type { ExampleThumbId } from "./components/ExampleThumb";

/** SEO landings for B2B Wordstat clusters — paths are slashless canonicals. */
export type AudienceSlug = "business" | "pitch" | "sales" | "report";

export type AudienceFaq = { q: string; a: string };

export type AudiencePage = {
  slug: AudienceSlug;
  chip: string;
  /** Unique H1 — must not equal main «Нейросеть для презентаций». */
  h1: string;
  lead: string;
  placeholder: string;
  title: string;
  description: string;
  stepsNote: string;
  examples: { id: ExampleThumbId; title: string }[];
  faq: AudienceFaq[];
};

export const AUDIENCE_PAGES = audienceJson as AudiencePage[];

export function audienceBySlug(slug: string | undefined): AudiencePage | undefined {
  return AUDIENCE_PAGES.find((p) => p.slug === slug);
}

export const AUDIENCE_PATHS = AUDIENCE_PAGES.map((p) => p.slug);

const SCHOOL_LEGACY = new Set(["urok", "doklad", "shkola", "studenty", "school"]);

/**
 * Create-flow audience: landing slug, or general.
 * School/student legacy ids map to general (no school tone).
 */
export function sanitizeAudience(raw: string | null | undefined): AudienceSlug | "general" {
  const id = (raw ?? "").trim().toLowerCase();
  if (id === "biznes") return "business";
  if (id === "investors") return "pitch";
  if (SCHOOL_LEGACY.has(id)) return "general";
  return AUDIENCE_PATHS.includes(id as AudienceSlug) ? (id as AudienceSlug) : "general";
}
