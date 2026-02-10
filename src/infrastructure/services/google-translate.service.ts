import type { TranslationServiceInterface } from "../../types/interfaces/translation-service.interface";

export class GoogleTranslateService implements TranslationServiceInterface {
  async translate(
    text: string,
    targetLang: string,
    _apiKey?: string,
  ): Promise<string> {
    try {
      const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${targetLang}&dt=t&q=${encodeURIComponent(text)}`;
      const response = await fetch(url);
      const data = await response.json();
      // Google Translate free API returns an array of arrays. The first element contains the translated text segments.
      // e.g. [[["Hola world","Hello world",null,null,1]],...]
      if (data && data[0]) {
        return data[0].map((segment: any) => segment[0]).join("");
      }
      throw new Error("Invalid response from Google Translate");
    } catch (error) {
      console.error("Google Translate Error:", error);
      throw new Error("Failed to translate with Google Translate");
    }
  }
}
