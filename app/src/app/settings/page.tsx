"use client";
import { useState, useEffect, useCallback } from "react";
import { useAuth } from "@/lib/auth-context";
import Sidebar from "@/components/sidebar";

const LANGUAGES = ["English", "Spanish", "French", "Portuguese"];
const MICROPHONES = [
  "MacBook Pro Microphone",
  "AirPods Pro",
  "Blue Yeti USB",
];

type Integration = {
  name: string;
  connected: boolean;
};

const INITIAL_INTEGRATIONS: Integration[] = [
  { name: "Salesforce", connected: true },
  { name: "HubSpot", connected: true },
  { name: "Slack", connected: true },
  { name: "Microsoft Teams", connected: false },
  { name: "Jira", connected: false },
];

export default function SettingsPage() {
  const { user, updateSettings } = useAuth();

  // Voice Profile
  const [language, setLanguage] = useState("English");
  const [vocabulary, setVocabulary] = useState<string[]>([
    "Acme Corp",
    "Salesforce",
    "HubSpot",
    "Kubernetes",
  ]);
  const [newWord, setNewWord] = useState("");
  const [microphone, setMicrophone] = useState("MacBook Pro Microphone");

  // Hotkey Configuration
  const [hotkey, setHotkey] = useState("Ctrl + Space");
  const [hotkeyModalOpen, setHotkeyModalOpen] = useState(false);
  const [talkMode, setTalkMode] = useState<"push" | "toggle">("push");

  // Integrations
  const [integrations, setIntegrations] = useState<Integration[]>(INITIAL_INTEGRATIONS);
  const [testingIntegration, setTestingIntegration] = useState<string | null>(null);

  // Accessibility
  const [highContrast, setHighContrast] = useState(user?.settings?.highContrast ?? false);
  const [fontSize, setFontSize] = useState(user?.settings?.fontSize ?? 16);
  const [reduceMotion, setReduceMotion] = useState(user?.settings?.reduceMotion ?? false);
  const [screenReader, setScreenReader] = useState(false);

  // Sync from user settings
  useEffect(() => {
    if (user?.settings) {
      setHighContrast(user.settings.highContrast);
      setFontSize(user.settings.fontSize);
      setReduceMotion(user.settings.reduceMotion);
    }
  }, [user?.settings]);

  const addWord = () => {
    const trimmed = newWord.trim();
    if (trimmed && !vocabulary.includes(trimmed)) {
      setVocabulary((prev) => [...prev, trimmed]);
      setNewWord("");
    }
  };

  const removeWord = (word: string) => {
    setVocabulary((prev) => prev.filter((w) => w !== word));
  };

  const handleHotkeyCapture = useCallback(
    (e: KeyboardEvent) => {
      e.preventDefault();
      const parts: string[] = [];
      if (e.ctrlKey) parts.push("Ctrl");
      if (e.altKey) parts.push("Alt");
      if (e.shiftKey) parts.push("Shift");
      if (e.metaKey) parts.push("Meta");
      if (e.key && !["Control", "Alt", "Shift", "Meta"].includes(e.key)) {
        parts.push(e.key.length === 1 ? e.key.toUpperCase() : e.key);
      }
      if (parts.length > 0) {
        setHotkey(parts.join(" + "));
        setHotkeyModalOpen(false);
      }
    },
    []
  );

  useEffect(() => {
    if (hotkeyModalOpen) {
      window.addEventListener("keydown", handleHotkeyCapture);
      return () => window.removeEventListener("keydown", handleHotkeyCapture);
    }
  }, [hotkeyModalOpen, handleHotkeyCapture]);

  const toggleIntegration = (name: string) => {
    setIntegrations((prev) =>
      prev.map((i) =>
        i.name === name ? { ...i, connected: !i.connected } : i
      )
    );
  };

  const handleHighContrastToggle = (val: boolean) => {
    setHighContrast(val);
    updateSettings({ highContrast: val });
  };

  const handleFontSizeChange = (val: number) => {
    setFontSize(val);
    updateSettings({ fontSize: val });
  };

  const handleReduceMotionToggle = (val: boolean) => {
    setReduceMotion(val);
    updateSettings({ reduceMotion: val });
  };

  return (
    <div>
      <Sidebar />
      <main className="ml-64 min-w-0 min-h-screen bg-gray-50 p-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-2xl font-bold text-gray-900 mb-1">Settings</h1>
          <p className="text-gray-500 mb-8">
            Configure your WhisperFlow experience
          </p>

          <div className="space-y-6">
            {/* Voice Profile */}
            <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Voice Profile
              </h2>
              <div className="space-y-5">
                {/* Language */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Language
                  </label>
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="w-full max-w-xs px-3 py-2 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {LANGUAGES.map((lang) => (
                      <option key={lang} value={lang}>
                        {lang}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Custom Vocabulary */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Custom Vocabulary
                  </label>
                  <div className="flex gap-2 mb-3">
                    <input
                      type="text"
                      value={newWord}
                      onChange={(e) => setNewWord(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          addWord();
                        }
                      }}
                      placeholder="Add a word or phrase..."
                      className="flex-1 max-w-sm px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <button
                      onClick={addWord}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
                    >
                      Add
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {vocabulary.map((word) => (
                      <span
                        key={word}
                        className="inline-flex items-center gap-1 px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm"
                      >
                        {word}
                        <button
                          onClick={() => removeWord(word)}
                          className="ml-1 text-blue-400 hover:text-blue-700 font-bold"
                          aria-label={`Remove ${word}`}
                        >
                          X
                        </button>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Microphone */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Microphone
                  </label>
                  <select
                    value={microphone}
                    onChange={(e) => setMicrophone(e.target.value)}
                    className="w-full max-w-xs px-3 py-2 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {MICROPHONES.map((mic) => (
                      <option key={mic} value={mic}>
                        {mic}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </section>

            {/* Hotkey Configuration */}
            <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Hotkey Configuration
              </h2>
              <div className="space-y-5">
                <div className="flex items-center gap-4">
                  <span className="text-sm font-medium text-gray-700">
                    Current hotkey:
                  </span>
                  <kbd className="px-3 py-1.5 bg-gray-100 border border-gray-300 rounded-lg text-sm font-mono text-gray-800">
                    {hotkey}
                  </kbd>
                  <button
                    onClick={() => setHotkeyModalOpen(true)}
                    className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    Change Hotkey
                  </button>
                </div>

                <div>
                  <span className="block text-sm font-medium text-gray-700 mb-2">
                    Activation Mode
                  </span>
                  <div className="flex gap-6">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="talkMode"
                        value="push"
                        checked={talkMode === "push"}
                        onChange={() => setTalkMode("push")}
                        className="text-blue-600 focus:ring-blue-500"
                      />
                      <span className="text-sm text-gray-700">
                        Push-to-talk
                      </span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="talkMode"
                        value="toggle"
                        checked={talkMode === "toggle"}
                        onChange={() => setTalkMode("toggle")}
                        className="text-blue-600 focus:ring-blue-500"
                      />
                      <span className="text-sm text-gray-700">
                        Toggle mode
                      </span>
                    </label>
                  </div>
                </div>
              </div>
            </section>

            {/* Integrations */}
            <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Integrations
              </h2>
              <div className="space-y-3">
                {integrations.map((integration) => (
                  <div
                    key={integration.name}
                    className="flex items-center justify-between py-3 px-4 border border-gray-100 rounded-lg"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-medium text-gray-900">
                        {integration.name}
                      </span>
                      {integration.connected ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          Connected
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
                          Not connected
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      {integration.connected ? (
                        <>
                          <button
                            onClick={() => {
                              setTestingIntegration(integration.name);
                              setTimeout(() => setTestingIntegration(null), 2000);
                            }}
                            className="px-3 py-1.5 text-xs font-medium border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                          >
                            {testingIntegration === integration.name ? "Connected!" : "Test Connection"}
                          </button>
                          <button
                            onClick={() => toggleIntegration(integration.name)}
                            className="px-3 py-1.5 text-xs font-medium border border-red-200 rounded-lg text-red-600 hover:bg-red-50 transition-colors"
                          >
                            Disconnect
                          </button>
                        </>
                      ) : (
                        <button
                          onClick={() => toggleIntegration(integration.name)}
                          className="px-3 py-1.5 text-xs font-medium bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                        >
                          Connect
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Accessibility */}
            <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Accessibility
              </h2>
              <div className="space-y-5">
                {/* High Contrast */}
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-sm font-medium text-gray-900">
                      High contrast mode
                    </span>
                    <p className="text-xs text-gray-500">
                      Increase contrast for better visibility
                    </p>
                  </div>
                  <button
                    role="switch"
                    aria-checked={highContrast}
                    onClick={() => handleHighContrastToggle(!highContrast)}
                    className={`relative w-11 h-6 rounded-full transition-colors ${
                      highContrast ? "bg-blue-600" : "bg-gray-300"
                    }`}
                  >
                    <span
                      className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${
                        highContrast ? "translate-x-5" : "translate-x-0"
                      }`}
                    />
                  </button>
                </div>

                {/* Font Size */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <span className="text-sm font-medium text-gray-900">
                        Font size
                      </span>
                      <p className="text-xs text-gray-500">
                        Adjust the base font size
                      </p>
                    </div>
                    <span className="text-sm font-mono text-gray-600">
                      {fontSize}px
                    </span>
                  </div>
                  <input
                    type="range"
                    min={14}
                    max={24}
                    value={fontSize}
                    onChange={(e) =>
                      handleFontSizeChange(Number(e.target.value))
                    }
                    className="w-full max-w-sm accent-blue-600"
                  />
                  <div className="flex justify-between max-w-sm text-xs text-gray-400 mt-1">
                    <span>14px</span>
                    <span>24px</span>
                  </div>
                </div>

                {/* Reduce Motion */}
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-sm font-medium text-gray-900">
                      Reduce motion
                    </span>
                    <p className="text-xs text-gray-500">
                      Minimize animations and transitions
                    </p>
                  </div>
                  <button
                    role="switch"
                    aria-checked={reduceMotion}
                    onClick={() => handleReduceMotionToggle(!reduceMotion)}
                    className={`relative w-11 h-6 rounded-full transition-colors ${
                      reduceMotion ? "bg-blue-600" : "bg-gray-300"
                    }`}
                  >
                    <span
                      className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${
                        reduceMotion ? "translate-x-5" : "translate-x-0"
                      }`}
                    />
                  </button>
                </div>

                {/* Screen Reader Optimization */}
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-sm font-medium text-gray-900">
                      Screen reader optimization
                    </span>
                    <p className="text-xs text-gray-500">
                      Enhance ARIA labels and focus management
                    </p>
                  </div>
                  <button
                    role="switch"
                    aria-checked={screenReader}
                    onClick={() => setScreenReader(!screenReader)}
                    className={`relative w-11 h-6 rounded-full transition-colors ${
                      screenReader ? "bg-blue-600" : "bg-gray-300"
                    }`}
                  >
                    <span
                      className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${
                        screenReader ? "translate-x-5" : "translate-x-0"
                      }`}
                    />
                  </button>
                </div>
              </div>
            </section>
          </div>
        </div>

        {/* Hotkey Modal */}
        {hotkeyModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
            <div className="bg-white rounded-xl shadow-xl p-8 max-w-sm w-full mx-4 text-center">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Change Hotkey
              </h3>
              <p className="text-gray-500 mb-6">
                Press your preferred shortcut...
              </p>
              <div className="flex justify-center mb-6">
                <kbd className="px-4 py-2 bg-gray-100 border border-gray-300 rounded-lg text-sm font-mono text-gray-500 animate-pulse">
                  Listening...
                </kbd>
              </div>
              <button
                onClick={() => setHotkeyModalOpen(false)}
                className="px-4 py-2 text-sm font-medium text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
