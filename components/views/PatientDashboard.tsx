"use client";

import { useState } from "react";
import {
  Cross,
  Clock,
  CheckCircle,
  Loader2,
  FileText,
  Mic,
  User,
  ArrowLeft,
  RefreshCw,
  Bell,
  ChevronRight,
  Heart,
  Stethoscope,
  AlertCircle,
} from "lucide-react";
import type { ViewType } from "@/app/page";

interface Props {
  navigate: (view: ViewType) => void;
}

type QueueStatus = "waiting" | "in-progress" | "done";

const UPLOADED_DOCS = [
  { name: "Prescription_Dr_Sharma.pdf", type: "Prescription", color: "bg-blue-50 text-blue-600" },
  { name: "Blood_Test_Report.pdf", type: "Lab Report", color: "bg-purple-50 text-purple-600" },
];

const SYMPTOMS_SUBMITTED = ["Fever", "Headache", "Body pain", "Cough"];

const statusConfig: Record<QueueStatus, { label: string; color: string; bg: string; icon: typeof Clock }> = {
  waiting: {
    label: "Waiting",
    color: "text-amber-600",
    bg: "bg-amber-50 border-amber-200",
    icon: Clock,
  },
  "in-progress": {
    label: "In Progress",
    color: "text-blue-600",
    bg: "bg-blue-50 border-blue-200",
    icon: Stethoscope,
  },
  done: {
    label: "Consultation Done",
    color: "text-emerald-600",
    bg: "bg-emerald-50 border-emerald-200",
    icon: CheckCircle,
  },
};

