"use client";

import { useState, useCallback } from "react";
import {
  Cross,
  ArrowLeft,
  ArrowRight,
  Globe,
  UserCheck,
  Mic,
  MicOff,
  FileText,
  ClipboardCheck,
  CheckCircle,
  Upload,
  Camera,
  X,
  Smartphone,
  CreditCard,
  Keyboard,
  Shield,
  AlertTriangle,
  Loader2,
  Heart,
  Brain,
  Bone,
  Eye as EyeIcon,
  Wind,
  Droplets,
} from "lucide-react";
import type { ViewType } from "@/app/page";

interface Props {
  navigate: (view: ViewType) => void;
}

type Step = 0 | 1 | 2 | 3 | 4;

const LANGUAGES = [
  { code: "en", label: "English", native: "English", flag: "🇬🇧" },
  { code: "hi", label: "Hindi", native: "हिन्दी", flag: "🇮🇳" },
  { code: "bn", label: "Bengali", native: "বাংলা", flag: "🇮🇳" },
  { code: "ta", label: "Tamil", native: "தமிழ்", flag: "🇮🇳" },
  { code: "te", label: "Telugu", native: "తెలుగు", flag: "🇮🇳" },
  { code: "mr", label: "Marathi", native: "मराठी", flag: "🇮🇳" },
  { code: "gu", label: "Gujarati", native: "ગુજરાતી", flag: "🇮🇳" },
  { code: "kn", label: "Kannada", native: "ಕನ್ನಡ", flag: "🇮🇳" },
  { code: "ml", label: "Malayalam", native: "മലയാളം", flag: "🇮🇳" },
];

const BODY_AREAS = [
  { id: "head", label: "Head / Brain", icon: Brain, color: "bg-purple-50 border-purple-200 text-purple-700" },
  { id: "chest", label: "Chest / Heart", icon: Heart, color: "bg-red-50 border-red-200 text-red-700" },
  { id: "stomach", label: "Stomach / Abdomen", icon: Droplets, color: "bg-amber-50 border-amber-200 text-amber-700" },
  { id: "bones", label: "Bones / Joints", icon: Bone, color: "bg-blue-50 border-blue-200 text-blue-700" },
  { id: "eyes", label: "Eyes / Vision", icon: EyeIcon, color: "bg-teal-50 border-teal-200 text-teal-700" },
  { id: "breathing", label: "Breathing / Lungs", icon: Wind, color: "bg-sky-50 border-sky-200 text-sky-700" },
];

const COMMON_SYMPTOMS = [
  "Fever", "Headache", "Cough", "Cold / Runny nose", "Body pain",
  "Stomach pain", "Nausea / Vomiting", "Fatigue / Weakness",
  "Dizziness", "Chest pain", "Joint pain", "Back pain",
  "Skin rash", "Shortness of breath", "Sore throat", "Diarrhea",
];

const STEP_META = [
  { icon: Globe, label: "Language" },
  { icon: UserCheck, label: "Identity" },
  { icon: Mic, label: "Symptoms" },
  { icon: FileText, label: "Documents" },
  { icon: ClipboardCheck, label: "Review" },
];

