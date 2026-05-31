import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";
import Navigation from "../components/Navigation"; // We'll create this client component

export const metadata: Metadata = {
  title: "우리집 매뉴얼 — 가전·생활용품 관리 도우미",
  description: "집에 있는 가전과 생활용품의 설명서, 소모품 교체 주기, AS 정보를 한곳에 관리하세요.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className="h-full">
      <body className="min-h-full bg-gradient-to-br from-slate-50 to-slate-100 text-slate-800 font-sans antialiased pb-20">
        <div className="max-w-md mx-auto min-h-screen relative shadow-2xl bg-white/40 backdrop-blur-3xl overflow-hidden">
          {/* Main Content */}
          <main className="px-4 py-6">
            {children}
          </main>
          
          {/* Bottom Navigation */}
          <Navigation />
        </div>
      </body>
    </html>
  );
}
