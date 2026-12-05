/** Landing path slugs and legacy audience codes stored on deck.audience. */
export const AUDIENCE_IDS = [
  "general",
  "business",
  "pitch",
  "sales",
  "report",
  // legacy (normalized away in sanitizeAudience)
  "urok",
  "doklad",
  "shkola",
  "studenty",
  "biznes",
  "school",
  "investors",
] as const;

export type AudienceId = (typeof AUDIENCE_IDS)[number];

const ACTIVE_SLUGS = new Set(["general", "business", "pitch", "sales", "report"]);
const SCHOOL_LEGACY = new Set(["urok", "doklad", "shkola", "studenty", "school"]);

/**
 * Normalize create/API audience.
 * Unknown/empty/school legacy → general (no school tone).
 */
export function sanitizeAudience(raw: string | null | undefined): AudienceId {
  const id = (raw ?? "").trim().toLowerCase();
  if (id === "biznes") return "business";
  if (id === "investors") return "pitch";
  if (SCHOOL_LEGACY.has(id)) return "general";
  if (ACTIVE_SLUGS.has(id)) return id as AudienceId;
  return "general";
}

/**
 * Expand landing path / legacy code into prompt guidance.
 * Stored value stays short; model sees where the person came from.
 */
export function audienceForPrompt(raw: string): string {
  const id = sanitizeAudience(raw);
  const labels: Record<"general" | "business" | "pitch" | "sales" | "report", string> = {
    general:
      "общая аудитория (главная /app): тон и контекст выводи из темы и research — рабочий/бизнес по умолчанию, не предполагай школу или студентов",
    business:
      "бизнес (/business): презентация компании или продукта; одна идея на слайд, следующий шаг для клиента или партнёра",
    pitch:
      "питч (/pitch): стартап и инвесторы; проблема → решение → метрики → следующий шаг",
    sales:
      "продажи (/sales): коммерческое предложение или слайды для клиента; оффер, выгоды, call to action",
    report:
      "отчёт (/report): отчёт о работе или итоги периода; цифры, выводы, next step для команды или руководителя",
  };
  return labels[id as keyof typeof labels] ?? labels.general;
}
