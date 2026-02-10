import type { TranslationServiceInterface } from "../../types/interfaces/translation-service.interface";

export class OpenAIService implements TranslationServiceInterface {
  async translate(
    text: string,
    targetLang: string,
    apiKey?: string,
  ): Promise<string> {
    if (!apiKey) {
      throw new Error("API Key is required for OpenAI");
    }

    const url = "https://api.openai.com/v1/chat/completions";

    const body = {
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content: `You are a translator. Translate the following text to ${targetLang}. Return only the translated text.`,
        },
        {
          role: "user",
          content: text,
        },
      ],
    };

    try {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify(body),
      });

      const data = await response.json();

      if (data.choices && data.choices[0] && data.choices[0].message) {
        return data.choices[0].message.content.trim();
      }

      if (data.error) {
        throw new Error(data.error.message);
      }

      throw new Error("Invalid response from OpenAI");
    } catch (error) {
      console.error("OpenAI Translation Error:", error);
      throw error;
    }
  }
}
