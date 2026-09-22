"use client";

import { useState } from "react";
import {
  Cross,
  Stethoscope,
  ArrowLeft,
  Eye,
  EyeOff,
  Smartphone,
  KeyRound,
  ShieldCheck,
  Loader2,
  CheckCircle,
  Building2,
} from "lucide-react";
import type { ViewType } from "@/app/page";

interface Props {
  navigate: (view: ViewType) => void;
}

type AuthMode = "credentials" | "otp";

export default function LoginPage({ navigate }: Props) {
  const [authMode, setAuthMode] = useState<AuthMode>("credentials");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otpValues, setOtpValues] = useState(["", "", "", "", "", ""]);

  // Form fields
  const [doctorId, setDoctorId] = useState("");
  const [password, setPassword] = useState("");
  const [mobile, setMobile] = useState("");

  const handleCredentialLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate("doctor-dashboard");
    }, 1500);
  };

  const handleSendOtp = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setOtpSent(true);
    }, 1200);
  };

  const handleOtpLogin = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate("doctor-dashboard");
    }, 1500);
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return;
    const newOtp = [...otpValues];
    newOtp[index] = value;
    setOtpValues(newOtp);
    // Auto-focus next input
    if (value && index < 5) {
      const next = document.getElementById(`otp-${index + 1}`);
      next?.focus();
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-20 -right-20 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float" />
        <div className="absolute -bottom-32 -left-20 w-96 h-96 bg-teal-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float" style={{ animationDelay: "1.5s" }} />
        <div className="absolute top-1/3 left-1/2 w-64 h-64 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{ animationDelay: "3s" }} />
      </div>

      {/* Top bar */}
      <div className="relative z-10 flex items-center justify-between px-6 py-4">
        <button
          onClick={() => navigate("landing")}
          className="flex items-center gap-2 text-[#64748B] hover:text-[#0F172A] transition-colors text-sm font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </button>
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-gradient-to-br from-teal-400 to-blue-600 rounded-lg flex items-center justify-center">
            <Cross className="w-3.5 h-3.5 text-white" strokeWidth={3} />
          </div>
          <span className="font-bold text-[#0F172A] text-sm">MediKiosk</span>
        </div>
      </div>

      {/* Main login area */}
      <div className="flex-1 flex items-center justify-center px-4 pb-12 relative z-10">
        <div className="w-full max-w-md">
          {/* Header */}
          <div className="text-center mb-8 animate-fade-in">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl shadow-lg shadow-blue-200 mb-5">
              <Stethoscope className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-[#0F172A] mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Doctor Login
            </h1>
            <p className="text-sm text-[#64748B]">
              Access your clinical dashboard and patient queue
            </p>
          </div>

          {/* Login card */}
          <div className="glass-card rounded-3xl shadow-xl p-8 animate-slide-up">
            {/* Auth mode tabs */}
            <div className="flex bg-[#F1F5F9] rounded-xl p-1 mb-6">
              <button
                onClick={() => { setAuthMode("credentials"); setOtpSent(false); }}
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                  authMode === "credentials"
                    ? "bg-white text-[#0F172A] shadow-sm"
                    : "text-[#64748B] hover:text-[#0F172A]"
                }`}
              >
                <KeyRound className="w-3.5 h-3.5" />
                Credentials
              </button>
              <button
                onClick={() => { setAuthMode("otp"); setOtpSent(false); }}
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                  authMode === "otp"
                    ? "bg-white text-[#0F172A] shadow-sm"
                    : "text-[#64748B] hover:text-[#0F172A]"
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" />
                Mobile OTP
              </button>
            </div>

            {/* Credential login */}
            {authMode === "credentials" && (
              <form onSubmit={handleCredentialLogin} className="space-y-4 animate-fade-in">
                <div>
                  <label className="block text-xs font-semibold text-[#64748B] uppercase tracking-wider mb-2">
                    Doctor ID / Registration No.
                  </label>
                  <input
                    type="text"
                    value={doctorId}
                    onChange={(e) => setDoctorId(e.target.value)}
                    placeholder="e.g., MCI-12345 or NMC-67890"
                    className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#64748B] uppercase tracking-wider mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3 pr-11 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-[#64748B]"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="w-4 h-4 rounded border-[#E2E8F0] text-blue-600 focus:ring-blue-500" />
                    <span className="text-xs text-[#64748B]">Remember me</span>
                  </label>
                  <button type="button" className="text-xs text-blue-600 font-medium hover:text-blue-700">
                    Forgot password?
                  </button>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="kiosk-btn w-full flex items-center justify-center gap-2 bg-[#2563EB] hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl transition-all hover:shadow-lg hover:shadow-blue-200 active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Signing in...
                    </>
                  ) : (
                    <>
                      Sign In
                      <Stethoscope className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}

            {/* OTP login */}
            {authMode === "otp" && (
              <div className="space-y-4 animate-fade-in">
                {!otpSent ? (
                  <>
                    <div>
                      <label className="block text-xs font-semibold text-[#64748B] uppercase tracking-wider mb-2">
                        Registered Mobile Number
                      </label>
                      <div className="flex gap-2">
                        <div className="flex items-center bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-3 text-sm text-[#64748B] font-medium">
                          +91
                        </div>
                        <input
                          type="tel"
                          value={mobile}
                          onChange={(e) => setMobile(e.target.value.replace(/\D/g, "").slice(0, 10))}
                          placeholder="10-digit mobile number"
                          className="flex-1 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                        />
                      </div>
                    </div>
                    <button
                      onClick={handleSendOtp}
                      disabled={mobile.length !== 10 || loading}
                      className="kiosk-btn w-full flex items-center justify-center gap-2 bg-[#2563EB] hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl transition-all hover:shadow-lg hover:shadow-blue-200 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Sending OTP...
                        </>
                      ) : (
                        <>
                          Send OTP
                          <Smartphone className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </>
                ) : (
                  <>
                    <div className="text-center mb-2">
                      <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold px-3 py-1.5 rounded-full">
                        <CheckCircle className="w-3.5 h-3.5" />
                        OTP sent to +91-{mobile.slice(0, 2)}****{mobile.slice(8)}
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#64748B] uppercase tracking-wider mb-3 text-center">
                        Enter 6-digit OTP
                      </label>
                      <div className="flex justify-center gap-2">
                        {otpValues.map((val, i) => (
                          <input
                            key={i}
                            id={`otp-${i}`}
                            type="text"
                            inputMode="numeric"
                            maxLength={1}
                            value={val}
                            onChange={(e) => handleOtpChange(i, e.target.value)}
                            className="w-11 h-12 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl text-center text-lg font-bold text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                          />
                        ))}
                      </div>
                    </div>
                    <button
                      onClick={handleOtpLogin}
                      disabled={otpValues.some((v) => !v) || loading}
                      className="kiosk-btn w-full flex items-center justify-center gap-2 bg-[#2563EB] hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl transition-all hover:shadow-lg hover:shadow-blue-200 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Verifying...
                        </>
                      ) : (
                        <>
                          Verify & Login
                          <ShieldCheck className="w-4 h-4" />
                        </>
                      )}
                    </button>
                    <button
                      onClick={() => { setOtpSent(false); setOtpValues(["", "", "", "", "", ""]); }}
                      className="w-full text-center text-xs text-[#64748B] hover:text-blue-600 font-medium"
                    >
                      Resend OTP / Change number
                    </button>
                  </>
                )}
              </div>
            )}

            {/* Footer info */}
            <div className="mt-6 pt-5 border-t border-[#E2E8F0]">
              <div className="flex items-center justify-center gap-4 text-[10px] text-[#94A3B8]">
                <div className="flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-emerald-400" />
                  ABDM Verified
                </div>
                <div className="flex items-center gap-1">
                  <Building2 className="w-3 h-3 text-blue-400" />
                  NMC Registered
                </div>
              </div>
            </div>
          </div>

          {/* Bottom text */}
          <p className="text-center text-[10px] text-[#94A3B8] mt-6">
            SIH 2026 · PS 26047 · Data encrypted with AES-256 · DPDP 2023 compliant
          </p>
        </div>
      </div>
    </div>
  );
}
