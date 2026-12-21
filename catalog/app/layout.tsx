import type { Metadata } from "next";
import { Suspense } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Горизонт Авто — аукционы США",
    template: "%s — Горизонт Авто",
  },
  description: "Автомобили, мотоциклы и ATV с аукционов IAAI и Copart, у которых уже назначена дата торгов. Поиск по марке, модели, году, VIN и номеру лота.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>
        <Suspense fallback={<div className="header header--fallback" />}>
          <Header />
        </Suspense>
        {children}
        <Footer />
      </body>
    </html>
  );
}
