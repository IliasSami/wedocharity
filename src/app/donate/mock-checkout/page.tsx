"use client";

import { useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { 
  ShieldCheck, ArrowRight, CheckCircle2, 
  Smartphone, Lock, RefreshCw, AlertCircle 
} from "lucide-react";

function MockCheckoutContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  
  const amountParam = searchParams.get("amount");
  const amount = amountParam ? Number(amountParam) : 1000;
  const projectId = searchParams.get("projectId") || "general";

  const [paymentMethod, setPaymentMethod] = useState<"bkash" | "nagad">("bkash");
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [walletNumber, setWalletNumber] = useState("");
  const [otp, setOtp] = useState("");
  const [pin, setPin] = useState("");
  const [loading, setLoading] = useState(false);
  const [trxId, setTrxId] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleWalletSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!walletNumber.match(/^01[3-9]\d{8}$/)) {
      setErrorMsg("Please enter a valid 11-digit Bangladeshi mobile number.");
      return;
    }
    setErrorMsg(null);
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep(2);
    }, 800);
  };

  const handleOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length < 4) {
      setErrorMsg("Please enter the verification code sent to your mobile.");
      return;
    }
    setErrorMsg(null);
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep(3);
    }, 600);
  };

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin.length < 4) {
      setErrorMsg("Please enter your wallet PIN.");
      return;
    }
    setErrorMsg(null);
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      const generatedTrxId = "WDC" + Math.random().toString(36).substring(2, 10).toUpperCase();
      setTrxId(generatedTrxId);
      setStep(4);
    }, 1800);
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-black flex flex-col justify-between font-sans">
      {/* Header Banner */}
      <header className="bg-white dark:bg-zinc-900 border-b border-gray-200 dark:border-zinc-800 py-4 px-4 shadow-sm">
        <div className="max-w-md mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 bg-green-500 rounded-full animate-ping" />
            <span className="text-xs font-bold uppercase tracking-wider text-gray-500">Secure Gateway</span>
          </div>
          <span className="text-xs font-mono font-bold text-gray-500">PipraPay v2.4</span>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white dark:bg-zinc-900 rounded-3xl border border-gray-200 dark:border-zinc-800 shadow-xl overflow-hidden transition-all duration-300">
          
          {/* Top Payment Info Header */}
          <div className="bg-gray-50 dark:bg-zinc-800/50 p-6 border-b border-gray-200 dark:border-zinc-800 flex justify-between items-center">
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Merchant</p>
              <h2 className="font-extrabold text-gray-800 dark:text-gray-100">We Do Charity</h2>
            </div>
            <div className="text-right">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Amount</p>
              <p className="font-mono font-black text-xl text-black dark:text-white">৳{amount.toLocaleString()}</p>
            </div>
          </div>

          {/* Checkout Steps */}
          <div className="p-6 md:p-8">
            {errorMsg && (
              <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/25 text-red-600 dark:text-red-400 text-xs font-medium">
                {errorMsg}
              </div>
            )}
            
            {/* Step 1: Wallet Input & Payment Selection */}
            {step === 1 && (
              <div className="space-y-6">
                <div className="space-y-3">
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-400">
                    Select Payment Operator
                  </label>
                  <div className="grid grid-cols-2 gap-4">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod("bkash")}
                      className={`p-4 rounded-2xl border-2 flex flex-col items-center gap-2 transition-all ${
                        paymentMethod === "bkash"
                          ? "border-pink-600 bg-pink-50/50 dark:bg-pink-950/10"
                          : "border-gray-200 dark:border-zinc-800 hover:border-gray-300"
                      }`}
                    >
                      <div className="h-8 w-16 relative">
                        <span className="font-black text-lg text-pink-600 flex items-center justify-center h-full">bKash</span>
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-pink-700">bKash Wallet</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPaymentMethod("nagad")}
                      className={`p-4 rounded-2xl border-2 flex flex-col items-center gap-2 transition-all ${
                        paymentMethod === "nagad"
                          ? "border-orange-600 bg-orange-50/50 dark:bg-orange-950/10"
                          : "border-gray-200 dark:border-zinc-800 hover:border-gray-300"
                      }`}
                    >
                      <div className="h-8 w-16 relative">
                        <span className="font-black text-lg text-orange-600 flex items-center justify-center h-full">Nagad</span>
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-orange-700">Nagad Account</span>
                    </button>
                  </div>
                </div>

                <form onSubmit={handleWalletSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-400">
                      Mobile Wallet Number
                    </label>
                    <div className="relative">
                      <Smartphone className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
                      <input
                        type="tel"
                        required
                        value={walletNumber}
                        onChange={(e) => setWalletNumber(e.target.value)}
                        placeholder="e.g. 01712345678"
                        maxLength={11}
                        className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-gray-200 dark:border-zinc-800 bg-transparent focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white font-mono text-sm tracking-widest"
                      />
                    </div>
                  </div>

                  <div className="flex gap-2 p-3 bg-blue-50/50 dark:bg-blue-950/10 border border-blue-100 dark:border-blue-950/20 rounded-xl text-[11px] leading-relaxed text-blue-800 dark:text-blue-400">
                    <ShieldCheck className="h-4 w-4 shrink-0 mt-0.5 text-blue-600" />
                    <p>This is a secure mock simulation interface for development. No money will be deducted from your account.</p>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-black text-white dark:bg-white dark:text-black py-4 rounded-xl font-bold text-xs uppercase tracking-wider hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                  >
                    {loading ? <RefreshCw className="h-4 w-4 animate-spin" /> : <>Next <ArrowRight className="h-4 w-4" /></>}
                  </button>
                </form>
              </div>
            )}

            {/* Step 2: OTP verification */}
            {step === 2 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="font-extrabold text-lg mb-2">Verification Code</h3>
                  <p className="text-xs text-gray-500">
                    A mock 6-digit OTP code has been simulated for number <span className="font-bold text-black dark:text-white font-mono">{walletNumber}</span>.
                  </p>
                </div>

                <form onSubmit={handleOtpSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-400">
                      Enter Verification Code (OTP)
                    </label>
                    <input
                      type="text"
                      required
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      placeholder="123456"
                      maxLength={6}
                      className="w-full text-center py-3.5 rounded-xl border border-gray-200 dark:border-zinc-800 bg-transparent focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white font-mono text-lg tracking-widest font-black"
                    />
                  </div>

                  <div className="flex gap-2 justify-between items-center text-xs text-gray-400">
                    <span>Didn't receive code?</span>
                    <button type="button" className="font-bold text-black dark:text-white underline hover:opacity-80">Resend (Mock)</button>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-black text-white dark:bg-white dark:text-black py-4 rounded-xl font-bold text-xs uppercase tracking-wider hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                  >
                    {loading ? <RefreshCw className="h-4 w-4 animate-spin" /> : "Verify Code"}
                  </button>
                </form>
              </div>
            )}

            {/* Step 3: Wallet PIN confirmation */}
            {step === 3 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="font-extrabold text-lg mb-2">Confirm PIN</h3>
                  <p className="text-xs text-gray-500">
                    Enter your {paymentMethod === "bkash" ? "bKash" : "Nagad"} wallet security PIN.
                  </p>
                </div>

                <form onSubmit={handlePinSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-400">
                      Security PIN
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
                      <input
                        type="password"
                        required
                        value={pin}
                        onChange={(e) => setPin(e.target.value)}
                        placeholder="•••••"
                        maxLength={5}
                        className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-gray-200 dark:border-zinc-800 bg-transparent focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white font-mono text-lg tracking-widest"
                      />
                    </div>
                  </div>

                  <div className="flex gap-2 p-3 bg-amber-50/50 dark:bg-amber-950/10 border border-amber-100 dark:border-amber-950/20 rounded-xl text-[11px] leading-relaxed text-amber-800 dark:text-amber-400">
                    <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-amber-600" />
                    <p>Rest assured, your PIN is strictly processed locally and not saved or transmitted to any server.</p>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-black text-white dark:bg-white dark:text-black py-4 rounded-xl font-bold text-xs uppercase tracking-wider hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                  >
                    {loading ? <RefreshCw className="h-4 w-4 animate-spin" /> : "Confirm & Pay"}
                  </button>
                </form>
              </div>
            )}

            {/* Step 4: Success View */}
            {step === 4 && (
              <div className="text-center space-y-6 py-4 animate-fade-in">
                <CheckCircle2 className="h-16 w-16 text-green-500 mx-auto animate-bounce" />
                
                <div className="space-y-2">
                  <h3 className="font-extrabold text-xl">Payment Completed</h3>
                  <p className="text-xs text-gray-500">
                    Your mock transaction has been executed successfully.
                  </p>
                </div>

                <div className="bg-gray-50 dark:bg-zinc-800/50 p-4 rounded-2xl space-y-2 text-left text-xs border border-gray-200 dark:border-zinc-800 font-mono">
                  <div className="flex justify-between"><span className="text-gray-400">TrxID:</span><span className="font-bold">{trxId}</span></div>
                  <div className="flex justify-between"><span className="text-gray-400">Operator:</span><span className="font-bold uppercase">{paymentMethod}</span></div>
                  <div className="flex justify-between"><span className="text-gray-400">Number:</span><span className="font-bold">{walletNumber}</span></div>
                </div>

                <button
                  onClick={() => router.push(`/donate/success?amount=${amount}&trxId=${trxId}&projectId=${projectId}`)}
                  className="w-full bg-black text-white dark:bg-white dark:text-black py-4 rounded-xl font-bold text-xs uppercase tracking-wider hover:opacity-90 transition-opacity"
                >
                  Return to We Do Charity
                </button>
              </div>
            )}

          </div>
        </div>
      </main>

      {/* Footer Disclaimer */}
      <footer className="py-4 text-center text-[10px] text-gray-400 uppercase tracking-widest border-t border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
        PCI-DSS Compliant Gateway • PipraPay Sandbox
      </footer>
    </div>
  );
}

export default function MockCheckoutPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-100 dark:bg-black flex items-center justify-center">
        <RefreshCw className="h-8 w-8 animate-spin text-gray-500" />
      </div>
    }>
      <MockCheckoutContent />
    </Suspense>
  );
}
