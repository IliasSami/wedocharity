"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, RefreshCw, KeyRound } from "lucide-react";

export default function AdminLoginPage() {
  const [passphrase, setPassphrase] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    // Verify passphrase on client side or save in sessionStorage
    const expected = process.env.NEXT_PUBLIC_ADMIN_PASSPHRASE || "admin123";

    setTimeout(() => {
      if (passphrase === expected) {
        sessionStorage.setItem("wdc_admin_auth", passphrase);
        router.push("/admin");
      } else {
        setError("Invalid secure passphrase. Please try again.");
        setLoading(false);
      }
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-black flex items-center justify-center px-4 font-sans">
      <div className="w-full max-w-md bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-3xl p-8 md:p-10 shadow-xl space-y-6">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="bg-black text-white dark:bg-white dark:text-black p-3.5 rounded-2xl w-fit mx-auto">
            <Lock className="h-6 w-6" />
          </div>
          <h1 className="text-2xl font-black tracking-tight">Admin Desk Login</h1>
          <p className="text-xs text-gray-400">Enter secure co-founder passphrase to audit transactions.</p>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-2">
            <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-500">Secure Passphrase</label>
            <div className="relative">
              <KeyRound className="absolute left-4 top-3.5 h-4.5 w-4.5 text-gray-400" />
              <input
                type="password"
                required
                value={passphrase}
                onChange={(e) => setPassphrase(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-12 pr-4 py-3 text-sm rounded-xl border border-gray-200 dark:border-zinc-800 bg-transparent focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white transition-all font-mono"
              />
            </div>
          </div>

          {error && (
            <p className="text-xs text-red-600 dark:text-red-400 font-medium text-center">
              ⚠️ {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-black text-white dark:bg-white dark:text-black py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
          >
            {loading ? <RefreshCw className="h-4 w-4 animate-spin" /> : "Authenticate"}
          </button>
        </form>

        <p className="text-center text-[9px] text-gray-400 font-mono">
          We Do Charity • Secure Sandbox Admin Panel
        </p>

      </div>
    </div>
  );
}
