"use client";

import { useState } from "react";
import {
  Cross,
  Leaf,
  Mic,
  Globe,
  FileText,
  CheckCircle,
  PlayCircle,
  ArrowRight,
  ChevronRight,
  Stethoscope,
  ShieldCheck,
  Zap,
  Users,
  Cpu,
  Building2,
  Share2,
  Link,
  ExternalLink,
} from "lucide-react";
import type { ViewType } from "@/app/page";

interface Props {
  navigate: (view: ViewType) => void;
}

const trustPills = [
  { icon: Mic, label: "Voice + Touch" },
  { icon: Globe, label: "Multilingual" },
  { icon: FileText, label: "Document OCR" },
  { icon: ShieldCheck, label: "Physician Verified" },
];

const steps = [
  { num: "01", title: "Identify & Consent", desc: "Patient scans ABHA card or mobile OTP, reviews privacy terms", color: "bg-blue-50 border-blue-200 text-blue-700" },
  { num: "02", title: "Share History", desc: "Voice or touch-guided symptom capture in any Indian language", color: "bg-teal-50 border-teal-200 text-teal-700" },
  { num: "03", title: "Upload Documents", desc: "Scan prescriptions, lab reports & discharge summaries via OCR", color: "bg-purple-50 border-purple-200 text-purple-700" },
  { num: "04", title: "Doctor Reviews", desc: "Structured AI-generated SOAP note is waiting before the patient enters", color: "bg-emerald-50 border-emerald-200 text-emerald-700" },
];

const patientFeatures = [
  "No reading required — fully voice-guided intake",
  "Supports 9+ Indian languages including dialects",
  "Simple large-button touchscreen interface",
  "Privacy-first consent flow before any data collection",
];

const doctorFeatures = [
  "AI-structured SOAP note ready before consultation",
  "Full clinical history from all past visits",
  "OCR-extracted lab values & medication lists",
  "Red-flag alerts for urgent or complex cases",
  "One-click push to ABDM / hospital HIS",
];

const contextFeatures = [
  {
    icon: Globe,
    color: "bg-blue-50",
    iconColor: "text-blue-600",
    title: "Multilingual Interaction",
    desc: "Hindi, Bengali, Tamil, Telugu, Marathi, Kannada, Gujarati + transliteration support. Patients speak freely.",
  },
  {
    icon: Users,
    color: "bg-teal-50",
    iconColor: "text-teal-600",
    title: "Accessible for All",
    desc: "Low-literacy & elderly-friendly UI with pictogram icons, audio cues, and adjustable font sizes.",
  },
  {
    icon: Stethoscope,
    color: "bg-amber-50",
    iconColor: "text-amber-600",
    title: "AYUSH-Aware Intake",
    desc: "Includes Dashavidha Pariksha questions for Ayurveda practitioners. Traditional medicine history captured.",
  },
  {
    icon: Zap,
    color: "bg-purple-50",
    iconColor: "text-purple-600",
    title: "Interoperability Ready",
    desc: "FHIR R4 compliant data structures. Full ABDM integration for health record sharing across hospitals.",
  },
];

