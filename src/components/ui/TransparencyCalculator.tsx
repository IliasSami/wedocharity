"use client";

import { useState } from "react";
import { Percent } from "lucide-react";
import Link from "next/link";

export default function TransparencyCalculator() {
  const [amount, setAmount] = useState<number>(2000);

  const calculateImpact = (val: number) => {
    if (val < 1000) {
      return "Can purchase emergency dry food packages for 2 families, or cover rechargeable LED study bulbs for a classroom.";
    } else if (val < 3000) {
      return `Can fund a complete winter relief bundle (blankets + jackets) for 3 families, or monthly food support for a disabled individual.`;
    } else if (val < 10000) {
      return "Can fund structural backyard renovation materials for a local family, or secure school enrollment tuition fees for a child.";
    } else {
      return "Contributes to building a private sanitary toilet unit for an abandoned elderly couple, or funds comprehensive Madrasa bedding and study books.";
    }
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-900/40 border border-gray-200 dark:border-gray-800 rounded-3xl p-8 max-w-xl mx-auto shadow-xl">
      <h3 className="text-xl font-bold uppercase mb-4 flex items-center gap-2">
        <Percent className="h-5 w-5" /> Donation Impact Calculator
      </h3>
      <p className="text-sm text-gray-500 mb-6">
        See exactly where your funds are allocated. Drag the slider to adjust your contribution.
      </p>

      <div className="space-y-6">
        <div>
          <div className="flex justify-between font-bold text-lg mb-2">
            <span>Donation Amount</span>
            <span>৳{amount.toLocaleString()} BDT</span>
          </div>
          <input
            type="range"
            min="500"
            max="25000"
            step="500"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-black dark:accent-white"
          />
        </div>

        <div className="grid grid-cols-2 gap-4 border-t border-b border-gray-200 dark:border-gray-800 py-4 my-4">
          <div>
            <span className="text-xs uppercase tracking-wider font-semibold text-gray-400">Admin/Overhead Fees</span>
            <span className="text-xl font-extrabold text-red-500 block">0% (0 BDT)</span>
          </div>
          <div>
            <span className="text-xs uppercase tracking-wider font-semibold text-gray-400">Field Allocation</span>
            <span className="text-xl font-extrabold text-green-500 block">100% (৳{amount.toLocaleString()} BDT)</span>
          </div>
        </div>

        <div className="bg-white dark:bg-black/60 p-4 rounded-2xl border border-gray-100 dark:border-gray-900">
          <span className="text-xs uppercase tracking-wider font-bold text-gray-400 block mb-1">Direct Field Impact</span>
          <p className="text-sm text-gray-700 dark:text-gray-300 font-medium">
            {calculateImpact(amount)}
          </p>
        </div>

        <Link
          href="/donate"
          className="w-full bg-black text-white dark:bg-white dark:text-black py-3 rounded-xl font-bold text-center block text-sm hover:opacity-90 transition-opacity"
        >
          Donate ৳{amount.toLocaleString()} Now
        </Link>
      </div>
    </div>
  );
}
