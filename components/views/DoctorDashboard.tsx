"use client";

import { useState } from "react";
import {
  Cross,
  Stethoscope,
  Users,
  AlertTriangle,
  CheckCircle,
  Clock,
  FileText,
  ChevronRight,
  LogOut,
  Bell,
  Search,
  Activity,
  Pill,
  TestTube,
  ClipboardList,
  Send,
  Star,
  ArrowUpRight,
  Mic,
  Eye,
  Heart,
  Brain,
  Wind,
} from "lucide-react";
import type { ViewType } from "@/app/page";

interface Props {
  navigate: (view: ViewType) => void;
}

interface Patient {
  id: string;
  token: string;
  name: string;
  age: number;
  gender: string;
  language: string;
  symptoms: string[];
  urgency: "normal" | "high" | "critical";
  waitTime: string;
  hasDocuments: boolean;
  status: "waiting" | "in-progress" | "done";
}

const PATIENTS: Patient[] = [
  {
    id: "p1",
    token: "#1022",
    name: "Ramesh Kumar",
    age: 58,
    gender: "Male",
    language: "Hindi",
    symptoms: ["Chest pain", "Shortness of breath", "Dizziness"],
    urgency: "critical",
    waitTime: "Now",
    hasDocuments: true,
    status: "in-progress",
  },
  {
    id: "p2",
    token: "#1023",
    name: "Priya Sharma",
    age: 34,
    gender: "Female",
    language: "Hindi",
    symptoms: ["Fever", "Headache", "Body pain", "Cough"],
    urgency: "normal",
    waitTime: "12 min",
    hasDocuments: true,
    status: "waiting",
  },
  {
    id: "p3",
    token: "#1024",
    name: "Anitha Reddy",
    age: 62,
    gender: "Female",
    language: "Telugu",
    symptoms: ["Joint pain", "Swelling", "Fatigue"],
    urgency: "high",
    waitTime: "20 min",
    hasDocuments: false,
    status: "waiting",
  },
  {
    id: "p4",
    token: "#1025",
    name: "Mohammed Faiz",
    age: 28,
    gender: "Male",
    language: "Urdu",
    symptoms: ["Stomach pain", "Nausea", "Diarrhea"],
    urgency: "normal",
    waitTime: "30 min",
    hasDocuments: false,
    status: "waiting",
  },
  {
    id: "p5",
    token: "#1021",
    name: "Sunita Patel",
    age: 45,
    gender: "Female",
    language: "Gujarati",
    symptoms: ["Diabetes follow-up", "Blood sugar high"],
    urgency: "normal",
    waitTime: "Done",
    hasDocuments: true,
    status: "done",
  },
];

const urgencyConfig = {
  normal: { label: "Normal", dot: "bg-emerald-400", badge: "bg-emerald-50 text-emerald-700 border-emerald-200" },
  high: { label: "High", dot: "bg-amber-400", badge: "bg-amber-50 text-amber-700 border-amber-200" },
  critical: { label: "Critical", dot: "bg-red-500 animate-pulse", badge: "bg-red-50 text-red-700 border-red-200" },
};

// Demo SOAP note for selected patient
const SOAP_NOTE = {
  subjective: {
    chiefComplaint: "Chest pain and shortness of breath since 3 hours",
    hpi: "58-year-old male presents with acute onset chest pain radiating to left arm, associated with profuse sweating and dizziness. Pain severity 8/10. No prior episodes.",
    history: "Known hypertensive on Amlodipine 5mg. Smoker for 30 years (1 pack/day). Father died of MI at age 62.",
    allergies: "No known drug allergies",
    medications: ["Amlodipine 5mg OD", "Aspirin 75mg OD (self-administered)"],
  },
  objective: {
    vitals: { bp: "162/94 mmHg", pulse: "98 bpm", spo2: "94%", temp: "37.1°C", rr: "22/min" },
    keyFindings: ["Diaphoretic appearance", "Mild pallor", "No JVD", "Heart sounds: S1S2 heard, no murmur"],
  },
  assessment: [
    "Acute Coronary Syndrome (ACS) — rule out STEMI",
    "Hypertension — uncontrolled",
    "High cardiovascular risk profile",
  ],
  plan: [
    "Urgent 12-lead ECG immediately",
    "Troponin I, CK-MB, CBC, BMP stat",
    "Aspirin 325mg loading dose",
    "Nitroglycerine 0.4mg SL if BP permits",
    "IV access and cardiac monitoring",
    "Cardiology consult STAT",
  ],
};