export default function LandingPage({ navigate }: Props) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* ── NAVBAR ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 bg-gradient-to-br from-teal-400 to-blue-600 rounded-lg flex items-center justify-center">
                <Cross className="w-4 h-4 text-white" strokeWidth={3} />
              </div>
              <div>
                <span className="font-bold text-[#0F172A] text-lg" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  MediKiosk
                </span>
                <span className="hidden sm:block text-[10px] text-[#64748B] -mt-1 leading-none">Healthcare, Made Simple</span>
              </div>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-6">
              {["How It Works", "For Patients", "For Doctors", "About"].map((link) => (
                <button
                  key={link}
                  className="text-sm text-[#64748B] hover:text-[#0F172A] font-medium transition-colors"
                >
                  {link}
                </button>
              ))}
            </div>

            {/* Right actions */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => navigate("login")}
                className="hidden sm:inline-flex items-center gap-1.5 border border-[#E2E8F0] text-[#0F172A] text-sm font-semibold px-4 py-2 rounded-lg hover:border-blue-300 hover:text-blue-600 transition-all"
              >
                <Stethoscope className="w-3.5 h-3.5" />
                Doctor Login
              </button>
              <button
                onClick={() => navigate("patient-kiosk")}
                className="flex items-center gap-1.5 bg-[#2563EB] hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-all hover:shadow-lg hover:shadow-blue-200 active:scale-95"
              >
                Get Started
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="pt-24 pb-16 hero-gradient relative overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute top-20 left-1/4 w-72 h-72 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-float" />
        <div className="absolute top-40 right-1/4 w-72 h-72 bg-teal-100 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-float" style={{ animationDelay: "1.5s" }} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left content */}
            <div className="animate-fade-in">
              {/* Tag pill */}
              <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
                <Cpu className="w-3.5 h-3.5" />
                AI-Powered Clinical History & Document Intake
              </div>

              {/* Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#0F172A] leading-tight mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                Better History.
                <br />
                <span className="text-[#2563EB]">Better Care.</span>
                <br />
                Better Consultation.
              </h1>

              <p className="text-lg text-[#64748B] leading-relaxed mb-8 max-w-lg">
                MediKiosk helps patients record symptoms via voice or touch and scan paper records
                — <strong className="text-[#0F172A]">before</strong> seeing the doctor. Structured AI-generated history,
                ready in minutes.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center gap-3 mb-10">
                <button
                  onClick={() => navigate("patient-kiosk")}
                  className="kiosk-btn flex items-center gap-2 bg-[#2563EB] hover:bg-blue-700 text-white font-bold px-7 py-3.5 rounded-xl transition-all hover:shadow-xl hover:shadow-blue-200 active:scale-95 text-base"
                >
                  Get Started
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button className="kiosk-btn flex items-center gap-2 border-2 border-[#E2E8F0] text-[#0F172A] hover:border-[#CBD5E1] font-semibold px-7 py-3.5 rounded-xl transition-all hover:bg-white hover:shadow-md text-base">
                  <PlayCircle className="w-5 h-5 text-[#2563EB]" />
                  How It Works
                </button>
              </div>

              {/* Trust pills */}
              <div className="flex flex-wrap gap-2">
                {trustPills.map(({ icon: Icon, label }) => (
                  <span
                    key={label}
                    className="flex items-center gap-1.5 bg-white border border-[#E2E8F0] text-[#64748B] text-xs font-medium px-3 py-1.5 rounded-full shadow-sm"
                  >
                    <Icon className="w-3.5 h-3.5 text-[#14B8A6]" />
                    {label}
                  </span>
                ))}
              </div>
            </div>

            {/* Right — Kiosk tablet mockup */}
            <div className="flex justify-center lg:justify-end animate-slide-up">
              <div className="relative">
                {/* Outer tablet frame */}
                <div className="w-72 h-[500px] bg-slate-800 rounded-[2.5rem] p-3 shadow-2xl border-4 border-slate-700">
                  <div className="w-full h-full bg-white rounded-[2rem] overflow-hidden flex flex-col">
                    {/* Status bar */}
                    <div className="bg-[#2563EB] px-4 py-2 flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <div className="w-5 h-5 bg-white/20 rounded-full flex items-center justify-center">
                          <Cross className="w-2.5 h-2.5 text-white" strokeWidth={3} />
                        </div>
                        <span className="text-white text-[11px] font-bold">MediKiosk</span>
                      </div>
                      <span className="text-white/70 text-[10px]">10:24 AM</span>
                    </div>
                    {/* Screen content */}
                    <div className="flex-1 p-5 flex flex-col items-center justify-center gap-4 bg-[#F8FAFC]">
                      <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-teal-100 rounded-2xl flex items-center justify-center">
                        <Stethoscope className="w-8 h-8 text-[#2563EB]" />
                      </div>
                      <div className="text-center">
                        <p className="font-bold text-[#0F172A] text-lg" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Welcome!</p>
                        <p className="text-[#64748B] text-xs mt-1">Touch to begin your health check-in</p>
                      </div>
                      <button
                        onClick={() => navigate("patient-kiosk")}
                        className="w-full bg-[#2563EB] text-white font-bold text-sm py-3 rounded-xl hover:bg-blue-700 transition-colors"
                      >
                        Start Check-In →
                      </button>
                      <div className="grid grid-cols-3 gap-2 w-full">
                        {["English", "हिंदी", "தமிழ்"].map((lang) => (
                          <div key={lang} className="bg-white border border-[#E2E8F0] rounded-lg py-2 text-center text-[10px] font-medium text-[#64748B] shadow-sm">
                            {lang}
                          </div>
                        ))}
                      </div>
                      <div className="w-full space-y-2">
                        {[
                          { label: "Step 1", text: "Choose Language", done: false },
                          { label: "Step 2", text: "Share Symptoms", done: false },
                          { label: "Step 3", text: "Upload Documents", done: false },
                        ].map((s) => (
                          <div key={s.label} className="flex items-center gap-2 bg-white rounded-lg p-2 border border-[#E2E8F0]">
                            <div className="w-4 h-4 border-2 border-[#E2E8F0] rounded-full flex-shrink-0" />
                            <span className="text-[10px] text-[#64748B]">{s.text}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    {/* Bottom bar */}
                    <div className="bg-white border-t border-[#E2E8F0] px-4 py-2 flex justify-center">
                      <span className="text-[9px] text-[#64748B]">ABDM Compliant · DPDP 2023</span>
                    </div>
                  </div>
                </div>
                {/* Decorative elements */}
                <div className="absolute -top-4 -right-4 w-12 h-12 bg-teal-400 rounded-2xl flex items-center justify-center shadow-lg animate-float">
                  <Mic className="w-5 h-5 text-white" />
                </div>
                <div className="absolute -bottom-3 -left-4 w-10 h-10 bg-emerald-400 rounded-xl flex items-center justify-center shadow-lg animate-float" style={{ animationDelay: "1s" }}>
                  <CheckCircle className="w-5 h-5 text-white" />
                </div>
                <div className="absolute top-1/2 -right-8 bg-white rounded-xl shadow-lg border border-[#E2E8F0] px-3 py-2 text-center">
                  <p className="text-[10px] text-[#64748B]">Token</p>
                  <p className="text-base font-bold text-[#2563EB]">#1024</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-[#0F172A] mb-3" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              How MediKiosk Works
            </h2>
            <p className="text-[#64748B] max-w-xl mx-auto">
              Four simple steps from patient arrival to a doctor-ready structured clinical history.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <div key={step.num} className="relative">
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-full w-full h-0.5 bg-gradient-to-r from-[#E2E8F0] to-transparent z-0 -translate-y-1/2" />
                )}
                <div className={`relative z-10 border rounded-2xl p-6 transition-all hover:shadow-md ${step.color} bg-opacity-30`}>
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl border font-bold text-lg mb-4 ${step.color}`}>
                    {step.num}
                  </div>
                  <h3 className="font-bold text-[#0F172A] mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#64748B] leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SPLIT COMPARISON ── */}
      <section className="py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-[#0F172A] mb-3" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Built for Everyone
            </h2>
            <p className="text-[#64748B]">Whether you&apos;re a patient or a physician, MediKiosk works for you.</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Patient card */}
            <div className="bg-white rounded-3xl border border-[#E2E8F0] shadow-md overflow-hidden hover:shadow-xl transition-shadow">
              <div className="bg-gradient-to-r from-blue-600 to-blue-500 p-6 pb-8">
                <div className="flex items-center gap-2 mb-3">
                  <Users className="w-5 h-5 text-blue-200" />
                  <span className="text-blue-100 text-sm font-medium uppercase tracking-wider">For Patients</span>
                </div>
                <h3 className="text-2xl font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  Simple. Guided. Accessible.
                </h3>
              </div>
              <div className="p-6 -mt-4">
                <div className="bg-white rounded-2xl border border-[#E2E8F0] p-4 mb-5 shadow-sm">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <Users className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-[#0F172A] text-sm">Patient-First Interface</p>
                      <p className="text-xs text-[#64748B]">Designed for all literacy levels</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {["Voice", "Touch", "Multilingual"].map((tag) => (
                      <span key={tag} className="bg-blue-50 text-blue-700 text-[10px] font-medium px-2 py-1 rounded-lg text-center border border-blue-100">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <ul className="space-y-3">
                  {patientFeatures.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-[#64748B]">{f}</span>
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => navigate("patient-kiosk")}
                  className="mt-6 w-full flex items-center justify-center gap-2 bg-[#2563EB] hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition-all hover:shadow-lg hover:shadow-blue-100"
                >
                  Try Patient Kiosk
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Doctor card */}
            <div className="bg-white rounded-3xl border border-[#E2E8F0] shadow-md overflow-hidden hover:shadow-xl transition-shadow">
              <div className="bg-gradient-to-r from-slate-800 to-slate-700 p-6 pb-8">
                <div className="flex items-center gap-2 mb-3">
                  <Stethoscope className="w-5 h-5 text-slate-300" />
                  <span className="text-slate-400 text-sm font-medium uppercase tracking-wider">For Doctors</span>
                </div>
                <h3 className="text-2xl font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  Structured. Reliable. Time-saving.
                </h3>
              </div>
              <div className="p-6 -mt-4">
                <div className="bg-white rounded-2xl border border-[#E2E8F0] p-4 mb-5 shadow-sm">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center">
                      <Stethoscope className="w-5 h-5 text-slate-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-[#0F172A] text-sm">Clinical Intelligence</p>
                      <p className="text-xs text-[#64748B]">AI-structured SOAP notes, ready before you enter</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {["FHIR R4", "ABDM", "OCR"].map((tag) => (
                      <span key={tag} className="bg-slate-50 text-slate-700 text-[10px] font-medium px-2 py-1 rounded-lg text-center border border-slate-200">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <ul className="space-y-3">
                  {doctorFeatures.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-[#64748B]">{f}</span>
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => navigate("login")}
                  className="mt-6 w-full flex items-center justify-center gap-2 bg-[#0F172A] hover:bg-slate-800 text-white font-semibold py-3 rounded-xl transition-all hover:shadow-lg hover:shadow-slate-100"
                >
                  Doctor Login
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── INDIAN HEALTHCARE CONTEXT ── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200 text-amber-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-4">
              <Building2 className="w-3.5 h-3.5" />
              Made for India
            </div>
            <h2 className="text-3xl font-bold text-[#0F172A] mb-3" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Built for Indian Healthcare
            </h2>
            <p className="text-[#64748B] max-w-xl mx-auto">
              MediKiosk is designed with India-first principles — from multilingual voice to ABDM interoperability.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {contextFeatures.map((feat) => (
              <div
                key={feat.title}
                className="bg-white border border-[#E2E8F0] rounded-2xl p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-200 shadow-sm"
              >
                <div className={`w-12 h-12 ${feat.color} rounded-xl flex items-center justify-center mb-4`}>
                  <feat.icon className={`w-6 h-6 ${feat.iconColor}`} />
                </div>
                <h3 className="font-bold text-[#0F172A] mb-2 text-sm" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  {feat.title}
                </h3>
                <p className="text-xs text-[#64748B] leading-relaxed">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA STRIP ── */}
      <section className="py-16 bg-gradient-to-r from-[#2563EB] to-[#14B8A6]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Start your consultation with a better history.
          </h2>
          <p className="text-blue-100 mb-8 text-lg">
            MediKiosk is free for public hospitals under Smart India Hackathon 2026.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => navigate("patient-kiosk")}
              className="kiosk-btn flex items-center gap-2 bg-white text-[#2563EB] font-bold px-8 py-3.5 rounded-xl hover:shadow-xl hover:scale-105 transition-all active:scale-95"
            >
              Try Patient Kiosk
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => navigate("login")}
              className="kiosk-btn flex items-center gap-2 bg-white/10 border-2 border-white/30 text-white font-semibold px-8 py-3.5 rounded-xl hover:bg-white/20 transition-all"
            >
              <Stethoscope className="w-4 h-4" />
              Doctor Login
            </button>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-[#0F172A] text-slate-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
            {/* Brand */}
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-7 h-7 bg-gradient-to-br from-teal-400 to-blue-600 rounded-lg flex items-center justify-center">
                  <Cross className="w-3.5 h-3.5 text-white" strokeWidth={3} />
                </div>
                <span className="text-white font-bold">MediKiosk</span>
              </div>
              <p className="text-xs leading-relaxed">
                AI-Powered Clinical History & Intake Platform for Indian public healthcare.
                SIH 2026, PS 26047.
              </p>
              <div className="flex gap-3 mt-4">
                {[Share2, Link, ExternalLink].map((Icon, i) => (
                  <button key={i} className="w-8 h-8 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-slate-700 transition-colors">
                    <Icon className="w-3.5 h-3.5" />
                  </button>
                ))}
              </div>
            </div>

            {[
              { title: "Product", links: ["How It Works", "Patient Kiosk", "Doctor Dashboard", "OCR Technology"] },
              { title: "Healthcare", links: ["ABDM Integration", "FHIR R4", "ABHA Login", "AYUSH Module"] },
              { title: "Contact", links: ["support@medikiosk.in", "+91-11-XXXX-XXXX", "AIIMS, New Delhi"] },
            ].map((col) => (
              <div key={col.title}>
                <h4 className="text-white font-semibold text-sm mb-3">{col.title}</h4>
                <ul className="space-y-2">
                  {col.links.map((link) => (
                    <li key={link}>
                      <button className="text-xs hover:text-white transition-colors">{link}</button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs">
              <Leaf className="w-3.5 h-3.5 text-teal-400" />
              <span className="text-teal-400 font-medium">Better History • Better Care • Healthier India</span>
            </div>
            <p className="text-xs">© 2026 MediKiosk · Smart India Hackathon · Problem Statement 26047</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
