import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "LegalMove | AI Multi-Agent Contract Comparison",
  description: "Plataforma premium para la comparación inteligente de contratos legales mediante IA multi-agente.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${inter.className} antialiased`}>
        <div className="flex flex-col min-height-screen">
          {children}
        </div>
      </body>
    </html>
  );
}
