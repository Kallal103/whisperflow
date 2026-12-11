"use client";

import { useState } from "react";
import { useAuth } from "@/lib/auth-context";
import { PLANS } from "@/lib/mock-data";
import Sidebar from "@/components/sidebar";

const INVOICES = [
  { date: "Dec 2026", amount: "$20.00", plan: "Pro", status: "Paid" },
  { date: "Nov 2026", amount: "$20.00", plan: "Pro", status: "Paid" },
  { date: "Oct 2026", amount: "$0.00", plan: "Free", status: "N/A" },
];

export default function BillingPage() {
  const { user, updateUser } = useAuth();
  const [annual, setAnnual] = useState(false);
  const [checkoutPlan, setCheckoutPlan] = useState<string | null>(null);
  const [checkoutPrice, setCheckoutPrice] = useState("");
  const [toast, setToast] = useState(false);
  const [currentPlan, setCurrentPlan] = useState(user?.plan || "pro");

  const handleCheckout = () => {
    const newPlan = checkoutPlan === "Team" ? "team" : checkoutPlan === "Pro" ? "pro" : "free";
    setCurrentPlan(newPlan as "free" | "pro" | "team");
    updateUser({ plan: newPlan as "free" | "pro" | "team" });
    setCheckoutPlan(null);
    setToast(true);
    setTimeout(() => setToast(false), 3000);
  };

  const openCheckout = (plan: (typeof PLANS)[number]) => {
    setCheckoutPlan(plan.name);
    setCheckoutPrice(annual ? plan.priceAnnual : plan.price);
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />

      <main className="ml-64 flex-1 min-w-0 p-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Billing</h1>

        {/* Current Plan Banner */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-8">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">
                You&apos;re on the <span className="text-blue-600">Pro</span> plan
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                Next billing date: <span className="font-medium text-gray-700">Jan 10, 2027</span>
              </p>
              <p className="text-sm text-gray-500 mt-1">
                Payment method: <span className="font-medium text-gray-700">Visa ending in 4242</span>
              </p>
            </div>
            <div className="flex gap-3">
              <button className="px-4 py-2 text-sm font-medium rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors">
                Manage Subscription
              </button>
              <button className="px-4 py-2 text-sm font-medium rounded-lg border border-red-300 text-red-600 hover:bg-red-50 transition-colors">
                Cancel Plan
              </button>
            </div>
          </div>
        </div>

        {/* Plan Selection */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Plans</h2>
            <div className="flex items-center gap-3 text-sm">
              <span className={annual ? "text-gray-400" : "font-medium text-gray-900"}>Monthly</span>
              <button
                onClick={() => setAnnual(!annual)}
                className={`relative w-11 h-6 rounded-full transition-colors ${
                  annual ? "bg-blue-600" : "bg-gray-300"
                }`}
              >
                <span
                  className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${
                    annual ? "translate-x-5" : "translate-x-0"
                  }`}
                />
              </button>
              <span className={annual ? "font-medium text-gray-900" : "text-gray-400"}>
                Annual <span className="text-green-600 font-medium">(20% off)</span>
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {PLANS.map((plan) => {
              const planKey = plan.name.toLowerCase();
              const isCurrent = planKey === currentPlan;
              const isPro = plan.name === "Pro";
              return (
                <div
                  key={plan.name}
                  className={`bg-white rounded-xl border-2 p-6 flex flex-col ${
                    isCurrent ? "border-blue-500 shadow-lg" : "border-gray-200"
                  }`}
                >
                  {isCurrent && (
                    <span className="inline-block self-start text-xs font-semibold bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full mb-3">
                      Current Plan
                    </span>
                  )}
                  <h3 className="text-lg font-bold text-gray-900">{plan.name}</h3>
                  <p className="text-3xl font-bold text-gray-900 mt-2">
                    {annual ? plan.priceAnnual : plan.price}
                  </p>
                  {annual && plan.price !== "$0" && (
                    <p className="text-xs text-green-600 mt-1">Billed annually</p>
                  )}
                  <ul className="mt-4 mb-6 flex-1 space-y-2">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm text-gray-600">
                        <svg
                          className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <button
                    disabled={isCurrent}
                    onClick={() => !isCurrent && openCheckout(plan)}
                    className={`w-full py-2 rounded-lg text-sm font-medium transition-colors ${
                      isCurrent
                        ? "bg-gray-100 text-gray-400 cursor-default"
                        : isPro
                        ? "bg-blue-600 text-white hover:bg-blue-700"
                        : "bg-gray-900 text-white hover:bg-gray-800"
                    }`}
                  >
                    {isCurrent ? "Current Plan" : plan.cta}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Usage Dashboard */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Usage This Month</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Captures */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Captures</span>
                <span className="text-sm text-gray-500">127 / Unlimited</span>
              </div>
              <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-blue-500 rounded-full" style={{ width: "45%" }} />
              </div>
            </div>

            {/* Actions Executed */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Actions Executed</span>
                <span className="text-sm text-gray-500">89</span>
              </div>
              <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-green-500 rounded-full" style={{ width: "70%" }} />
              </div>
            </div>

            {/* Integrations */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Integrations</span>
                <span className="text-sm text-gray-500">3 / 10</span>
              </div>
              <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-purple-500 rounded-full" style={{ width: "30%" }} />
              </div>
            </div>
          </div>
        </div>

        {/* Invoice History */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Invoice History</h2>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200 text-left text-gray-500">
                <th className="pb-3 font-medium">Date</th>
                <th className="pb-3 font-medium">Amount</th>
                <th className="pb-3 font-medium">Plan</th>
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 font-medium text-right">Invoice</th>
              </tr>
            </thead>
            <tbody>
              {INVOICES.map((inv) => (
                <tr key={inv.date} className="border-b border-gray-100 last:border-0">
                  <td className="py-3 text-gray-900">{inv.date}</td>
                  <td className="py-3 text-gray-900">{inv.amount}</td>
                  <td className="py-3 text-gray-600">{inv.plan}</td>
                  <td className="py-3">
                    <span
                      className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${
                        inv.status === "Paid"
                          ? "bg-green-100 text-green-700"
                          : "bg-gray-100 text-gray-500"
                      }`}
                    >
                      {inv.status}
                    </span>
                  </td>
                  <td className="py-3 text-right">
                    {inv.status === "Paid" ? (
                      <button className="text-blue-600 hover:text-blue-800 font-medium">
                        Download PDF
                      </button>
                    ) : (
                      <span className="text-gray-400">--</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>

      {/* Checkout Modal */}
      {checkoutPlan && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">
                Upgrade to {checkoutPlan}
              </h3>
              <button
                onClick={() => setCheckoutPlan(null)}
                className="text-gray-400 hover:text-gray-600 text-xl leading-none"
              >
                &times;
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Card Number</label>
                <input
                  type="text"
                  defaultValue="4242 4242 4242 4242"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Expiry</label>
                  <input
                    type="text"
                    defaultValue="12/28"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">CVC</label>
                  <input
                    type="text"
                    defaultValue="123"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            </div>

            <button
              onClick={handleCheckout}
              className="mt-6 w-full py-2.5 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
            >
              Pay {checkoutPrice}
            </button>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-green-600 text-white px-5 py-3 rounded-lg shadow-lg text-sm font-medium animate-pulse">
          Payment successful!
        </div>
      )}
    </div>
  );
}
