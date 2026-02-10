import type { UserSettings } from "../../core/entities/user-settings.entity";

export interface SettingsRepositoryInterface {
  getSettings(): Promise<UserSettings>;
  saveSettings(settings: UserSettings): Promise<void>;
}
