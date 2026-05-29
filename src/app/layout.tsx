import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Assistant Testing Web",
  description: "MVP para testing de asistentes de Context Studio"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}

// Made with Bob