export default function PatientDashboard({ navigate }: Props) {
  const [status, setStatus] = useState<QueueStatus>("waiting");
  const [refreshing, setRefreshing] = useState(false);

  const tokenNumber = 1024;
  const queuePosition = 3;
  const estimatedWait = 18; // minutes

  const StatusIcon = statusConfig[status].icon;

  const simulateRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
      // Cycle through statuses for demo
      setStatus((prev) =>
        prev === "waiting" ? "in-progress" : prev === "in-progress" ? "done" : "waiting"
      );
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
      {/* Top bar */}
      <div className="bg-white border-b border-[#E2E8F0] px-4 sm:px-6 py-3 flex items-center justify-between">
        <button
          onClick={() => navigate("landing")}
          className="flex items-center gap-1.5 text-[#64748B] hover:text-[#0F172A] transition-colors text-sm font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="hidden sm:inline">Home</span>
        </button>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-gradient-to-br from-teal-400 to-blue-600 rounded-md flex items-center justify-center">
            <Cross className="w-3 h-3 text-white" strokeWidth={3} />
          </div>
          <span className="font-bold text-[#0F172A] text-sm">MediKiosk</span>
        </div>
        <button className="relative p-2 rounded-xl hover:bg-[#F1F5F9] transition-colors">
          <Bell className="w-5 h-5 text-[#64748B]" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
        </button>
      </div>

      {/* Main content */}
      <div className="flex-1 px-4 sm:px-6 py-6 max-w-2xl mx-auto w-full">
        {/* Greeting */}
        <div className="mb-6 animate-fade-in">
          <div className="flex items-center gap-2 mb-1">
            <User className="w-4 h-4 text-[#64748B]" />
            <span className="text-sm text-[#64748B]">Check-in complete</span>
          </div>
          <h1 className="text-2xl font-bold text-[#0F172A]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Your Queue Status
          </h1>
        </div>

        {/* Token card — hero */}
        <div className="relative bg-gradient-to-br from-[#2563EB] to-[#1d4ed8] rounded-3xl p-6 mb-6 shadow-xl shadow-blue-200 overflow-hidden animate-slide-up">
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/4" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/4" />

          <div className="relative z-10">
            <div className="flex items-start justify-between mb-6">
              <div>
                <p className="text-blue-200 text-xs font-semibold uppercase tracking-wider mb-1">Your Token Number</p>
                <p className="text-white font-black text-6xl leading-none">#{tokenNumber}</p>
              </div>
              <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full border ${statusConfig[status].bg} ${statusConfig[status].color} text-xs font-bold`}>
                <StatusIcon className="w-3.5 h-3.5" />
                {statusConfig[status].label}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="bg-white/10 rounded-2xl p-3 text-center">
                <p className="text-blue-200 text-[10px] font-semibold uppercase tracking-wider mb-1">Queue</p>
                <p className="text-white font-bold text-xl">{status === "done" ? "—" : queuePosition}</p>
                <p className="text-blue-200 text-[10px]">ahead</p>
              </div>
              <div className="bg-white/10 rounded-2xl p-3 text-center">
                <p className="text-blue-200 text-[10px] font-semibold uppercase tracking-wider mb-1">Wait</p>
                <p className="text-white font-bold text-xl">{status === "done" ? "0" : estimatedWait}</p>
                <p className="text-blue-200 text-[10px]">mins</p>
              </div>
              <div className="bg-white/10 rounded-2xl p-3 text-center">
                <p className="text-blue-200 text-[10px] font-semibold uppercase tracking-wider mb-1">Room</p>
                <p className="text-white font-bold text-xl">OPD-3</p>
                <p className="text-blue-200 text-[10px]">floor 1</p>
              </div>
            </div>
          </div>
        </div>

        {/* Status timeline */}
        <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 mb-5 shadow-sm">
          <h2 className="font-bold text-sm text-[#0F172A] mb-4">Consultation Progress</h2>
          <div className="space-y-0">
            {[
              { key: "waiting", label: "Checked In", desc: "Your information has been submitted", time: "10:24 AM" },
              { key: "in-progress", label: "Doctor Reviewing", desc: "Your SOAP note is being reviewed", time: status !== "waiting" ? "10:41 AM" : null },
              { key: "done", label: "Consultation Complete", desc: "Please collect prescription from counter", time: status === "done" ? "11:02 AM" : null },
            ].map((s, i, arr) => {
              const isActive = s.key === status;
              const isDone =
                (s.key === "waiting" && (status === "in-progress" || status === "done")) ||
                (s.key === "in-progress" && status === "done");
              const isPending = !isActive && !isDone;

              return (
                <div key={s.key} className="flex gap-4">
                  {/* Timeline spine */}
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                        isDone
                          ? "bg-emerald-500"
                          : isActive
                          ? "bg-[#2563EB]"
                          : "bg-[#F1F5F9] border-2 border-[#E2E8F0]"
                      }`}
                    >
                      {isDone ? (
                        <CheckCircle className="w-4 h-4 text-white" />
                      ) : isActive ? (
                        <Loader2 className="w-4 h-4 text-white animate-spin" />
                      ) : (
                        <div className="w-2 h-2 rounded-full bg-[#CBD5E1]" />
                      )}
                    </div>
                    {i < arr.length - 1 && (
                      <div className={`w-0.5 h-8 my-1 ${isDone ? "bg-emerald-300" : "bg-[#E2E8F0]"}`} />
                    )}
                  </div>
                  {/* Content */}
                  <div className="pb-6">
                    <div className="flex items-center gap-2">
                      <p className={`font-semibold text-sm ${isPending ? "text-[#94A3B8]" : "text-[#0F172A]"}`}>
                        {s.label}
                      </p>
                      {s.time && (
                        <span className="text-[10px] text-[#94A3B8]">{s.time}</span>
                      )}
                    </div>
                    <p className={`text-xs mt-0.5 ${isPending ? "text-[#CBD5E1]" : "text-[#64748B]"}`}>
                      {s.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Symptoms submitted */}
        <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 mb-5 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-bold text-sm text-[#0F172A] flex items-center gap-2">
              <Mic className="w-4 h-4 text-[#2563EB]" /> Submitted Symptoms
            </h2>
            <span className="text-[10px] bg-blue-50 text-blue-600 border border-blue-200 px-2 py-0.5 rounded-full font-medium">
              AI processing
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {SYMPTOMS_SUBMITTED.map((s) => (
              <span key={s} className="bg-blue-50 text-blue-700 text-xs font-medium px-3 py-1.5 rounded-full border border-blue-200">
                {s}
              </span>
            ))}
          </div>
          <div className="mt-3 flex items-center gap-2 text-[10px] text-[#64748B]">
            <Heart className="w-3 h-3 text-red-400" />
            Voice transcript captured in Hindi — translated and structured
          </div>
        </div>

        {/* Uploaded documents */}
        <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 mb-5 shadow-sm">
          <h2 className="font-bold text-sm text-[#0F172A] mb-3 flex items-center gap-2">
            <FileText className="w-4 h-4 text-purple-600" /> Uploaded Documents
          </h2>
          {UPLOADED_DOCS.length > 0 ? (
            <div className="space-y-2">
              {UPLOADED_DOCS.map((doc) => (
                <div key={doc.name} className="flex items-center gap-3 bg-[#F8FAFC] rounded-xl p-3 border border-[#E2E8F0]">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${doc.color.split(" ")[0]}`}>
                    <FileText className={`w-4 h-4 ${doc.color.split(" ")[1]}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-[#0F172A] truncate">{doc.name}</p>
                    <p className="text-[10px] text-[#64748B]">{doc.type}</p>
                  </div>
                  <div className="flex items-center gap-1 text-emerald-600 text-[10px] font-medium">
                    <CheckCircle className="w-3 h-3" /> OCR done
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-[#94A3B8]">No documents uploaded</p>
          )}
        </div>

        {/* Important notice */}
        <div className="flex items-start gap-3 bg-amber-50 border border-amber-200 rounded-2xl p-4 mb-6">
          <AlertCircle className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-semibold text-amber-700 mb-0.5">Please remain in the waiting area</p>
            <p className="text-xs text-amber-600">You will be called by name when it's your turn. Keep your token slip handy.</p>
          </div>
        </div>

        {/* Refresh button */}
        <button
          onClick={simulateRefresh}
          disabled={refreshing}
          className="w-full flex items-center justify-center gap-2 bg-white border-2 border-[#E2E8F0] hover:border-[#2563EB] hover:text-[#2563EB] text-[#64748B] font-semibold py-3.5 rounded-2xl transition-all active:scale-[0.98] mb-3"
        >
          <RefreshCw className={`w-4 h-4 ${refreshing ? "animate-spin" : ""}`} />
          {refreshing ? "Refreshing..." : "Refresh Status"} (tap to demo next state)
        </button>

        <button
          onClick={() => navigate("landing")}
          className="w-full flex items-center justify-center gap-2 text-[#64748B] text-sm font-medium py-3 hover:text-[#0F172A] transition-colors"
        >
          Return to Home
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
