import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MediKiosk — AI Clinical History & Intake Platform | SIH 2026",
  description:
    "MediKiosk is an AI-powered clinical history and document intake platform for Indian healthcare kiosks. Supports voice, touch, multilingual input, OCR document scanning and ABDM-compliant health records.",
  keywords: "MediKiosk, AI healthcare, clinical intake, ABDM, ABHA, SIH 2026, kiosk, OCR, health history",
  authors: [{ name: "MediKiosk Team" }],
  openGraph: {
    title: "MediKiosk — Smart India Hackathon 2026",
    description: "AI-Powered Clinical History & Document Intake Platform",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Inter:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