export default function PatientKiosk({ navigate }: Props) {
  const [step, setStep] = useState<Step>(0);
  const [selectedLang, setSelectedLang] = useState("");
  const [idMethod, setIdMethod] = useState<"abha" | "mobile" | "manual" | "">("");
  const [patientName, setPatientName] = useState("");
  const [patientAge, setPatientAge] = useState("");
  const [patientGender, setPatientGender] = useState("");
  const [patientMobile, setPatientMobile] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [selectedBodyAreas, setSelectedBodyAreas] = useState<string[]>([]);
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [uploadedDocs, setUploadedDocs] = useState<string[]>([]);
  const [consentGiven, setConsentGiven] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const nextStep = () => setStep((s) => Math.min(s + 1, 4) as Step);
  const prevStep = () => setStep((s) => Math.max(s - 1, 0) as Step);

  const toggleBodyArea = (id: string) => {
    setSelectedBodyAreas((prev) =>
      prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]
    );
  };

  const toggleSymptom = (s: string) => {
    setSelectedSymptoms((prev) =>
      prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]
    );
  };

  const simulateRecording = () => {
    if (isRecording) {
      setIsRecording(false);
      setTranscript(
        "मुझे पिछले 3 दिनों से तेज बुखार है, सिरदर्द और शरीर में दर्द हो रहा है। कल रात से खांसी भी शुरू हो गई है।"
      );
    } else {
      setIsRecording(true);
      setTranscript("");
    }
  };

  const simulateUpload = () => {
    const docNames = ["Prescription_Dr_Sharma.pdf", "Blood_Test_Report.pdf", "X-Ray_Chest.jpg"];
    const next = docNames[uploadedDocs.length % docNames.length];
    if (!uploadedDocs.includes(next)) {
      setUploadedDocs((prev) => [...prev, next]);
    }
  };

  const handleSubmit = () => {
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      navigate("patient-dashboard");
    }, 2000);
  };

  const canProceed = useCallback(() => {
    switch (step) {
      case 0: return !!selectedLang;
      case 1: return !!patientName && !!patientAge && !!patientGender;
      case 2: return selectedSymptoms.length > 0 || transcript.length > 0;
      case 3: return true; // documents are optional
      case 4: return consentGiven;
    }
  }, [step, selectedLang, patientName, patientAge, patientGender, selectedSymptoms, transcript, consentGiven]);

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
      {/* Top bar */}
      <div className="bg-white border-b border-[#E2E8F0] px-4 sm:px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => step === 0 ? navigate("landing") : prevStep()}
            className="flex items-center gap-1.5 text-[#64748B] hover:text-[#0F172A] transition-colors text-sm font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">{step === 0 ? "Home" : "Back"}</span>
          </button>
          <div className="h-5 w-px bg-[#E2E8F0]" />
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-gradient-to-br from-teal-400 to-blue-600 rounded-md flex items-center justify-center">
              <Cross className="w-3 h-3 text-white" strokeWidth={3} />
            </div>
            <span className="font-bold text-[#0F172A] text-sm">Patient Check-In</span>
          </div>
        </div>
        {selectedLang && (
          <span className="text-xs bg-blue-50 border border-blue-200 text-blue-700 px-2.5 py-1 rounded-full font-medium">
            {LANGUAGES.find((l) => l.code === selectedLang)?.native}
          </span>
        )}
      </div>

      {/* Progress stepper */}
      <div className="bg-white border-b border-[#E2E8F0] px-4 sm:px-6 py-3">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          {STEP_META.map((s, i) => {
            const Icon = s.icon;
            const isActive = i === step;
            const isDone = i < step;
            return (
              <div key={s.label} className="flex items-center gap-1.5 flex-1">
                <div className="flex flex-col items-center gap-1">
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center transition-all ${
                      isDone
                        ? "bg-emerald-500 text-white"
                        : isActive
                        ? "bg-[#2563EB] text-white shadow-lg shadow-blue-200"
                        : "bg-[#F1F5F9] text-[#94A3B8]"
                    }`}
                  >
                    {isDone ? <CheckCircle className="w-4 h-4" /> : <Icon className="w-4 h-4" />}
                  </div>
                  <span
                    className={`text-[10px] font-semibold ${
                      isActive ? "text-[#2563EB]" : isDone ? "text-emerald-600" : "text-[#94A3B8]"
                    }`}
                  >
                    {s.label}
                  </span>
                </div>
                {i < 4 && (
                  <div className={`flex-1 h-0.5 mx-1 rounded ${isDone ? "bg-emerald-300" : "bg-[#E2E8F0]"}`} />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Step content */}
      <div className="flex-1 overflow-auto px-4 sm:px-6 py-6 sm:py-8">
        <div className="max-w-3xl mx-auto animate-fade-in" key={step}>
          {/* ── STEP 0: Language Selection ── */}
          {step === 0 && (
            <div>
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-14 h-14 bg-blue-50 rounded-2xl mb-4">
                  <Globe className="w-7 h-7 text-[#2563EB]" />
                </div>
                <h2 className="text-2xl font-bold text-[#0F172A] mb-2">Choose Your Language</h2>
                <p className="text-sm text-[#64748B]">अपनी भाषा चुनें · Select the language you are comfortable with</p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {LANGUAGES.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => setSelectedLang(lang.code)}
                    className={`kiosk-btn flex flex-col items-center gap-2 p-5 rounded-2xl border-2 transition-all hover:shadow-md active:scale-[0.97] ${
                      selectedLang === lang.code
                        ? "border-[#2563EB] bg-blue-50 shadow-md shadow-blue-100"
                        : "border-[#E2E8F0] bg-white hover:border-blue-200"
                    }`}
                  >
                    <span className="text-2xl">{lang.flag}</span>
                    <span className="font-bold text-[#0F172A] text-base">{lang.native}</span>
                    <span className="text-xs text-[#64748B]">{lang.label}</span>
                    {selectedLang === lang.code && (
                      <CheckCircle className="w-5 h-5 text-[#2563EB]" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* ── STEP 1: Patient Identification ── */}
          {step === 1 && (
            <div>
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-14 h-14 bg-teal-50 rounded-2xl mb-4">
                  <UserCheck className="w-7 h-7 text-teal-600" />
                </div>
                <h2 className="text-2xl font-bold text-[#0F172A] mb-2">Identify Yourself</h2>
                <p className="text-sm text-[#64748B]">Choose how you&apos;d like to check in</p>
              </div>

              {/* ID method selector */}
              <div className="grid grid-cols-3 gap-3 mb-6">
                {[
                  { id: "abha" as const, label: "ABHA Card", icon: CreditCard, desc: "Scan your card" },
                  { id: "mobile" as const, label: "Mobile OTP", icon: Smartphone, desc: "Verify by OTP" },
                  { id: "manual" as const, label: "Manual Entry", icon: Keyboard, desc: "Type your details" },
                ].map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setIdMethod(m.id)}
                    className={`kiosk-btn flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all active:scale-[0.97] ${
                      idMethod === m.id
                        ? "border-teal-500 bg-teal-50 shadow-md"
                        : "border-[#E2E8F0] bg-white hover:border-teal-200"
                    }`}
                  >
                    <m.icon className={`w-6 h-6 ${idMethod === m.id ? "text-teal-600" : "text-[#94A3B8]"}`} />
                    <span className="font-bold text-sm text-[#0F172A]">{m.label}</span>
                    <span className="text-[10px] text-[#64748B]">{m.desc}</span>
                  </button>
                ))}
              </div>

              {/* Patient details form (shown for all methods as demo) */}
              <div className="bg-white rounded-2xl border border-[#E2E8F0] p-6 space-y-4 shadow-sm">
                <div>
                  <label className="block text-xs font-semibold text-[#64748B] uppercase tracking-wider mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    placeholder="Enter patient name"
                    className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3.5 text-base text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#64748B] uppercase tracking-wider mb-2">
                      Age
                    </label>
                    <input
                      type="number"
                      value={patientAge}
                      onChange={(e) => setPatientAge(e.target.value)}
                      placeholder="Age"
                      className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3.5 text-base text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#64748B] uppercase tracking-wider mb-2">
                      Gender
                    </label>
                    <div className="flex gap-2">
                      {["Male", "Female", "Other"].map((g) => (
                        <button
                          key={g}
                          onClick={() => setPatientGender(g)}
                          className={`flex-1 py-3.5 rounded-xl border-2 text-sm font-semibold transition-all active:scale-[0.97] ${
                            patientGender === g
                              ? "border-teal-500 bg-teal-50 text-teal-700"
                              : "border-[#E2E8F0] text-[#64748B] hover:border-teal-200"
                          }`}
                        >
                          {g}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#64748B] uppercase tracking-wider mb-2">
                    Mobile Number
                  </label>
                  <input
                    type="tel"
                    value={patientMobile}
                    onChange={(e) => setPatientMobile(e.target.value.replace(/\D/g, "").slice(0, 10))}
                    placeholder="10-digit mobile number"
                    className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3.5 text-base text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>
          )}

          {/* ── STEP 2: Symptom Capture ── */}
          {step === 2 && (
            <div>
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-14 h-14 bg-blue-50 rounded-2xl mb-4">
                  <Mic className="w-7 h-7 text-[#2563EB]" />
                </div>
                <h2 className="text-2xl font-bold text-[#0F172A] mb-2">Share Your Symptoms</h2>
                <p className="text-sm text-[#64748B]">Speak freely or tap to select — use whatever is comfortable</p>
              </div>

              {/* Voice recording area */}
              <div className="bg-white rounded-2xl border border-[#E2E8F0] p-6 mb-6 shadow-sm">
                <div className="flex items-center gap-2 mb-4">
                  <Mic className="w-4 h-4 text-[#2563EB]" />
                  <h3 className="font-bold text-sm text-[#0F172A]">Voice Input</h3>
                  <span className="text-[10px] bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full font-medium">Recommended</span>
                </div>

                <div className="flex flex-col items-center gap-4">
                  <button
                    onClick={simulateRecording}
                    className={`w-24 h-24 rounded-full flex items-center justify-center transition-all ${
                      isRecording
                        ? "bg-red-500 hover:bg-red-600 animate-pulse-ring-active"
                        : "bg-[#2563EB] hover:bg-blue-700 animate-pulse-ring"
                    } shadow-xl active:scale-95`}
                  >
                    {isRecording ? (
                      <MicOff className="w-10 h-10 text-white" />
                    ) : (
                      <Mic className="w-10 h-10 text-white" />
                    )}
                  </button>
                  <p className="text-sm text-[#64748B] font-medium">
                    {isRecording ? "Listening... Tap to stop" : "Tap microphone to start speaking"}
                  </p>

                  {/* Waveform animation */}
                  {isRecording && (
                    <div className="flex items-center gap-1 h-8">
                      {Array.from({ length: 12 }).map((_, i) => (
                        <div key={i} className="wave-bar" style={{ animationDelay: `${i * 0.07}s` }} />
                      ))}
                    </div>
                  )}

                  {/* Transcript */}
                  {transcript && (
                    <div className="w-full bg-blue-50 border border-blue-200 rounded-xl p-4 mt-2">
                      <p className="text-xs font-semibold text-blue-600 mb-1">Transcription:</p>
                      <p className="text-sm text-[#0F172A] leading-relaxed">{transcript}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Body area selector */}
              <div className="bg-white rounded-2xl border border-[#E2E8F0] p-6 mb-6 shadow-sm">
                <h3 className="font-bold text-sm text-[#0F172A] mb-4">Where does it hurt? (Tap all that apply)</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {BODY_AREAS.map((area) => {
                    const Icon = area.icon;
                    const isSelected = selectedBodyAreas.includes(area.id);
                    return (
                      <button
                        key={area.id}
                        onClick={() => toggleBodyArea(area.id)}
                        className={`kiosk-btn flex items-center gap-3 p-4 rounded-xl border-2 transition-all active:scale-[0.97] ${
                          isSelected ? `${area.color} border-current` : "border-[#E2E8F0] bg-white hover:bg-[#F8FAFC]"
                        }`}
                      >
                        <Icon className={`w-5 h-5 ${isSelected ? "" : "text-[#94A3B8]"}`} />
                        <span className={`text-sm font-semibold ${isSelected ? "" : "text-[#64748B]"}`}>
                          {area.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Common symptoms */}
              <div className="bg-white rounded-2xl border border-[#E2E8F0] p-6 shadow-sm">
                <h3 className="font-bold text-sm text-[#0F172A] mb-4">Common Symptoms (Tap to select)</h3>
                <div className="flex flex-wrap gap-2">
                  {COMMON_SYMPTOMS.map((symptom) => (
                    <button
                      key={symptom}
                      onClick={() => toggleSymptom(symptom)}
                      className={`px-4 py-2.5 rounded-full text-sm font-medium border transition-all active:scale-95 ${
                        selectedSymptoms.includes(symptom)
                          ? "bg-[#2563EB] text-white border-[#2563EB]"
                          : "bg-white text-[#64748B] border-[#E2E8F0] hover:border-blue-300 hover:text-blue-600"
                      }`}
                    >
                      {symptom}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ── STEP 3: Document Upload ── */}
          {step === 3 && (
            <div>
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-14 h-14 bg-purple-50 rounded-2xl mb-4">
                  <FileText className="w-7 h-7 text-purple-600" />
                </div>
                <h2 className="text-2xl font-bold text-[#0F172A] mb-2">Upload Documents</h2>
                <p className="text-sm text-[#64748B]">Scan or upload prescriptions, lab reports, or discharge summaries</p>
              </div>

              {/* Upload area */}
              <div
                onClick={simulateUpload}
                className="bg-white border-2 border-dashed border-[#CBD5E1] rounded-2xl p-10 text-center cursor-pointer hover:border-[#2563EB] hover:bg-blue-50/30 transition-all mb-6"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-[#F1F5F9] rounded-2xl mb-4">
                  <Upload className="w-8 h-8 text-[#94A3B8]" />
                </div>
                <p className="font-semibold text-[#0F172A] mb-1">Tap to upload or scan a document</p>
                <p className="text-xs text-[#64748B]">PDF, JPG, PNG · Max 10MB each</p>
              </div>

              {/* Quick actions */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                <button
                  onClick={simulateUpload}
                  className="kiosk-btn flex items-center justify-center gap-2 bg-white border-2 border-[#E2E8F0] rounded-2xl p-4 text-sm font-semibold text-[#0F172A] hover:border-blue-300 transition-all active:scale-[0.97]"
                >
                  <Camera className="w-5 h-5 text-[#2563EB]" />
                  Scan with Camera
                </button>
                <button
                  onClick={simulateUpload}
                  className="kiosk-btn flex items-center justify-center gap-2 bg-white border-2 border-[#E2E8F0] rounded-2xl p-4 text-sm font-semibold text-[#0F172A] hover:border-blue-300 transition-all active:scale-[0.97]"
                >
                  <Upload className="w-5 h-5 text-purple-600" />
                  Browse Files
                </button>
              </div>

              {/* Uploaded files */}
              {uploadedDocs.length > 0 && (
                <div className="space-y-2">
                  <h3 className="font-bold text-sm text-[#0F172A] mb-3">Uploaded ({uploadedDocs.length})</h3>
                  {uploadedDocs.map((doc) => (
                    <div
                      key={doc}
                      className="flex items-center gap-3 bg-white border border-[#E2E8F0] rounded-xl px-4 py-3 shadow-sm"
                    >
                      <div className="w-10 h-10 bg-emerald-50 rounded-lg flex items-center justify-center flex-shrink-0">
                        <FileText className="w-5 h-5 text-emerald-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-[#0F172A] truncate">{doc}</p>
                        <p className="text-[10px] text-emerald-600 font-medium flex items-center gap-1">
                          <CheckCircle className="w-3 h-3" /> OCR processed · Ready
                        </p>
                      </div>
                      <button
                        onClick={() => setUploadedDocs((prev) => prev.filter((d) => d !== doc))}
                        className="text-[#94A3B8] hover:text-red-500 transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* Skip notice */}
              <div className="mt-6 flex items-center gap-2 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3">
                <AlertTriangle className="w-4 h-4 text-amber-500 flex-shrink-0" />
                <p className="text-xs text-amber-700">
                  Documents are optional. You can proceed without uploading any files.
                </p>
              </div>
            </div>
          )}

          {/* ── STEP 4: Review & Consent ── */}
          {step === 4 && (
            <div>
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-14 h-14 bg-emerald-50 rounded-2xl mb-4">
                  <ClipboardCheck className="w-7 h-7 text-emerald-600" />
                </div>
                <h2 className="text-2xl font-bold text-[#0F172A] mb-2">Review & Submit</h2>
                <p className="text-sm text-[#64748B]">Please verify your information before submitting</p>
              </div>

              {/* Summary cards */}
              <div className="space-y-4">
                {/* Patient info */}
                <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 shadow-sm">
                  <h3 className="font-bold text-sm text-[#0F172A] mb-3 flex items-center gap-2">
                    <UserCheck className="w-4 h-4 text-teal-600" /> Patient Details
                  </h3>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <span className="text-[#64748B] text-xs">Name</span>
                      <p className="font-semibold text-[#0F172A]">{patientName || "—"}</p>
                    </div>
                    <div>
                      <span className="text-[#64748B] text-xs">Age / Gender</span>
                      <p className="font-semibold text-[#0F172A]">{patientAge || "—"} / {patientGender || "—"}</p>
                    </div>
                    <div>
                      <span className="text-[#64748B] text-xs">Language</span>
                      <p className="font-semibold text-[#0F172A]">
                        {LANGUAGES.find((l) => l.code === selectedLang)?.label || "—"}
                      </p>
                    </div>
                    <div>
                      <span className="text-[#64748B] text-xs">Mobile</span>
                      <p className="font-semibold text-[#0F172A]">{patientMobile || "—"}</p>
                    </div>
                  </div>
                </div>

                {/* Symptoms */}
                <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 shadow-sm">
                  <h3 className="font-bold text-sm text-[#0F172A] mb-3 flex items-center gap-2">
                    <Mic className="w-4 h-4 text-[#2563EB]" /> Reported Symptoms
                  </h3>
                  {transcript && (
                    <div className="bg-blue-50 rounded-xl p-3 mb-3">
                      <p className="text-xs font-medium text-blue-600 mb-1">Voice transcript:</p>
                      <p className="text-sm text-[#0F172A]">{transcript}</p>
                    </div>
                  )}
                  {selectedSymptoms.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {selectedSymptoms.map((s) => (
                        <span key={s} className="bg-blue-50 text-blue-700 text-xs font-medium px-3 py-1.5 rounded-full border border-blue-200">
                          {s}
                        </span>
                      ))}
                    </div>
                  )}
                  {selectedBodyAreas.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-2">
                      {selectedBodyAreas.map((a) => (
                        <span key={a} className="bg-purple-50 text-purple-700 text-xs font-medium px-3 py-1.5 rounded-full border border-purple-200">
                          {BODY_AREAS.find((b) => b.id === a)?.label}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Documents */}
                <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 shadow-sm">
                  <h3 className="font-bold text-sm text-[#0F172A] mb-3 flex items-center gap-2">
                    <FileText className="w-4 h-4 text-purple-600" /> Documents ({uploadedDocs.length})
                  </h3>
                  {uploadedDocs.length > 0 ? (
                    <div className="space-y-2">
                      {uploadedDocs.map((doc) => (
                        <div key={doc} className="flex items-center gap-2 text-sm">
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                          <span className="text-[#0F172A]">{doc}</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-[#94A3B8]">No documents uploaded</p>
                  )}
                </div>

                {/* Consent */}
                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5">
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5">
                      <input
                        type="checkbox"
                        id="consent"
                        checked={consentGiven}
                        onChange={(e) => setConsentGiven(e.target.checked)}
                        className="w-5 h-5 rounded border-emerald-300 text-emerald-600 focus:ring-emerald-500"
                      />
                    </div>
                    <label htmlFor="consent" className="cursor-pointer">
                      <p className="font-semibold text-emerald-800 text-sm mb-1 flex items-center gap-2">
                        <Shield className="w-4 h-4" /> Privacy Consent
                      </p>
                      <p className="text-xs text-emerald-700 leading-relaxed">
                        I consent to sharing my health information with the attending physician for clinical purposes.
                        My data will be processed in compliance with DPDP Act 2023 and ABDM guidelines.
                        I understand my data will be encrypted and stored securely.
                      </p>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom navigation bar */}
      <div className="bg-white border-t border-[#E2E8F0] px-4 sm:px-6 py-4">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <button
            onClick={() => step === 0 ? navigate("landing") : prevStep()}
            className="kiosk-btn flex items-center gap-2 border-2 border-[#E2E8F0] text-[#64748B] font-semibold px-6 py-3 rounded-xl hover:border-[#CBD5E1] transition-all active:scale-95"
          >
            <ArrowLeft className="w-4 h-4" />
            {step === 0 ? "Exit" : "Back"}
          </button>

          <div className="text-xs text-[#94A3B8] font-medium">
            Step {step + 1} of 5
          </div>

          {step < 4 ? (
            <button
              onClick={nextStep}
              disabled={!canProceed()}
              className="kiosk-btn flex items-center gap-2 bg-[#2563EB] hover:bg-blue-700 text-white font-bold px-6 py-3 rounded-xl transition-all hover:shadow-lg hover:shadow-blue-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={!consentGiven || submitting}
              className="kiosk-btn flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-6 py-3 rounded-xl transition-all hover:shadow-lg hover:shadow-emerald-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  Submit
                  <CheckCircle className="w-4 h-4" />
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
