import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FlightFolio — Professional Pilot Portfolio",
  description: "Beautiful interactive visualizations of pilot flight history for resumes and career portfolios."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="1d8c51da-0dd7-464e-b30e-965a8c42dfa2"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
