export const TranslationSource = {
  GOOGLE_FREE: "google_free",
  GEMINI: "gemini",
  OPENAI: "openai",
} as const;

export type TranslationSource =
  (typeof TranslationSource)[keyof typeof TranslationSource];
