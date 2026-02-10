import type { UserSettings } from "../../core/entities/user-settings.entity";
import type { SettingsRepositoryInterface } from "../../types/interfaces/settings-repository.interface";
import { TranslationSource } from "../../types/enums/translation-source.enum";

export class ChromeStorageRepository implements SettingsRepositoryInterface {
  async getSettings(): Promise<UserSettings> {
    return new Promise((resolve) => {
      chrome.storage.local.get("userSettings", (result) => {
        const settings = result.userSettings as UserSettings | undefined;
        const defaultSettings: UserSettings = {
          targetLanguage: "en",
          translationSource: TranslationSource.GOOGLE_FREE,
          apiKeys: {},
        };
        resolve(settings || defaultSettings);
      });
    });
  }

  async saveSettings(settings: UserSettings): Promise<void> {
    return new Promise((resolve) => {
      chrome.storage.local.set({ userSettings: settings }, () => {
        resolve();
      });
    });
  }
}
