import type { TranslationSource } from "../../types/enums/translation-source.enum";

export interface UserSettings {
  targetLanguage: string;
  translationSource: TranslationSource;
  apiKeys: Record<string, string | undefined>;
}
