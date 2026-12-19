"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle, ArrowRight, Heart, Clipboard } from "lucide-react";
import Link from "next/link";
import { Project } from "@/types/project";

interface DonationRecord {
  trxId: string;
}

function SuccessContent({ projects }: { projects: Project[] }) {
  const searchParams = useSearchParams();
  const amountParam = searchParams.get("amount");
  const projectId = searchParams.get("projectId") || "general";
  const [trxId] = useState(() => searchParams.get("trxId") || "WDC" + Math.random().toString(36).substring(2, 10).toUpperCase());
  const amount = amountParam ? Number(amountParam) : 1000;

  useEffect(() => {
    if (!amount || !trxId) return;

    // Load and append contribution details to local storage
    const stored = localStorage.getItem("wdc_donations");
    let currentList = [];
    if (stored) {
      try {
        currentList = JSON.parse(stored);
      } catch (e) {
        console.error("Local storage parsing failed:", e);
      }
    }

    const alreadyRegistered = currentList.some((item: DonationRecord) => item.trxId === trxId);
    if (!alreadyRegistered) {
      const targetProj = projects.find(p => p.id === projectId);
      currentList.push({
        trxId,
        amount,
        projectId,
        projectName: targetProj ? targetProj.name : "General Support Fund",
        timestamp: new Date().toISOString()
      });
      localStorage.setItem("wdc_donations", JSON.stringify(currentList));
    }
  }, [amount, trxId, projectId, projects]);

  const [copied, setCopied] = useState(false);

  const copyTrxId = () => {
    navigator.clipboard.writeText(trxId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-black flex items-center justify-center px-4 py-16 font-sans">
      <div className="w-full max-w-xl text-center space-y-8 animate-fade-in">
        
        {/* Animated Badge */}
        <div className="relative inline-block">
          <div className="absolute inset-0 bg-green-500/20 rounded-full blur-xl animate-pulse" />
          <CheckCircle className="relative z-10 h-20 w-20 text-green-500 mx-auto" />
        </div>

        {/* Header Titles */}
        <div className="space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-50 text-green-700 dark:bg-green-950/20 dark:text-green-400 text-xs font-bold uppercase tracking-wider">
            Verified Receipt
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">
            Thank You for Your Generosity!
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-sm max-w-md mx-auto">
            Your payment was processed successfully. 100% of these funds will be deployed directly for materials in our ongoing campaigns.
          </p>
        </div>

        {/* Transaction Slip card */}
        <div className="bg-gray-50 dark:bg-zinc-900/40 border border-gray-200 dark:border-zinc-800 rounded-3xl p-8 space-y-4 text-left max-w-md mx-auto shadow-sm">
          <div className="flex justify-between items-center border-b pb-4 border-gray-200 dark:border-zinc-800">
            <span className="text-xs font-bold uppercase tracking-wider text-gray-400">Total Contribution</span>
            <span className="font-mono font-black text-2xl text-green-600 dark:text-green-400">৳{amount.toLocaleString()} BDT</span>
          </div>

          <div className="space-y-3 pt-2 text-xs">
            <div className="flex justify-between items-center">
              <span className="text-gray-400">Transaction ID:</span>
              <div className="flex items-center gap-2 font-mono font-bold text-gray-800 dark:text-gray-200">
                <span>{trxId}</span>
                <button onClick={copyTrxId} className="text-gray-400 hover:text-black dark:hover:text-white inline-flex items-center gap-1" title="Copy TrxID">
                  <Clipboard className="h-3.5 w-3.5" />
                  {copied && <span className="text-[10px] text-emerald-500">Copied</span>}
                </button>
              </div>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-400">Audit Status:</span>
              <span className="font-bold text-green-600 dark:text-green-400 flex items-center gap-1">
                <span className="h-1.5 w-1.5 bg-green-500 rounded-full" /> Pending Ledger Entry
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-400">Overhead Fee:</span>
              <span className="font-mono font-bold text-gray-800 dark:text-gray-200">0% (Zero)</span>
            </div>
          </div>
        </div>

        {/* Action Button Grid */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
          <Link 
            href="/dashboard"
            className="flex-1 bg-black text-white dark:bg-white dark:text-black py-3.5 px-6 rounded-2xl font-bold text-xs uppercase tracking-wider hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
          >
            Audit Transparency Ledger <ArrowRight className="h-4 w-4" />
          </Link>
          <Link 
            href="/projects"
            className="flex-1 bg-gray-100 text-gray-800 hover:bg-gray-200 dark:bg-zinc-800 dark:text-gray-200 dark:hover:bg-zinc-700 py-3.5 px-6 rounded-2xl font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center"
          >
            Back to Projects
          </Link>
        </div>

        {/* Social Share Callout */}
        <p className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold flex items-center justify-center gap-2">
          <Heart className="h-3.5 w-3.5 text-red-500" /> Powered by We Do Charity
        </p>

      </div>
    </div>
  );
}

export default function SuccessClient({ projects }: { projects: Project[] }) {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-white dark:bg-black flex items-center justify-center">
        <Heart className="h-8 w-8 animate-ping text-gray-500" />
      </div>
    }>
      <SuccessContent projects={projects} />
    </Suspense>
  );
}
