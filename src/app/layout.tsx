import type { Metadata, Viewport } from "next";
import "./globals.css";
import { withBase } from "@/lib/base";

export const metadata: Metadata = {
  title: "FinKids – парите, обяснени истински",
  description:
    "Кратки уроци и мини-игри за пари на български, за 14–18 години: заплата, бюджет, банка, кредит и измами. Без регистрация и без реклами към непълнолетни.",
  manifest: withBase("/manifest.webmanifest"),
  applicationName: "FinKids",
  other: {
    "claude:search":
      "Тъмно уеб приложение за финансова грамотност за тийнейджъри: кратки уроци и мини-игри за заплата, бруто и нето, договор и бюджет. Подобно на Duolingo, но за пари, с виртуална банка със сложна лихва.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b0f17",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="bg" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
