"use client";

import { useState } from "react";
import { Heart } from "lucide-react";

export default function DonatePage() {
  const [amount, setAmount] = useState<number | "">("");
  const [loading, setLoading] = useState(false);

  const handleDonate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || amount <= 0) return;

    setLoading(true);
    try {
      const res = await fetch("/api/piprapay/create-charge", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount }),
      });
      const data = await res.json();
      
      if (data.paymentUrl) {
        window.location.href = data.paymentUrl;
      } else {
        alert("Failed to initiate payment. Please try again.");
      }
    } catch (error) {
      console.error(error);
      alert("An error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-16 max-w-3xl">
      <div className="text-center mb-12">
        <Heart className="h-16 w-16 mx-auto mb-6 text-black dark:text-white" />
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tighter mb-4">
          Support Community Impact
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          Support our ongoing projects. 100% of your donation goes directly to the beneficiaries. We do not take any overhead costs.
        </p>
      </div>

      <div className="bg-white dark:bg-black border border-gray-200 dark:border-gray-800 rounded-3xl p-8 shadow-xl">
        <form onSubmit={handleDonate} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-2">
              Select or Enter Amount (BDT)
            </label>
            <div className="grid grid-cols-3 gap-4 mb-4">
              {[500, 1000, 5000].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setAmount(preset)}
                  className={`py-3 rounded-xl border font-bold transition-colors ${
                    amount === preset
                      ? "border-black bg-black text-white dark:border-white dark:bg-white dark:text-black"
                      : "border-gray-200 dark:border-gray-800 hover:border-black dark:hover:border-white"
                  }`}
                >
                  ৳{preset}
                </button>
              ))}
            </div>
            <input
              type="number"
              min="10"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              placeholder="Custom Amount"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-800 bg-transparent focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading || !amount}
            className="w-full bg-black text-white dark:bg-white dark:text-black py-4 rounded-xl font-bold text-lg hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center justify-center"
          >
            {loading ? "Processing..." : "Donate via bKash / Nagad"}
          </button>
        </form>
        
        <p className="text-center text-sm text-gray-500 mt-6">
          Secure payments powered by PipraPay. Zero transaction fees.
        </p>
      </div>
    </div>
  );
}
