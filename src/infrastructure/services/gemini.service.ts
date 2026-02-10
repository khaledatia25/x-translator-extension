import type { TranslationServiceInterface } from "../../types/interfaces/translation-service.interface";

export class GeminiService implements TranslationServiceInterface {
  async translate(
    text: string,
    targetLang: string,
    apiKey?: string,
  ): Promise<string> {
    if (!apiKey) {
      throw new Error("API Key is required for Gemini");
    }

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

    const prompt = `Translate the following text to ${targetLang}. Only return the translated text, no explanations or other text. Text: "${text}"`;

    const body = {
      contents: [
        {
          parts: [
            {
              text: prompt,
            },
          ],
        },
      ],
    };

    try {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });

      const data = await response.json();

      if (
        data.candidates &&
        data.candidates[0] &&
        data.candidates[0].content &&
        data.candidates[0].content.parts
      ) {
        return data.candidates[0].content.parts[0].text.trim();
      }

      if (data.error) {
        throw new Error(data.error.message);
      }

      throw new Error("Invalid response from Gemini");
    } catch (error) {
      console.error("Gemini Translation Error:", error);
      throw error;
    }
  }
}
