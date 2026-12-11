"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Sidebar from "@/components/sidebar";
import { CANNED_TRANSCRIPTION, INTENT_COLORS } from "@/lib/mock-data";

type State = "IDLE" | "RECORDING" | "PROCESSING" | "RESULT";

export default function CapturePage() {
  const [state, setState] = useState<State>("IDLE");
  const [visibleWords, setVisibleWords] = useState<typeof CANNED_TRANSCRIPTION.words>([]);
  const [elapsed, setElapsed] = useState(0);
  const [fields, setFields] = useState({ ...CANNED_TRANSCRIPTION.fields });
  const [showToast, setShowToast] = useState(false);
  const wordIndexRef = useRef(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const wordTimerRef = useRef<NodeJS.Timeout | null>(null);
  const autoStopRef = useRef<NodeJS.Timeout | null>(null);

  const cleanup = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (wordTimerRef.current) clearTimeout(wordTimerRef.current);
    if (autoStopRef.current) clearTimeout(autoStopRef.current);
    timerRef.current = null;
    wordTimerRef.current = null;
    autoStopRef.current = null;
  }, []);

  const startRecording = useCallback(() => {
    cleanup();
    setVisibleWords([]);
    setElapsed(0);
    wordIndexRef.current = 0;
    setState("RECORDING");

    // Timer counting up
    timerRef.current = setInterval(() => {
      setElapsed((prev) => prev + 100);
    }, 100);

    // Auto-stop after 3 seconds (silence detection)
    autoStopRef.current = setTimeout(() => {
      stopRecording();
    }, 3000);
  }, [cleanup]);

  const stopRecording = useCallback(() => {
    cleanup();
    setState("PROCESSING");

    // Show processing for 1 second, then result
    setTimeout(() => {
      setFields({ ...CANNED_TRANSCRIPTION.fields });
      setState("RESULT");
    }, 1000);
  }, [cleanup]);

  // Word-by-word transcription effect
  useEffect(() => {
    if (state !== "RECORDING") return;

    const addNextWord = () => {
      const idx = wordIndexRef.current;
      if (idx >= CANNED_TRANSCRIPTION.words.length) return;

      const wordData = CANNED_TRANSCRIPTION.words[idx];
      setVisibleWords((prev) => [...prev, wordData]);
      wordIndexRef.current = idx + 1;

      if (idx + 1 < CANNED_TRANSCRIPTION.words.length) {
        wordTimerRef.current = setTimeout(addNextWord, CANNED_TRANSCRIPTION.words[idx + 1].delay);
      }
    };

    wordTimerRef.current = setTimeout(addNextWord, CANNED_TRANSCRIPTION.words[0].delay);

    return () => {
      if (wordTimerRef.current) clearTimeout(wordTimerRef.current);
    };
  }, [state]);

  // Keyboard shortcut: Ctrl+Space
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.code === "Space") {
        e.preventDefault();
        if (state === "IDLE") {
          startRecording();
        } else if (state === "RECORDING") {
          stopRecording();
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [state, startRecording, stopRecording]);

  const handleApprove = () => {
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
      setState("IDLE");
      setVisibleWords([]);
      setElapsed(0);
    }, 2000);
  };

  const handleSkip = () => {
    setState("IDLE");
    setVisibleWords([]);
    setElapsed(0);
  };

  const formatTime = (ms: number) => {
    const secs = Math.floor(ms / 1000);
    const tenths = Math.floor((ms % 1000) / 100);
    return `${secs}.${tenths}s`;
  };

  return (
    <>
      <style>{`
        @keyframes pulse-ring {
          0% { transform: scale(1); opacity: 0.6; }
          50% { transform: scale(1.15); opacity: 0.2; }
          100% { transform: scale(1); opacity: 0.6; }
        }
        @keyframes waveform-bar {
          0%, 100% { height: 8px; }
          50% { height: 32px; }
        }
        .waveform-bar {
          animation: waveform-bar 0.6s ease-in-out infinite;
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin 1s linear infinite;
        }
        @keyframes fade-in-word {
          from { opacity: 0; transform: translateY(4px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .word-appear {
          animation: fade-in-word 0.2s ease-out forwards;
        }
        @keyframes toast-slide {
          0% { transform: translateY(20px); opacity: 0; }
          10% { transform: translateY(0); opacity: 1; }
          90% { transform: translateY(0); opacity: 1; }
          100% { transform: translateY(-20px); opacity: 0; }
        }
        .toast-anim {
          animation: toast-slide 2s ease-in-out forwards;
        }
      `}</style>

      <Sidebar />
      <div className="ml-64 min-w-0 min-h-screen bg-gray-50">
        <div className="max-w-3xl mx-auto px-6 py-12">
          {/* Header */}
          <div className="mb-10">
            <h1 className="text-2xl font-bold text-gray-900">Voice Capture</h1>
            <p className="text-sm text-gray-500 mt-1">
              Speak naturally and WhisperFlow will detect intent and route your action.
            </p>
          </div>

          {/* IDLE State */}
          {state === "IDLE" && (
            <div className="flex flex-col items-center justify-center py-20">
              <button
                onClick={startRecording}
                className="relative w-32 h-32 rounded-full bg-gradient-to-br from-blue-500 to-red-500 text-white flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow focus:outline-none focus:ring-4 focus:ring-blue-200"
              >
                <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z" />
                  <path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z" />
                </svg>
              </button>
              <p className="mt-6 text-lg font-medium text-gray-700">Press to capture</p>
              <p className="mt-2 text-sm text-gray-400">
                Keyboard shortcut: <kbd className="px-2 py-0.5 bg-gray-200 rounded text-xs font-mono text-gray-600">Ctrl+Space</kbd>
              </p>
            </div>
          )}

          {/* RECORDING State */}
          {state === "RECORDING" && (
            <div className="flex flex-col items-center py-12">
              {/* Pulsing record button */}
              <div className="relative mb-8">
                <div
                  className="absolute inset-0 w-32 h-32 rounded-full bg-red-400"
                  style={{ animation: "pulse-ring 1.2s ease-in-out infinite" }}
                />
                <button
                  onClick={stopRecording}
                  className="relative w-32 h-32 rounded-full bg-red-500 text-white flex items-center justify-center shadow-lg focus:outline-none"
                >
                  <div className="w-10 h-10 bg-white rounded-sm" />
                </button>
              </div>

              {/* Timer */}
              <p className="text-2xl font-mono text-gray-700 mb-6">{formatTime(elapsed)}</p>

              {/* Waveform */}
              <div className="flex items-center gap-1 mb-8 h-10">
                {Array.from({ length: 20 }).map((_, i) => (
                  <div
                    key={i}
                    className="waveform-bar w-1 bg-red-400 rounded-full"
                    style={{
                      animationDelay: `${i * 0.08}s`,
                      minHeight: "8px",
                    }}
                  />
                ))}
              </div>

              {/* Live transcription */}
              <div className="bg-white rounded-xl border border-gray-200 p-6 w-full min-h-[80px]">
                <p className="text-xs uppercase tracking-wide text-gray-400 mb-3">Live Transcription</p>
                <p className="text-lg text-gray-800 leading-relaxed">
                  {visibleWords.map((w, i) => (
                    <span key={i} className="word-appear inline-block mr-1">
                      {w.word}
                    </span>
                  ))}
                  <span className="inline-block w-0.5 h-5 bg-gray-400 align-middle animate-pulse" />
                </p>
              </div>
            </div>
          )}

          {/* PROCESSING State */}
          {state === "PROCESSING" && (
            <div className="flex flex-col items-center py-32">
              <div className="w-10 h-10 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin-slow mb-4" />
              <p className="text-lg text-gray-600 font-medium">Analyzing intent...</p>
            </div>
          )}

          {/* RESULT State */}
          {state === "RESULT" && (
            <div className="space-y-6">
              {/* Transcript Panel */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h2 className="text-xs uppercase tracking-wide text-gray-400 mb-3">Transcript</h2>
                <p className="text-lg text-gray-800 leading-relaxed">
                  {CANNED_TRANSCRIPTION.words.map((w, i) => (
                    <span
                      key={i}
                      className={`inline-block mr-1 ${
                        w.confidence < 0.8 ? "bg-yellow-200 px-1 rounded" : ""
                      }`}
                      title={`Confidence: ${Math.round(w.confidence * 100)}%`}
                    >
                      {w.word}
                    </span>
                  ))}
                </p>
                <p className="text-xs text-gray-400 mt-3">
                  Words highlighted in yellow have lower confidence.
                </p>
              </div>

              {/* Action Card */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${INTENT_COLORS[CANNED_TRANSCRIPTION.intent]}`}>
                      CRM Update
                    </span>
                    <span className="text-sm text-gray-500">
                      Confidence: <span className="font-semibold text-green-600">{Math.round(CANNED_TRANSCRIPTION.confidence * 100)}%</span>
                    </span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">Company</label>
                    <input
                      type="text"
                      value={fields.company}
                      onChange={(e) => setFields({ ...fields, company: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-400"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">Stage</label>
                    <input
                      type="text"
                      value={fields.deal_stage}
                      onChange={(e) => setFields({ ...fields, deal_stage: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-400"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">Notes</label>
                    <input
                      type="text"
                      value={fields.notes}
                      onChange={(e) => setFields({ ...fields, notes: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-400"
                    />
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-3 mt-6 pt-6 border-t border-gray-100">
                  <button
                    onClick={handleApprove}
                    className="px-6 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm font-medium transition-colors"
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => {}}
                    className="px-6 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-sm font-medium transition-colors"
                  >
                    Edit
                  </button>
                  <button
                    onClick={handleSkip}
                    className="px-6 py-2 bg-white hover:bg-red-50 text-red-600 border border-red-200 rounded-lg text-sm font-medium transition-colors"
                  >
                    Skip
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Success Toast */}
        {showToast && (
          <div className="fixed bottom-8 left-1/2 -translate-x-1/2 ml-32 toast-anim">
            <div className="flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span className="font-medium">Salesforce updated</span>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
