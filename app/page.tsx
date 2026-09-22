"use client";

import { useState } from "react";
import LandingPage from "@/components/views/LandingPage";
import LoginPage from "@/components/views/LoginPage";
import PatientKiosk from "@/components/views/PatientKiosk";
import PatientDashboard from "@/components/views/PatientDashboard";
import DoctorDashboard from "@/components/views/DoctorDashboard";
import DevSwitcher from "@/components/DevSwitcher";

export type ViewType =
  | "landing"
  | "login"
  | "patient-kiosk"
  | "patient-dashboard"
  | "doctor-dashboard";

export default function Home() {
  const [currentView, setCurrentView] = useState<ViewType>("landing");

  const navigate = (view: ViewType) => setCurrentView(view);

  return (
    <main>
      {currentView === "landing" && <LandingPage navigate={navigate} />}
      {currentView === "login" && <LoginPage navigate={navigate} />}
      {currentView === "patient-kiosk" && <PatientKiosk navigate={navigate} />}
      {currentView === "patient-dashboard" && (
        <PatientDashboard navigate={navigate} />
      )}
      {currentView === "doctor-dashboard" && (
        <DoctorDashboard navigate={navigate} />
      )}
      <DevSwitcher currentView={currentView} navigate={navigate} />
    </main>
  );
}
