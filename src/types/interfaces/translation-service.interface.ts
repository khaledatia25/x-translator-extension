export interface TranslationServiceInterface {
  translate(text: string, targetLang: string, apiKey?: string): Promise<string>;
}
