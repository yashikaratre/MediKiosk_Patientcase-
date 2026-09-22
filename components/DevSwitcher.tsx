"use client";

import { useState } from "react";
import { Monitor, ChevronUp, ChevronDown, X } from "lucide-react";
import type { ViewType } from "@/app/page";

const VIEWS: { id: ViewType; label: string; emoji: string }[] = [
  { id: "landing", label: "Landing Page", emoji: "🏠" },
  { id: "login", label: "Login / Auth", emoji: "🔐" },
  { id: "patient-kiosk", label: "Patient Kiosk", emoji: "🏥" },
  { id: "patient-dashboard", label: "Patient Dashboard", emoji: "👤" },
  { id: "doctor-dashboard", label: "Doctor Dashboard", emoji: "👨‍⚕️" },
];

interface DevSwitcherProps {
  currentView: ViewType;
  navigate: (view: ViewType) => void;
}

export default function DevSwitcher({ currentView, navigate }: DevSwitcherProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-4 right-4 z-[9999] flex flex-col items-end gap-2">
      {open && (
        <div className="bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-3 w-52 animate-fade-in">
          <div className="flex items-center justify-between mb-3 px-1">
            <div className="flex items-center gap-2">
              <Monitor className="w-3.5 h-3.5 text-teal-400" />
              <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                Dev Switcher
              </span>
            </div>
            <button onClick={() => setOpen(false)} className="text-slate-400 hover:text-white">
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="space-y-1">
            {VIEWS.map((v) => (
              <button
                key={v.id}
                onClick={() => { navigate(v.id); setOpen(false); }}
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all ${
                  currentView === v.id
                    ? "bg-blue-600 text-white font-semibold"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`}
              >
                <span>{v.emoji}</span>
                <span>{v.label}</span>
                {currentView === v.id && (
                  <span className="ml-auto w-1.5 h-1.5 bg-white rounded-full" />
                )}
              </button>
            ))}
          </div>
          <div className="mt-3 pt-2.5 border-t border-slate-700">
            <p className="text-[10px] text-slate-500 text-center">SIH 2026 · PS 26047</p>
          </div>
        </div>
      )}
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white rounded-xl px-3 py-2 shadow-xl text-xs font-medium transition-all hover:scale-105 active:scale-95"
        title="Dev View Switcher"
      >
        <Monitor className="w-3.5 h-3.5 text-teal-400" />
        <span className="hidden sm:inline">Views</span>
        {open ? (
          <ChevronDown className="w-3 h-3 text-slate-400" />
        ) : (
          <ChevronUp className="w-3 h-3 text-slate-400" />
        )}
      </button>
    </div>
  );
}
