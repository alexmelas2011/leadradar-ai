import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LeadRadar AI - Trova clienti pronti a comprare",
  verification: { google: "D2jm4iYDxU9q73xbi1um0Pmq3XAxAjqJB8vZR46csBA" },

  description: "Monitoraggio AI in tempo reale di X per lead generation B2B",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
