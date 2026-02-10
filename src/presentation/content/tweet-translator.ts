import { DOM_SELECTORS, CLASS_NAMES, LABELS } from "../../types/constants.ts";
import { ChromeStorageRepository } from "../../infrastructure/repositories/chrome-storage.repository.ts";
import { TranslationServiceFactory } from "../../infrastructure/services/translation-service.factory.ts";

export class TweetTranslator {
  private repository: ChromeStorageRepository;

  constructor() {
    this.repository = new ChromeStorageRepository();
  }

  public injectButton(tweet: HTMLElement): void {
    if (tweet.querySelector(`.${CLASS_NAMES.TRANSLATE_BTN}`)) return;

    const actionBar = tweet.querySelector(DOM_SELECTORS.ACTION_BAR);
    if (actionBar) {
      const btn = document.createElement("button");
      btn.className = CLASS_NAMES.TRANSLATE_BTN;
      btn.innerText = LABELS.BTN_TRANSLATE;

      btn.onclick = (e) => {
        e.stopPropagation();
        e.preventDefault();
        this.handleTranslateClick(tweet, btn);
      };

      actionBar.appendChild(btn);
    }
  }

  private async handleTranslateClick(
    tweet: HTMLElement,
    btn: HTMLButtonElement,
  ): Promise<void> {
    const textElement = tweet.querySelector(
      DOM_SELECTORS.TWEET_TEXT,
    ) as HTMLElement;
    if (!textElement) {
      alert("No text found");
      return;
    }

    const existingTranslation = tweet.querySelector(
      `.${CLASS_NAMES.TRANSLATED_TEXT}`,
    ) as HTMLElement;

    // State: Showing Translation -> Switch to Original
    if (existingTranslation && existingTranslation.style.display !== "none") {
      existingTranslation.style.display = "none";
      textElement.style.display = "block"; // Show original
      btn.innerText = LABELS.BTN_TRANSLATE;
      return;
    }

    // State: Showing Original -> Switch to Translation (Already fetched)
    if (existingTranslation && existingTranslation.style.display === "none") {
      existingTranslation.style.display = "block";
      textElement.style.display = "none"; // Hide original
      btn.innerText = LABELS.BTN_ORIGINAL;
      return;
    }

    // State: First time translating
    const originalText = textElement.innerText;
    btn.innerText = LABELS.LOADING;
    btn.disabled = true;

    try {
      const settings = await this.repository.getSettings();
      const service = TranslationServiceFactory.getService(
        settings.translationSource,
      );
      const apiKey = settings.apiKeys[settings.translationSource];

      const translatedText = await service.translate(
        originalText,
        settings.targetLanguage,
        apiKey,
      );

      // Create translation element
      const translationElement = document.createElement("div");
      translationElement.className = CLASS_NAMES.TRANSLATED_TEXT;
      translationElement.innerText = translatedText;
      translationElement.style.color = "var(--text-primary)"; // Inherit or set specifically
      translationElement.style.fontFamily = "inherit";
      translationElement.style.fontSize = "inherit";
      translationElement.style.lineHeight = "inherit";
      translationElement.style.whiteSpace = "pre-wrap"; // Preserve line breaks
      translationElement.dir = "auto"; // Handle RTL/LTR

      // Insert after original text
      textElement.parentNode?.insertBefore(
        translationElement,
        textElement.nextSibling,
      );

      // Hide original
      textElement.style.display = "none";

      // Update button
      btn.innerText = LABELS.BTN_ORIGINAL;
    } catch (error) {
      console.error("Translation failed", error);
      alert(LABELS.ERROR);
      btn.innerText = LABELS.BTN_TRANSLATE;
    } finally {
      btn.disabled = false;
    }
  }
}
