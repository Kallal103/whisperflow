"use client";
import { useEffect } from "react";
import { useAuth } from "@/lib/auth-context";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Sidebar from "@/components/sidebar";
import { MOCK_CAPTURES, INTENT_LABELS, INTENT_COLORS } from "@/lib/mock-data";

export default function DashboardPage() {
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user) router.push("/");
  }, [user, router]);

  if (!user) return null;

  const recentCaptures = MOCK_CAPTURES.slice(0, 5);
  const totalCaptures = MOCK_CAPTURES.length;
  const completedActions = MOCK_CAPTURES.filter((c) => c.status === "completed").length;
  const failedActions = MOCK_CAPTURES.filter((c) => c.status === "failed").length;

  return (
    <div className="flex">
      <Sidebar />
      <main className="ml-64 flex-1 min-w-0 p-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Welcome back, {user.name?.split(" ")[0]}</h1>
          <p className="text-gray-600 mt-1">Here&apos;s your WhisperFlow activity overview.</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <p className="text-sm text-gray-500">Captures This Month</p>
            <p className="text-3xl font-bold text-gray-900 mt-1">127</p>
            <p className="text-xs text-green-600 mt-1">Unlimited on Pro</p>
          </div>
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <p className="text-sm text-gray-500">Actions Executed</p>
            <p className="text-3xl font-bold text-gray-900 mt-1">{completedActions + failedActions}</p>
            <p className="text-xs text-gray-500 mt-1">{completedActions} completed, {failedActions} failed</p>
          </div>
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <p className="text-sm text-gray-500">Integrations</p>
            <p className="text-3xl font-bold text-gray-900 mt-1">3</p>
            <p className="text-xs text-gray-500 mt-1">Salesforce, HubSpot, Slack</p>
          </div>
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <p className="text-sm text-gray-500">Time Saved</p>
            <p className="text-3xl font-bold text-gray-900 mt-1">4.2h</p>
            <p className="text-xs text-gray-500 mt-1">This week</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <Link href="/capture" className="bg-blue-600 text-white rounded-xl p-6 hover:bg-blue-700 transition-colors">
            <h3 className="text-lg font-semibold">Start Capture</h3>
            <p className="text-blue-100 text-sm mt-1">Press Ctrl+Space or click to start recording</p>
          </Link>
          <Link href="/history" className="bg-white border border-gray-200 rounded-xl p-6 hover:bg-gray-50 transition-colors">
            <h3 className="text-lg font-semibold text-gray-900">View History</h3>
            <p className="text-gray-500 text-sm mt-1">{totalCaptures} captures this month</p>
          </Link>
        </div>

        {/* Recent Captures */}
        <div className="bg-white rounded-xl border border-gray-200">
          <div className="p-6 border-b border-gray-200 flex justify-between items-center">
            <h2 className="text-lg font-semibold text-gray-900">Recent Captures</h2>
            <Link href="/history" className="text-sm text-blue-600 hover:text-blue-700">View all</Link>
          </div>
          <div className="divide-y divide-gray-100">
            {recentCaptures.map((cap) => (
              <div key={cap.id} className="p-4 flex items-center gap-4">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${INTENT_COLORS[cap.intent]}`}>
                  {INTENT_LABELS[cap.intent]}
                </span>
                <p className="flex-1 text-sm text-gray-700 truncate">{cap.transcript}</p>
                <span className={`text-xs font-medium ${
                  cap.status === "completed" ? "text-green-600" :
                  cap.status === "failed" ? "text-red-600" : "text-yellow-600"
                }`}>
                  {cap.status}
                </span>
                <span className="text-xs text-gray-400">
                  {new Date(cap.timestamp).toLocaleDateString()}
                </span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
