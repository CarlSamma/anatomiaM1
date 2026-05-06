import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "@/components/Sidebar";

export const metadata: Metadata = {
  title: "Anatomia Vet Cavallo - PWA",
  description: "App per l'apprendimento dell'anatomia veterinaria del cavallo, basata sulla lezione della Professoressa Botti",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#1B4332",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it">
      <body className="antialiased bg-[#F5F0E8]">
        <Sidebar />
        <main className="ml-[280px] min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}