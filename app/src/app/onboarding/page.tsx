"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";

type Role = "sales" | "accessibility" | null;
type TutorialStep = 1 | 2 | 3;

export default function OnboardingPage() {
  const router = useRouter();
  const { user, updateUser } = useAuth();

  const [step, setStep] = useState(1);

  // Step 1 state
  const [selectedRole, setSelectedRole] = useState<Role>(null);

  // Step 2 state
  const [micStatus, setMicStatus] = useState<
    "idle" | "recording" | "success"
  >("idle");
  const [waveformBars, setWaveformBars] = useState<number[]>(
    Array(20).fill(4)
  );

  // Step 3 state
  const [tutorialStep, setTutorialStep] = useState<TutorialStep>(1);
  const [transcriptionText, setTranscriptionText] = useState("");
  const [intentParsed, setIntentParsed] = useState(false);
  const [actionApproved, setActionApproved] = useState(false);

  // Waveform animation during recording
  useEffect(() => {
    if (micStatus !== "recording") return;
    const interval = setInterval(() => {
      setWaveformBars(
        Array(20)
          .fill(0)
          .map(() => Math.floor(Math.random() * 28) + 4)
      );
    }, 120);
    return () => clearInterval(interval);
  }, [micStatus]);

  // Mic test: simulate 3-second recording
  const startMicTest = useCallback(() => {
    setMicStatus("recording");
    setTimeout(() => {
      setMicStatus("success");
    }, 3000);
  }, []);

  // Tutorial step 1: simulate transcription appearing
  const [transcriptionDone, setTranscriptionDone] = useState(false);
  const runTranscriptionDemo = useCallback(() => {
    const phrase = "Schedule a follow-up call with Acme Corp on Friday";
    let i = 0;
    setTranscriptionText("");
    setTranscriptionDone(false);
    const interval = setInterval(() => {
      i++;
      setTranscriptionText(phrase.slice(0, i));
      if (i >= phrase.length) {
        clearInterval(interval);
        setTranscriptionDone(true);
      }
    }, 40);
  }, []);

  // Tutorial step 2: simulate intent parsing
  const runIntentDemo = useCallback(() => {
    setTimeout(() => setIntentParsed(true), 1200);
  }, []);

  // Finish onboarding
  const finishOnboarding = useCallback(() => {
    updateUser({ onboarded: true, role: selectedRole || "sales" });
    router.push("/dashboard");
  }, [updateUser, selectedRole, router]);

  const canProceed = (): boolean => {
    if (step === 1) return selectedRole !== null;
    if (step === 2) return micStatus === "success";
    if (step === 3) return actionApproved;
    return false;
  };

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      finishOnboarding();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-white rounded-xl shadow-md p-8">
        {/* Step indicator */}
        <div className="text-sm text-gray-400 mb-1 text-right">
          {step}/3
        </div>
        <div className="flex gap-2 mb-8">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`h-1.5 flex-1 rounded-full ${
                s <= step ? "bg-indigo-500" : "bg-gray-200"
              }`}
            />
          ))}
        </div>

        {/* Step 1: Role Selection */}
        {step === 1 && (
          <div>
            <h2 className="text-xl font-semibold mb-1">
              How will you use WhisperFlow?
            </h2>
            <p className="text-gray-500 text-sm mb-6">
              Pick the workflow that fits you best.
            </p>

            <label
              className={`flex items-center gap-3 p-4 border rounded-lg cursor-pointer mb-3 ${
                selectedRole === "sales"
                  ? "border-indigo-500 bg-indigo-50"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              <input
                type="radio"
                name="role"
                className="accent-indigo-500"
                checked={selectedRole === "sales"}
                onChange={() => setSelectedRole("sales")}
              />
              <div>
                <div className="font-medium">Sales / CRM workflows</div>
                <div className="text-sm text-gray-500">
                  Dictate notes, log calls, update deals hands-free.
                </div>
              </div>
            </label>

            <label
              className={`flex items-center gap-3 p-4 border rounded-lg cursor-pointer ${
                selectedRole === "accessibility"
                  ? "border-indigo-500 bg-indigo-50"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              <input
                type="radio"
                name="role"
                className="accent-indigo-500"
                checked={selectedRole === "accessibility"}
                onChange={() => setSelectedRole("accessibility")}
              />
              <div>
                <div className="font-medium">
                  Accessibility / primary voice input
                </div>
                <div className="text-sm text-gray-500">
                  Navigate and control your workspace entirely by voice.
                </div>
              </div>
            </label>
          </div>
        )}

        {/* Step 2: Mic Test */}
        {step === 2 && (
          <div>
            <h2 className="text-xl font-semibold mb-1">
              Test your microphone
            </h2>
            <p className="text-gray-500 text-sm mb-6">
              Make sure your mic is working before we continue.
            </p>

            <div className="flex flex-col items-center gap-4">
              {micStatus === "idle" && (
                <button
                  onClick={startMicTest}
                  className="px-6 py-3 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition"
                >
                  Test Microphone
                </button>
              )}

              {micStatus === "recording" && (
                <div className="flex flex-col items-center gap-3">
                  <div className="flex items-end gap-1 h-10">
                    {waveformBars.map((h, i) => (
                      <div
                        key={i}
                        className="w-1.5 bg-indigo-400 rounded-full transition-all duration-100"
                        style={{ height: `${h}px` }}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-500">
                    Listening...
                  </span>
                </div>
              )}

              {micStatus === "success" && (
                <div className="flex items-center gap-2 text-green-600">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span className="font-medium">Microphone works!</span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Step 3: Tutorial */}
        {step === 3 && (
          <div>
            <h2 className="text-xl font-semibold mb-1">Quick tutorial</h2>
            <p className="text-gray-500 text-sm mb-6">
              Try the core loop: speak, parse, approve.
            </p>

            {/* Tutorial sub-step indicators */}
            <div className="flex gap-4 mb-6 text-sm">
              {(["Say something", "Try a command", "Review & approve"] as const).map(
                (label, i) => (
                  <div
                    key={label}
                    className={`flex items-center gap-1.5 ${
                      tutorialStep > i + 1
                        ? "text-green-600"
                        : tutorialStep === i + 1
                        ? "text-indigo-600 font-medium"
                        : "text-gray-400"
                    }`}
                  >
                    <span className="w-5 h-5 flex items-center justify-center rounded-full border text-xs">
                      {tutorialStep > i + 1 ? (
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      ) : (
                        i + 1
                      )}
                    </span>
                    {label}
                  </div>
                )
              )}
            </div>

            {/* Tutorial step 1: Say something */}
            {tutorialStep === 1 && (
              <div className="space-y-4">
                <div className="bg-gray-50 rounded-lg p-4 min-h-[60px] font-mono text-sm">
                  {transcriptionText || (
                    <span className="text-gray-400">
                      Transcription will appear here...
                    </span>
                  )}
                  {transcriptionText.length > 0 &&
                    transcriptionText.length < 51 && (
                      <span className="inline-block w-0.5 h-4 bg-indigo-500 ml-0.5 animate-pulse" />
                    )}
                </div>
                {!transcriptionText ? (
                  <button
                    onClick={runTranscriptionDemo}
                    className="px-4 py-2 bg-indigo-500 text-white rounded-lg text-sm hover:bg-indigo-600 transition"
                  >
                    Simulate &quot;Say something&quot;
                  </button>
                ) : transcriptionDone ? (
                  <button
                    onClick={() => setTutorialStep(2)}
                    className="px-4 py-2 bg-indigo-500 text-white rounded-lg text-sm hover:bg-indigo-600 transition"
                  >
                    Continue
                  </button>
                ) : null}
              </div>
            )}

            {/* Tutorial step 2: Try a command */}
            {tutorialStep === 2 && (
              <div className="space-y-4">
                <div className="bg-gray-50 rounded-lg p-4 text-sm">
                  <div className="text-gray-500 mb-2">Detected intent:</div>
                  {intentParsed ? (
                    <div className="space-y-1">
                      <div>
                        <span className="text-gray-400">Action:</span>{" "}
                        <span className="font-medium">Schedule Call</span>
                      </div>
                      <div>
                        <span className="text-gray-400">Contact:</span>{" "}
                        Acme Corp
                      </div>
                      <div>
                        <span className="text-gray-400">When:</span> Friday
                      </div>
                    </div>
                  ) : (
                    <div className="text-gray-400">Parsing...</div>
                  )}
                </div>
                {!intentParsed ? (
                  <button
                    onClick={runIntentDemo}
                    className="px-4 py-2 bg-indigo-500 text-white rounded-lg text-sm hover:bg-indigo-600 transition"
                  >
                    Parse command
                  </button>
                ) : (
                  <button
                    onClick={() => setTutorialStep(3)}
                    className="px-4 py-2 bg-indigo-500 text-white rounded-lg text-sm hover:bg-indigo-600 transition"
                  >
                    Continue
                  </button>
                )}
              </div>
            )}

            {/* Tutorial step 3: Review and approve */}
            {tutorialStep === 3 && (
              <div className="space-y-4">
                <div className="border border-gray-200 rounded-lg p-4 text-sm">
                  <div className="font-medium mb-2">Action Card</div>
                  <div className="space-y-1 text-gray-600 mb-4">
                    <div>Schedule a follow-up call with Acme Corp</div>
                    <div className="text-gray-400">Friday at 10:00 AM</div>
                  </div>
                  {!actionApproved ? (
                    <div className="flex gap-2">
                      <button
                        onClick={() => setActionApproved(true)}
                        className="px-4 py-1.5 bg-green-500 text-white rounded text-sm hover:bg-green-600 transition"
                      >
                        Approve
                      </button>
                      <button className="px-4 py-1.5 border border-gray-300 rounded text-sm text-gray-500 hover:bg-gray-50 transition">
                        Reject
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 text-green-600 text-sm">
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      Action approved
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Next / Finish button */}
        <div className="mt-8 flex justify-end">
          <button
            disabled={!canProceed()}
            onClick={handleNext}
            className={`px-6 py-2.5 rounded-lg text-sm font-medium transition ${
              canProceed()
                ? "bg-indigo-500 text-white hover:bg-indigo-600"
                : "bg-gray-200 text-gray-400 cursor-not-allowed"
            }`}
          >
            {step < 3 ? "Next" : "Get Started"}
          </button>
        </div>
      </div>
    </div>
  );
}
