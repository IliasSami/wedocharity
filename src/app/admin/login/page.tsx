"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Lock, RefreshCw, KeyRound, Mail, ArrowLeft, Shield, Eye, EyeOff, Sparkles } from "lucide-react";
import { startAuthentication } from "@simplewebauthn/browser";

export default function AdminLoginPage() {
  const [authMethod, setAuthMethod] = useState<"passkey" | "otp" | "backup">("passkey");
  const [step, setStep] = useState<1 | 2>(1); // For OTP flow
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [signature, setSignature] = useState("");
  const [backupKey, setBackupKey] = useState("");
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const router = useRouter();

  // Redirect if already logged in
  useEffect(() => {
    const sessionToken = sessionStorage.getItem("wdc_admin_auth");
    if (sessionToken) {
      router.push("/admin");
    }
  }, [router]);

  // Passkey login flow
  const handlePasskeySignIn = async () => {
    setLoading(true);
    setError("");
    setSuccessMsg("");
    const githubToken = localStorage.getItem("wdc_github_token") || "";

    try {
      // 1. Get authentication options from the server
      const optionsRes = await fetch("/api/admin/passkey/login/options");
      if (!optionsRes.ok) {
        const errData = await optionsRes.json().catch(() => ({}));
        throw new Error(errData.error || "No passkeys registered on the server yet. Please use Email OTP to login and configure a passkey.");
      }

      const options = await optionsRes.json();

      // 2. Perform browser authentication assertion
      const credential = await startAuthentication({
        optionsJSON: options
      });

      // 3. Verify assertion on server
      const verifyRes = await fetch("/api/admin/passkey/login/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          credential,
          githubToken
        })
      });

      const verifyData = await verifyRes.json();
      if (verifyRes.ok && verifyData.token) {
        sessionStorage.setItem("wdc_admin_auth", verifyData.token);
        setSuccessMsg("Biometric verification completed. Redirecting to admin console...");
        setTimeout(() => {
          router.push("/admin");
        }, 1000);
      } else {
        throw new Error(verifyData.error || "Verification failed on server.");
      }
    } catch (err: any) {
      console.error("Passkey authentication failed:", err);
      setError(err.message || "Passkey login failed or cancelled. Using fallback method.");
      setAuthMethod("otp"); // automatically fall back to OTP
    } finally {
      setLoading(false);
    }
  };

  // Backup key validation flow
  const handleVerifyBackupKey = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!backupKey.trim()) {
      setError("Please enter a valid backup key.");
      return;
    }

    setLoading(true);
    setError("");
    setSuccessMsg("");
    const githubToken = localStorage.getItem("wdc_github_token") || "";

    try {
      const res = await fetch("/api/admin/backup-key/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          key: backupKey.trim(),
          githubToken
        })
      });

      const data = await res.json();
      if (res.ok && data.token) {
        sessionStorage.setItem("wdc_admin_auth", data.token);
        setSuccessMsg("Backup key validated. Granting access...");
        setTimeout(() => {
          router.push("/admin");
        }, 1000);
      } else {
        setError(data.error || "Invalid backup security key.");
      }
    } catch (err) {
      console.error(err);
      setError("Failed connecting to security server.");
    } finally {
      setLoading(false);
    }
  };

  // OTP Email dispatch flow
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

  // OTP Verification flow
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
    <div className="min-h-screen bg-gray-50 dark:bg-black flex items-center justify-center px-4 font-sans transition-colors duration-200">
      <div className="w-full max-w-md bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-3xl p-8 md:p-10 shadow-xl space-y-6">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="bg-black text-white dark:bg-white dark:text-black p-3.5 rounded-2xl w-fit mx-auto shadow-md">
            <Lock className="h-6 w-6 animate-pulse" />
          </div>
          <h1 className="text-2xl font-black tracking-tight">Admin Desk Access</h1>
          <p className="text-xs text-gray-400">
            {authMethod === "passkey" && "Biometric cryptokey verification desk"}
            {authMethod === "otp" && (step === 1 ? "Email OTP dispatcher" : "Enter verification OTP")}
            {authMethod === "backup" && "Input one-time emergency backup key"}
          </p>
        </div>

        {/* Success / Error Banners */}
        {error && (
          <div className="p-3.5 bg-red-50 text-red-700 dark:bg-red-950/20 dark:text-red-400 text-xs font-bold rounded-xl text-center leading-relaxed border border-red-100 dark:border-red-950/40">
            ⚠️ {error}
          </div>
        )}
        {successMsg && (
          <div className="p-3.5 bg-green-50 text-green-700 dark:bg-green-950/20 dark:text-green-400 text-xs font-bold rounded-xl text-center leading-relaxed border border-green-100 dark:border-green-950/40">
            ✉️ {successMsg}
          </div>
        )}

        {/* Method Switcher Navigation */}
        <div className="grid grid-cols-3 bg-gray-50 dark:bg-zinc-950 p-1 rounded-xl border border-gray-200 dark:border-zinc-800">
          <button
            onClick={() => { setAuthMethod("passkey"); setError(""); }}
            className={`py-2 text-[10px] font-bold uppercase tracking-wider rounded-lg transition-all ${
              authMethod === "passkey"
                ? "bg-white dark:bg-zinc-800 shadow-sm text-black dark:text-white"
                : "text-gray-400 hover:text-gray-600"
            }`}
          >
            Passkey
          </button>
          <button
            onClick={() => { setAuthMethod("otp"); setError(""); }}
            className={`py-2 text-[10px] font-bold uppercase tracking-wider rounded-lg transition-all ${
              authMethod === "otp"
                ? "bg-white dark:bg-zinc-800 shadow-sm text-black dark:text-white"
                : "text-gray-400 hover:text-gray-600"
            }`}
          >
            Email OTP
          </button>
          <button
            onClick={() => { setAuthMethod("backup"); setError(""); }}
            className={`py-2 text-[10px] font-bold uppercase tracking-wider rounded-lg transition-all ${
              authMethod === "backup"
                ? "bg-white dark:bg-zinc-800 shadow-sm text-black dark:text-white"
                : "text-gray-400 hover:text-gray-600"
            }`}
          >
            Backup Key
          </button>
        </div>

        {/* AUTHENTICATION VIEWS */}

        {/* PASSKEY VIEW */}
        {authMethod === "passkey" && (
          <div className="space-y-6 pt-2">
            <div className="p-5 bg-gray-50 dark:bg-zinc-950 border border-gray-250/30 dark:border-zinc-850 rounded-2xl text-center space-y-4">
              <Sparkles className="h-8 w-8 text-amber-500 mx-auto" />
              <div>
                <h3 className="text-sm font-extrabold uppercase tracking-wide">TouchID / FaceID Login</h3>
                <p className="text-[10px] text-gray-400 mt-1 leading-relaxed">
                  Authenticate cryptographic signatures securely registered on this device.
                </p>
              </div>
            </div>
            
            <button
              onClick={handlePasskeySignIn}
              disabled={loading}
              className="w-full bg-black text-white dark:bg-white dark:text-black py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
            >
              {loading ? <RefreshCw className="h-4 w-4 animate-spin" /> : "Sign in with Passkey"}
            </button>
          </div>
        )}

        {/* BACKUP SECURITY KEY VIEW */}
        {authMethod === "backup" && (
          <form onSubmit={handleVerifyBackupKey} className="space-y-4 pt-2">
            <div className="space-y-2">
              <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400">Emergency Backup Key</label>
              <div className="relative">
                <KeyRound className="absolute left-4 top-3.5 h-4.5 w-4.5 text-gray-400" />
                <input
                  type="text"
                  required
                  value={backupKey}
                  onChange={(e) => setBackupKey(e.target.value)}
                  placeholder="e.g. WDC-xxxx-xxxx"
                  className="w-full pl-12 pr-4 py-3.5 text-sm rounded-xl border border-gray-200 dark:border-zinc-800 bg-transparent focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white transition-all font-mono uppercase tracking-widest text-center"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-black text-white dark:bg-white dark:text-black py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
            >
              {loading ? <RefreshCw className="h-4 w-4 animate-spin" /> : "Verify Backup Key"}
            </button>
            <p className="text-[9px] text-zinc-550 text-center leading-relaxed">
              Consumes one preconfigured offline backup security key (e.g. WDC-9F2B-4A7E).
            </p>
          </form>
        )}

        {/* EMAIL OTP VIEW */}
        {authMethod === "otp" && (
          <>
            {step === 1 ? (
              <form onSubmit={handleSendCode} className="space-y-4 pt-2">
                <div className="space-y-2">
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400">Registered Email</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-3.5 h-4.5 w-4.5 text-gray-400" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="ilias@wedocharity.com"
                      className="w-full pl-12 pr-4 py-3.5 text-sm rounded-xl border border-gray-200 dark:border-zinc-800 bg-transparent focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white transition-all"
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
            ) : (
              <form onSubmit={handleVerifyCode} className="space-y-4 pt-2">
                <div className="space-y-2">
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400">6-Digit Verification Code</label>
                  <div className="relative">
                    <KeyRound className="absolute left-4 top-3.5 h-4.5 w-4.5 text-gray-400" />
                    <input
                      type="text"
                      required
                      maxLength={6}
                      value={code}
                      onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
                      placeholder="e.g. 123456"
                      className="w-full pl-12 pr-4 py-3.5 text-sm rounded-xl border border-gray-200 dark:border-zinc-800 bg-transparent focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white transition-all font-mono tracking-widest text-center text-lg font-bold"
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
          </>
        )}

        <p className="text-center text-[9px] text-gray-400 font-mono">
          We Do Charity • Secure Administrator Panel
        </p>

      </div>
    </div>
  );
}
