"use client";

import { useState, useMemo } from "react";
import { MOCK_CAPTURES, INTENT_COLORS, INTENT_LABELS, type Capture } from "@/lib/mock-data";
import Sidebar from "@/components/sidebar";

const STATUS_STYLES: Record<string, string> = {
  completed: "bg-green-100 text-green-800",
  failed: "bg-red-100 text-red-800",
  pending: "bg-yellow-100 text-yellow-800",
};

function formatTimestamp(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

function truncate(text: string, max: number): string {
  const firstLine = text.split("\n")[0];
  if (firstLine.length <= max) return firstLine;
  return firstLine.slice(0, max).trimEnd() + "...";
}

function isInDateRange(iso: string, range: string): boolean {
  if (range === "all") return true;
  const date = new Date(iso);
  const now = new Date();
  if (range === "today") {
    return date.toDateString() === now.toDateString();
  }
  if (range === "week") {
    const weekAgo = new Date(now);
    weekAgo.setDate(now.getDate() - 7);
    return date >= weekAgo;
  }
  if (range === "month") {
    const monthAgo = new Date(now);
    monthAgo.setMonth(now.getMonth() - 1);
    return date >= monthAgo;
  }
  return true;
}

export default function HistoryPage() {
  const [search, setSearch] = useState("");
  const [intentFilter, setIntentFilter] = useState("all");
  const [dateRange, setDateRange] = useState("all");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [retryingId, setRetryingId] = useState<string | null>(null);
  const [captures, setCaptures] = useState(MOCK_CAPTURES);

  const filtered = useMemo(() => {
    return captures.filter((c) => {
      if (search && !c.transcript.toLowerCase().includes(search.toLowerCase())) return false;
      if (intentFilter !== "all" && c.intent !== intentFilter) return false;
      if (!isInDateRange(c.timestamp, dateRange)) return false;
      return true;
    });
  }, [search, intentFilter, dateRange, captures]);

  const handleCopy = async (capture: Capture) => {
    await navigator.clipboard.writeText(capture.transcript);
    setCopiedId(capture.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />
      <main className="ml-64 min-w-0 p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">Capture History</h1>

          {/* Search & Filters */}
          <div className="flex flex-wrap items-center gap-4">
            <input
              type="text"
              placeholder="Search transcripts..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 min-w-[240px] rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm text-gray-900 placeholder-gray-400 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />

            <select
              value={intentFilter}
              onChange={(e) => setIntentFilter(e.target.value)}
              className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm text-gray-700 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            >
              <option value="all">All Intents</option>
              <option value="crm_update">CRM Update</option>
              <option value="slack_message">Slack</option>
              <option value="create_task">Task</option>
              <option value="send_email">Email</option>
              <option value="dictation">Dictation</option>
              <option value="quick_note">Note</option>
            </select>

            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm text-gray-700 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            >
              <option value="all">All Time</option>
              <option value="today">Today</option>
              <option value="week">This Week</option>
              <option value="month">This Month</option>
            </select>
          </div>
        </div>

        {/* Results count */}
        <p className="mb-4 text-sm text-gray-500">
          {filtered.length} capture{filtered.length !== 1 ? "s" : ""} found
        </p>

        {/* Capture list */}
        <div className="space-y-3">
          {filtered.length === 0 && (
            <div className="rounded-lg bg-white p-8 text-center text-gray-400 shadow-sm">
              No captures match your filters.
            </div>
          )}

          {filtered.map((capture) => {
            const isExpanded = expandedId === capture.id;
            return (
              <div
                key={capture.id}
                className="rounded-lg bg-white shadow-sm border border-gray-200 overflow-hidden"
              >
                {/* Row summary */}
                <button
                  onClick={() => setExpandedId(isExpanded ? null : capture.id)}
                  className="w-full text-left px-5 py-4 flex items-center gap-4 hover:bg-gray-50 transition-colors"
                >
                  {/* Timestamp */}
                  <span className="shrink-0 w-44 text-xs text-gray-500">
                    {formatTimestamp(capture.timestamp)}
                  </span>

                  {/* Transcript preview */}
                  <span className="flex-1 min-w-0 text-sm text-gray-800 truncate">
                    {truncate(capture.transcript, 80)}
                  </span>

                  {/* Intent badge */}
                  <span
                    className={`shrink-0 rounded-full px-3 py-0.5 text-xs font-medium ${INTENT_COLORS[capture.intent] ?? "bg-gray-100 text-gray-800"}`}
                  >
                    {INTENT_LABELS[capture.intent] ?? capture.intent}
                  </span>

                  {/* Status badge */}
                  <span
                    className={`shrink-0 rounded-full px-3 py-0.5 text-xs font-medium capitalize ${STATUS_STYLES[capture.status]}`}
                  >
                    {capture.status}
                  </span>

                  {/* Expand chevron */}
                  <svg
                    className={`shrink-0 h-4 w-4 text-gray-400 transition-transform ${isExpanded ? "rotate-180" : ""}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {/* Expanded details */}
                {isExpanded && (
                  <div className="border-t border-gray-100 px-5 py-4 bg-gray-50 space-y-4">
                    {/* Full transcript */}
                    <div>
                      <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                        Full Transcript
                      </h4>
                      <p className="text-sm text-gray-800 leading-relaxed">{capture.transcript}</p>
                    </div>

                    {/* Extracted fields */}
                    {Object.keys(capture.fields).length > 0 && (
                      <div>
                        <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                          Extracted Fields
                        </h4>
                        <div className="grid grid-cols-2 gap-x-6 gap-y-1">
                          {Object.entries(capture.fields).map(([key, value]) => (
                            <div key={key} className="flex text-sm">
                              <span className="font-medium text-gray-600 mr-2 capitalize">
                                {key.replace(/_/g, " ")}:
                              </span>
                              <span className="text-gray-800">{value}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Source & context */}
                    <div className="flex gap-8">
                      <div>
                        <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                          Source
                        </h4>
                        <p className="text-sm text-gray-800">{capture.source}</p>
                      </div>
                      <div>
                        <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                          App Context
                        </h4>
                        <p className="text-sm text-gray-800">{capture.appContext}</p>
                      </div>
                      <div>
                        <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                          Confidence
                        </h4>
                        <p className="text-sm text-gray-800">{(capture.confidence * 100).toFixed(0)}%</p>
                      </div>
                    </div>

                    {/* Action buttons */}
                    <div className="flex gap-3 pt-2">
                      {capture.status === "failed" && retryingId !== capture.id && (
                        <button
                          onClick={() => {
                            setRetryingId(capture.id);
                            setTimeout(() => {
                              setCaptures(prev => prev.map(c => c.id === capture.id ? { ...c, status: "completed" as const } : c));
                              setRetryingId(null);
                            }, 1500);
                          }}
                          className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 transition-colors"
                        >
                          Retry
                        </button>
                      )}
                      {retryingId === capture.id && (
                        <span className="text-sm text-orange-600 font-medium">Retrying...</span>
                      )}
                      {capture.status === "completed" && (
                        <button
                          onClick={() => handleCopy(capture)}
                          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 transition-colors"
                        >
                          {copiedId === capture.id ? "Copied!" : "Copy transcript"}
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
