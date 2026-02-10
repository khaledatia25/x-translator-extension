import type { TranslationSource } from "../../types/enums/translation-source.enum";

export interface TranslationResult {
  originalText: string;
  translatedText: string;
  sourceLanguage: string; // Detected or provided
  targetLanguage: string;
  provider: TranslationSource;
}
