"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login, user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (user) {
      router.push(user.onboarded ? "/dashboard" : "/onboarding");
    }
  }, [user, router]);

  if (user) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (login(email, password)) {
      router.push("/onboarding");
    } else {
      setError("Invalid credentials. Use demo@whisperflow.ai / whisper123");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900"><span className="text-blue-600">Whisper</span>Flow</h1>
          <p className="text-gray-600 mt-2">Voice that does things, not just types things.</p>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Sign in</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="demo@whisperflow.ai" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="whisper123" />
            </div>
            {error && <p className="text-sm text-red-600">{error}</p>}
            <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors">Sign in</button>
          </form>
          <div className="mt-6 space-y-2">
            <button className="w-full flex items-center justify-center gap-2 border border-gray-300 py-2 rounded-lg text-sm text-gray-700 hover:bg-gray-50">Continue with Google</button>
            <button className="w-full flex items-center justify-center gap-2 border border-gray-300 py-2 rounded-lg text-sm text-gray-700 hover:bg-gray-50">Continue with Microsoft</button>
          </div>
          <div className="mt-6 p-3 bg-blue-50 rounded-lg text-sm text-blue-800"><strong>Demo credentials:</strong> demo@whisperflow.ai / whisper123</div>
        </div>
      </div>
    </div>
  );
}
