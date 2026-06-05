import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HerdSure Oracle Pay",
  description: "Parametric livestock insurance that releases XLM SAC payouts when verified health and IoT signals prove a covered event.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