export default function DoctorDashboard({ navigate }: Props) {
  const [selectedPatientId, setSelectedPatientId] = useState("p1");
  const [activeTab, setActiveTab] = useState<"soap" | "docs" | "history">("soap");
  const [searchQuery, setSearchQuery] = useState("");
  const [notesExpanded, setNotesExpanded] = useState(false);

  const selectedPatient = PATIENTS.find((p) => p.id === selectedPatientId)!;
  const filteredPatients = PATIENTS.filter(
    (p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.token.includes(searchQuery)
  );

  const stats = {
    total: PATIENTS.length,
    waiting: PATIENTS.filter((p) => p.status === "waiting").length,
    inProgress: PATIENTS.filter((p) => p.status === "in-progress").length,
    done: PATIENTS.filter((p) => p.status === "done").length,
  };

  return (
    <div className="h-screen bg-[#F8FAFC] flex flex-col overflow-hidden">
      {/* Top bar */}
      <div className="bg-[#0F172A] text-white px-4 sm:px-6 py-3 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 bg-gradient-to-br from-teal-400 to-blue-500 rounded-lg flex items-center justify-center">
            <Cross className="w-3.5 h-3.5 text-white" strokeWidth={3} />
          </div>
          <div>
            <span className="font-bold text-sm">MediKiosk</span>
            <span className="text-slate-400 text-xs ml-2 hidden sm:inline">Doctor Dashboard</span>
          </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-4">
          {/* Stats pills */}
          <div className="hidden sm:flex items-center gap-2">
            <span className="text-[10px] bg-amber-500/20 text-amber-300 border border-amber-500/30 px-2.5 py-1 rounded-full font-semibold">
              {stats.waiting} Waiting
            </span>
            <span className="text-[10px] bg-blue-500/20 text-blue-300 border border-blue-500/30 px-2.5 py-1 rounded-full font-semibold">
              {stats.inProgress} Active
            </span>
            <span className="text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2.5 py-1 rounded-full font-semibold">
              {stats.done} Done
            </span>
          </div>
          <button className="relative p-1.5 text-slate-400 hover:text-white transition-colors">
            <Bell className="w-5 h-5" />
            <span className="absolute top-0.5 right-0.5 w-2 h-2 bg-red-500 rounded-full" />
          </button>
          <div className="flex items-center gap-2 bg-slate-800 rounded-xl px-3 py-1.5">
            <div className="w-6 h-6 bg-gradient-to-br from-blue-500 to-teal-500 rounded-full flex items-center justify-center">
              <Stethoscope className="w-3 h-3 text-white" />
            </div>
            <div className="hidden sm:block">
              <p className="text-xs font-semibold leading-none">Dr. Arjun Mehta</p>
              <p className="text-[10px] text-slate-400 leading-none mt-0.5">General Medicine · OPD-3</p>
            </div>
          </div>
          <button
            onClick={() => navigate("landing")}
            className="p-1.5 text-slate-400 hover:text-white transition-colors"
            title="Logout"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main layout: sidebar + content */}
      <div className="flex flex-1 overflow-hidden">
        {/* ── Patient Queue Sidebar ── */}
        <div className="w-64 lg:w-72 bg-white border-r border-[#E2E8F0] flex flex-col flex-shrink-0 overflow-hidden">
          <div className="p-3 border-b border-[#E2E8F0]">
            <div className="flex items-center gap-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-3 py-2">
              <Search className="w-3.5 h-3.5 text-[#94A3B8] flex-shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search patients..."
                className="flex-1 bg-transparent text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none min-w-0"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            <div className="p-2 space-y-1">
              {filteredPatients.map((patient) => {
                const urg = urgencyConfig[patient.urgency];
                const isSelected = patient.id === selectedPatientId;
                return (
                  <button
                    key={patient.id}
                    onClick={() => setSelectedPatientId(patient.id)}
                    className={`w-full text-left p-3 rounded-xl transition-all ${
                      isSelected
                        ? "bg-blue-50 border-2 border-[#2563EB]"
                        : "hover:bg-[#F8FAFC] border-2 border-transparent"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5 mb-0.5">
                          <span className={`w-2 h-2 rounded-full flex-shrink-0 ${urg.dot}`} />
                          <span className="text-[10px] font-bold text-[#94A3B8]">{patient.token}</span>
                        </div>
                        <p className="text-sm font-semibold text-[#0F172A] truncate">{patient.name}</p>
                        <p className="text-[10px] text-[#64748B]">{patient.age}y · {patient.gender} · {patient.language}</p>
                      </div>
                      <div className="flex flex-col items-end gap-1 flex-shrink-0">
                        <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full border ${urg.badge}`}>
                          {urg.label}
                        </span>
                        <span className="text-[10px] text-[#94A3B8] flex items-center gap-0.5">
                          <Clock className="w-2.5 h-2.5" /> {patient.waitTime}
                        </span>
                      </div>
                    </div>
                    {/* Symptom chips */}
                    <div className="flex flex-wrap gap-1 mt-2">
                      {patient.symptoms.slice(0, 2).map((s) => (
                        <span key={s} className="text-[9px] bg-[#F1F5F9] text-[#64748B] px-2 py-0.5 rounded-full">
                          {s}
                        </span>
                      ))}
                      {patient.symptoms.length > 2 && (
                        <span className="text-[9px] text-[#94A3B8]">+{patient.symptoms.length - 2}</span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* ── Main content panel ── */}
        <div className="flex-1 overflow-hidden flex flex-col min-w-0">
          {/* Patient header */}
          <div className="bg-white border-b border-[#E2E8F0] px-5 py-4 flex-shrink-0">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-teal-100 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <Users className="w-6 h-6 text-[#2563EB]" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-0.5">
                    <h2 className="text-lg font-bold text-[#0F172A]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                      {selectedPatient.name}
                    </h2>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${urgencyConfig[selectedPatient.urgency].badge}`}>
                      {urgencyConfig[selectedPatient.urgency].label} Priority
                    </span>
                    {selectedPatient.urgency === "critical" && (
                      <span className="flex items-center gap-1 text-[10px] text-red-600 font-bold animate-pulse">
                        <AlertTriangle className="w-3 h-3" /> RED FLAG
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-3 text-xs text-[#64748B]">
                    <span>{selectedPatient.age}y · {selectedPatient.gender}</span>
                    <span>·</span>
                    <span>Token: {selectedPatient.token}</span>
                    <span>·</span>
                    <span className="flex items-center gap-1">
                      <Mic className="w-3 h-3" /> {selectedPatient.language}
                    </span>
                    {selectedPatient.hasDocuments && (
                      <>
                        <span>·</span>
                        <span className="flex items-center gap-1 text-purple-600">
                          <FileText className="w-3 h-3" /> Docs attached
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex items-center gap-2 flex-shrink-0">
                <button className="flex items-center gap-1.5 bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#64748B] text-xs font-semibold px-3 py-2 rounded-xl transition-all">
                  <Eye className="w-3.5 h-3.5" />
                  View History
                </button>
                <button className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold px-3 py-2 rounded-xl transition-all shadow-sm">
                  <Send className="w-3.5 h-3.5" />
                  Push to ABDM
                </button>
                <button className="flex items-center gap-1.5 bg-[#2563EB] hover:bg-blue-700 text-white text-xs font-semibold px-3 py-2 rounded-xl transition-all shadow-sm">
                  <CheckCircle className="w-3.5 h-3.5" />
                  Mark Done
                </button>
              </div>
            </div>

            {/* Vitals strip */}
            <div className="mt-4 flex gap-3 flex-wrap">
              {Object.entries(SOAP_NOTE.objective.vitals).map(([key, val]) => {
                const labels: Record<string, { label: string; icon: typeof Heart; color: string }> = {
                  bp: { label: "BP", icon: Heart, color: "text-red-500" },
                  pulse: { label: "Pulse", icon: Activity, color: "text-blue-500" },
                  spo2: { label: "SpO₂", icon: Wind, color: "text-teal-500" },
                  temp: { label: "Temp", icon: Brain, color: "text-amber-500" },
                  rr: { label: "RR", icon: Activity, color: "text-purple-500" },
                };
                const cfg = labels[key];
                if (!cfg) return null;
                const Icon = cfg.icon;
                const isAbnormal =
                  (key === "bp" && parseInt(val) > 140) ||
                  (key === "spo2" && parseInt(val) < 95) ||
                  (key === "pulse" && parseInt(val) > 90);
                return (
                  <div
                    key={key}
                    className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-xs ${
                      isAbnormal ? "bg-red-50 border-red-200" : "bg-[#F8FAFC] border-[#E2E8F0]"
                    }`}
                  >
                    <Icon className={`w-3.5 h-3.5 ${cfg.color}`} />
                    <div>
                      <p className="text-[9px] text-[#94A3B8] font-semibold uppercase">{cfg.label}</p>
                      <p className={`font-bold leading-none ${isAbnormal ? "text-red-600" : "text-[#0F172A]"}`}>
                        {val}
                      </p>
                    </div>
                    {isAbnormal && <AlertTriangle className="w-3 h-3 text-red-500" />}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Tabs */}
          <div className="bg-white border-b border-[#E2E8F0] px-5 flex-shrink-0">
            <div className="flex gap-0">
              {[
                { id: "soap" as const, label: "SOAP Note", icon: ClipboardList },
                { id: "docs" as const, label: "Documents", icon: FileText },
                { id: "history" as const, label: "History", icon: Clock },
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-4 py-3 text-sm font-semibold border-b-2 transition-all ${
                      activeTab === tab.id
                        ? "border-[#2563EB] text-[#2563EB]"
                        : "border-transparent text-[#64748B] hover:text-[#0F172A]"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tab content */}
          <div className="flex-1 overflow-y-auto p-5">
            {/* ── SOAP Note Tab ── */}
            {activeTab === "soap" && (
              <div className="space-y-4 max-w-3xl animate-fade-in">
                {/* AI-generated badge */}
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-2 bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full">
                    <Star className="w-3.5 h-3.5" />
                    AI-generated SOAP Note · Ready before consultation
                  </div>
                  <div className="flex items-center gap-1 bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-medium px-2.5 py-1.5 rounded-full">
                    <CheckCircle className="w-3 h-3" /> Physician Verified
                  </div>
                </div>

                {/* Subjective */}
                <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 shadow-sm">
                  <h3 className="font-bold text-[#0F172A] mb-4 flex items-center gap-2">
                    <span className="w-7 h-7 bg-blue-600 text-white text-xs font-black rounded-lg flex items-center justify-center">S</span>
                    Subjective
                  </h3>
                  <div className="space-y-3 text-sm">
                    <div>
                      <p className="text-[10px] font-semibold text-[#64748B] uppercase tracking-wider mb-1">Chief Complaint</p>
                      <p className="text-[#0F172A] font-semibold">{SOAP_NOTE.subjective.chiefComplaint}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-semibold text-[#64748B] uppercase tracking-wider mb-1">History of Present Illness</p>
                      <p className="text-[#0F172A] leading-relaxed">{SOAP_NOTE.subjective.hpi}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-[10px] font-semibold text-[#64748B] uppercase tracking-wider mb-1">Past History</p>
                        <p className="text-[#0F172A]">{SOAP_NOTE.subjective.history}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-semibold text-[#64748B] uppercase tracking-wider mb-1">Allergies</p>
                        <p className="text-[#0F172A]">{SOAP_NOTE.subjective.allergies}</p>
                      </div>
                    </div>
                    <div>
                      <p className="text-[10px] font-semibold text-[#64748B] uppercase tracking-wider mb-2">Current Medications</p>
                      <div className="flex flex-wrap gap-2">
                        {SOAP_NOTE.subjective.medications.map((med) => (
                          <span key={med} className="flex items-center gap-1.5 bg-purple-50 text-purple-700 border border-purple-200 text-xs px-3 py-1.5 rounded-full font-medium">
                            <Pill className="w-3 h-3" /> {med}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Objective */}
                <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 shadow-sm">
                  <h3 className="font-bold text-[#0F172A] mb-4 flex items-center gap-2">
                    <span className="w-7 h-7 bg-teal-600 text-white text-xs font-black rounded-lg flex items-center justify-center">O</span>
                    Objective
                  </h3>
                  <div className="space-y-3">
                    <div>
                      <p className="text-[10px] font-semibold text-[#64748B] uppercase tracking-wider mb-2">Key Findings</p>
                      <ul className="space-y-1.5">
                        {SOAP_NOTE.objective.keyFindings.map((finding) => (
                          <li key={finding} className="flex items-start gap-2 text-sm text-[#0F172A]">
                            <ChevronRight className="w-3.5 h-3.5 text-teal-500 flex-shrink-0 mt-0.5" />
                            {finding}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Assessment */}
                <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 shadow-sm">
                  <h3 className="font-bold text-[#0F172A] mb-4 flex items-center gap-2">
                    <span className="w-7 h-7 bg-amber-500 text-white text-xs font-black rounded-lg flex items-center justify-center">A</span>
                    Assessment
                  </h3>
                  <div className="space-y-2">
                    {SOAP_NOTE.assessment.map((item, i) => (
                      <div key={item} className={`flex items-start gap-3 p-3 rounded-xl ${i === 0 ? "bg-red-50 border border-red-200" : "bg-[#F8FAFC] border border-[#E2E8F0]"}`}>
                        <span className={`text-xs font-bold px-1.5 py-0.5 rounded ${i === 0 ? "bg-red-500 text-white" : "bg-slate-400 text-white"}`}>
                          #{i + 1}
                        </span>
                        <p className={`text-sm font-semibold ${i === 0 ? "text-red-700" : "text-[#0F172A]"}`}>{item}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Plan */}
                <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 shadow-sm">
                  <h3 className="font-bold text-[#0F172A] mb-4 flex items-center gap-2">
                    <span className="w-7 h-7 bg-emerald-600 text-white text-xs font-black rounded-lg flex items-center justify-center">P</span>
                    Plan
                  </h3>
                  <div className="space-y-2">
                    {SOAP_NOTE.plan.map((item, i) => (
                      <div key={item} className="flex items-start gap-3">
                        <div className="w-5 h-5 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          <span className="text-[9px] font-bold text-emerald-700">{i + 1}</span>
                        </div>
                        <p className="text-sm text-[#0F172A] leading-relaxed">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* ── Documents Tab ── */}
            {activeTab === "docs" && (
              <div className="max-w-3xl animate-fade-in">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { name: "Prescription_Dr_Sharma.pdf", type: "Prescription", size: "245 KB", pages: 1, extracted: ["Amlodipine 5mg", "Aspirin 75mg", "Atorvastatin 20mg"] },
                    { name: "Blood_Test_Report.pdf", type: "Lab Report", size: "1.2 MB", pages: 3, extracted: ["HbA1c: 7.2%", "LDL: 142 mg/dL", "Hb: 11.4 g/dL"] },
                  ].map((doc) => (
                    <div key={doc.name} className="bg-white rounded-2xl border border-[#E2E8F0] p-5 shadow-sm">
                      <div className="flex items-start gap-3 mb-4">
                        <div className="w-10 h-12 bg-red-50 border border-red-200 rounded-lg flex items-center justify-center flex-shrink-0">
                          <FileText className="w-5 h-5 text-red-500" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-bold text-[#0F172A] truncate">{doc.name}</p>
                          <p className="text-[10px] text-[#64748B]">{doc.type} · {doc.size} · {doc.pages}p</p>
                          <div className="flex items-center gap-1 mt-1 text-[10px] text-emerald-600 font-medium">
                            <CheckCircle className="w-3 h-3" /> OCR Extracted
                          </div>
                        </div>
                      </div>
                      <div>
                        <p className="text-[10px] font-semibold text-[#64748B] uppercase tracking-wider mb-2">
                          <TestTube className="w-3 h-3 inline mr-1" />
                          Key Values Extracted
                        </p>
                        <div className="space-y-1">
                          {doc.extracted.map((val) => (
                            <div key={val} className="flex items-center gap-2 text-xs bg-[#F8FAFC] rounded-lg px-3 py-1.5 border border-[#E2E8F0]">
                              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />
                              <span className="font-medium text-[#0F172A]">{val}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <button className="mt-4 w-full flex items-center justify-center gap-1.5 text-xs text-[#2563EB] font-semibold hover:underline">
                        View Full Document <ArrowUpRight className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ── History Tab ── */}
            {activeTab === "history" && (
              <div className="max-w-3xl animate-fade-in">
                <div className="space-y-4">
                  {[
                    { date: "14 Jan 2025", doctor: "Dr. Priya Nair", dept: "General Medicine", dx: "Viral fever — resolved", color: "bg-emerald-50 border-emerald-200" },
                    { date: "03 Sep 2024", doctor: "Dr. R. Verma", dept: "Cardiology", dx: "Hypertension diagnosed — started Amlodipine 5mg", color: "bg-amber-50 border-amber-200" },
                    { date: "22 Apr 2024", doctor: "Dr. S. Iyer", dept: "General Medicine", dx: "URTI — symptomatic treatment", color: "bg-blue-50 border-blue-200" },
                    { date: "10 Nov 2023", doctor: "Dr. A. Khan", dept: "Orthopedics", dx: "Lower back pain — physiotherapy advised", color: "bg-purple-50 border-purple-200" },
                  ].map((visit) => (
                    <div key={visit.date} className={`bg-white rounded-2xl border p-5 shadow-sm hover:shadow-md transition-shadow cursor-pointer ${visit.color}`}>
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <Clock className="w-3.5 h-3.5 text-[#94A3B8]" />
                            <span className="text-xs text-[#64748B] font-medium">{visit.date}</span>
                            <span className="text-[10px] bg-white border border-[#E2E8F0] text-[#64748B] px-2 py-0.5 rounded-full">{visit.dept}</span>
                          </div>
                          <p className="font-semibold text-[#0F172A] text-sm">{visit.dx}</p>
                          <p className="text-xs text-[#64748B] mt-0.5">{visit.doctor}</p>
                        </div>
                        <ChevronRight className="w-4 h-4 text-[#94A3B8] mt-1" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
