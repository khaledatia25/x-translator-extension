import { TranslationSource } from "../../types/enums/translation-source.enum";
import type { TranslationServiceInterface } from "../../types/interfaces/translation-service.interface";
import { GoogleTranslateService } from "./google-translate.service";
import { GeminiService } from "./gemini.service";
import { OpenAIService } from "./openai.service";

export class TranslationServiceFactory {
  private static services: Map<TranslationSource, TranslationServiceInterface> =
    new Map();

  static getService(source: TranslationSource): TranslationServiceInterface {
    if (!this.services.has(source)) {
      switch (source) {
        case TranslationSource.GOOGLE_FREE:
          this.services.set(source, new GoogleTranslateService());
          break;
        case TranslationSource.GEMINI:
          this.services.set(source, new GeminiService());
          break;
        case TranslationSource.OPENAI:
          this.services.set(source, new OpenAIService());
          break;
        default:
          throw new Error(`Unsupported translation source: ${source}`);
      }
    }
    return this.services.get(source)!;
  }
}
