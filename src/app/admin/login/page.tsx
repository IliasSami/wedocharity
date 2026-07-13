"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, RefreshCw, KeyRound, Mail, ArrowLeft } from "lucide-react";

export default function AdminLoginPage() {
  const [step, setStep] = useState<1 | 2>(1);
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [signature, setSignature] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const router = useRouter();

  const handleSendCode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim().toLowerCase() !== "ilias@wedocharity.com") {
      setError("Access denied. Only registered co-founder email is allowed.");
      return;
    }

    setLoading(true);
    setError("");
    setSuccessMsg("");

    try {
      const res = await fetch("/api/admin/otp/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim().toLowerCase() })
      });
      const data = await res.json();

      if (res.ok) {
        setSignature(data.signature);
        setSuccessMsg("Verification code dispatched to your email inbox.");
        setStep(2);
      } else {
        setError(data.error || "Failed sending verification code.");
      }
    } catch (err) {
      console.error(err);
      setError("Failed connecting to security server.");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyCode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim() || code.trim().length !== 6) {
      setError("Please enter a valid 6-digit OTP code.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/admin/otp/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          email: email.trim().toLowerCase(), 
          code: code.trim(),
          signature
        })
      });
      const data = await res.json();

      if (res.ok && data.token) {
        sessionStorage.setItem("wdc_admin_auth", data.token);
        router.push("/admin");
      } else {
        setError(data.error || "Invalid or expired verification code.");
      }
    } catch (err) {
      console.error(err);
      setError("Failed verification connecting to server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-black flex items-center justify-center px-4 font-sans">
      <div className="w-full max-w-md bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-3xl p-8 md:p-10 shadow-xl space-y-6">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="bg-black text-white dark:bg-white dark:text-black p-3.5 rounded-2xl w-fit mx-auto">
            <Lock className="h-6 w-6" />
          </div>
          <h1 className="text-2xl font-black tracking-tight">Admin Desk Access</h1>
          <p className="text-xs text-gray-400">
            {step === 1 
              ? "Enter registered co-founder email to request security key." 
              : "Enter the security code sent to your email."}
          </p>
        </div>

        {/* Success / Error Banners */}
        {error && (
          <div className="p-3.5 bg-red-50 text-red-700 dark:bg-red-950/20 dark:text-red-400 text-xs font-bold rounded-xl text-center leading-relaxed">
            ⚠️ {error}
          </div>
        )}
        {successMsg && (
          <div className="p-3.5 bg-green-50 text-green-700 dark:bg-green-950/20 dark:text-green-400 text-xs font-bold rounded-xl text-center leading-relaxed">
            ✉️ {successMsg}
          </div>
        )}

        {/* STEP 1: EMAIL REQUEST */}
        {step === 1 && (
          <form onSubmit={handleSendCode} className="space-y-4">
            <div className="space-y-2">
              <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-500">Registered Email</label>
              <div className="relative">
                <Mail className="absolute left-4 top-3.5 h-4.5 w-4.5 text-gray-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ilias@wedocharity.com"
                  className="w-full pl-12 pr-4 py-3 text-sm rounded-xl border border-gray-200 dark:border-zinc-800 bg-transparent focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white transition-all"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-black text-white dark:bg-white dark:text-black py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
            >
              {loading ? <RefreshCw className="h-4 w-4 animate-spin" /> : "Request Security Code"}
            </button>
          </form>
        )}

        {/* STEP 2: CODE VERIFICATION */}
        {step === 2 && (
          <form onSubmit={handleVerifyCode} className="space-y-4">
            <div className="space-y-2">
              <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-500">6-Digit Verification Code</label>
              <div className="relative">
                <KeyRound className="absolute left-4 top-3.5 h-4.5 w-4.5 text-gray-400" />
                <input
                  type="text"
                  required
                  maxLength={6}
                  value={code}
                  onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
                  placeholder="e.g. 123456"
                  className="w-full pl-12 pr-4 py-3 text-sm rounded-xl border border-gray-200 dark:border-zinc-800 bg-transparent focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white transition-all font-mono tracking-widest text-center text-lg"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-black text-white dark:bg-white dark:text-black py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
            >
              {loading ? <RefreshCw className="h-4 w-4 animate-spin" /> : "Verify & Login"}
            </button>

            <div className="flex justify-between items-center pt-2">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="text-[10px] font-bold uppercase text-gray-400 hover:text-black dark:hover:text-white flex items-center gap-1"
              >
                <ArrowLeft className="h-3 w-3" /> Back
              </button>
              <button
                type="button"
                onClick={handleSendCode}
                className="text-[10px] font-bold uppercase text-gray-400 hover:text-black dark:hover:text-white"
              >
                Resend code
              </button>
            </div>
          </form>
        )}

        <p className="text-center text-[9px] text-gray-400 font-mono">
          We Do Charity • secure OTP Administrator Panel
        </p>

      </div>
    </div>
  );
}
