import React, { useEffect, useState } from "react";
import { ChromeStorageRepository } from "../../infrastructure/repositories/chrome-storage.repository";
import type { UserSettings } from "../../core/entities/user-settings.entity";
import { TranslationSource } from "../../types/enums/translation-source.enum";
import "../../style.css";

const repository = new ChromeStorageRepository();

export const Popup: React.FC = () => {
  const [settings, setSettings] = useState<UserSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState<string>("");

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    const s = await repository.getSettings();
    setSettings(s);
    setLoading(false);
  };

  const handleChangeRaw = (key: keyof UserSettings, value: any) => {
    if (!settings) return;
    const newSettings = { ...settings, [key]: value };
    setSettings(newSettings);
  };

  const handleApiKeyChange = (source: TranslationSource, key: string) => {
    if (!settings) return;
    const newSettings = {
      ...settings,
      apiKeys: {
        ...settings.apiKeys,
        [source]: key,
      },
    };
    setSettings(newSettings);
  };

  const save = async () => {
    if (!settings) return;
    setStatus("Saving...");
    await repository.saveSettings(settings);
    setStatus("Saved!");
    setTimeout(() => setStatus(""), 2000);
  };

  if (loading || !settings) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="popup-container">
      <header>
        <h1>X-Translator</h1>
        <p className="subtitle">Premium Tweet Translations</p>
      </header>

      <div className="form-group">
        <label>Target Language</label>
        <select
          value={settings.targetLanguage}
          onChange={(e) => handleChangeRaw("targetLanguage", e.target.value)}
        >
          <option value="en">English</option>
          <option value="es">Spanish</option>
          <option value="fr">French</option>
          <option value="de">German</option>
          <option value="it">Italian</option>
          <option value="pt">Portuguese</option>
          <option value="ja">Japanese</option>
          <option value="zh">Chinese</option>
          <option value="ru">Russian</option>
          <option value="ar">Arabic</option>
          <option value="hi">Hindi</option>
        </select>
      </div>

      <div className="form-group">
        <label>Translation Source</label>
        <select
          value={settings.translationSource}
          onChange={(e) => handleChangeRaw("translationSource", e.target.value)}
        >
          <option value={TranslationSource.GOOGLE_FREE}>
            Google Translate (Free)
          </option>
          <option value={TranslationSource.GEMINI}>
            Google Gemini (API Key)
          </option>
          <option value={TranslationSource.OPENAI}>OpenAI (API Key)</option>
        </select>
      </div>

      {settings.translationSource === TranslationSource.GEMINI && (
        <div className="form-group slide-in">
          <label>Gemini API Key</label>
          <input
            type="password"
            placeholder="Enter Gemini API Key"
            value={settings.apiKeys[TranslationSource.GEMINI] || ""}
            onChange={(e) =>
              handleApiKeyChange(TranslationSource.GEMINI, e.target.value)
            }
          />
        </div>
      )}

      {settings.translationSource === TranslationSource.OPENAI && (
        <div className="form-group slide-in">
          <label>OpenAI API Key</label>
          <input
            type="password"
            placeholder="Enter OpenAI API Key"
            value={settings.apiKeys[TranslationSource.OPENAI] || ""}
            onChange={(e) =>
              handleApiKeyChange(TranslationSource.OPENAI, e.target.value)
            }
          />
        </div>
      )}

      <footer>
        <button className="primary-btn" onClick={save}>
          Save Settings
        </button>
        {status && <span className="status-msg">{status}</span>}
      </footer>
    </div>
  );
};
