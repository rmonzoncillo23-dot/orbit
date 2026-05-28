import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SORTEAME | Sorteos con tickets digitales",
  description:
    "Marketplace gamificado de sorteos transparentes para productos nuevos y usados.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
