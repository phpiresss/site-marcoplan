import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Marcoplan Engenharia",
  description:
    "Planejamento, gerenciamento e execução de obras comerciais, residenciais, industriais, escolares e varejo.",
};

export const viewport: Viewport = {
  themeColor: "#151a1c",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
