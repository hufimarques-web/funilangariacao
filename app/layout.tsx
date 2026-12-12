import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter, Inter_Tight } from "next/font/google";
import { FunnelProvider } from "@/components/FunnelProvider";
import { Motion } from "@/components/Motion";
import "./globals.css";

const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const display = Inter_Tight({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-serif", display: "swap" });

export const metadata: Metadata = {
  title: "Venda líquida · Qamar Properties",
  description: "Diga quanto quer receber. Trazemos mais de 3 propostas em 30 dias. Região de Aveiro.",
};

export const viewport: Viewport = { themeColor: "#0B1320", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-PT" className={`${sans.variable} ${display.variable} ${serif.variable}`}>
      <body>
        <Motion />
        <FunnelProvider>{children}</FunnelProvider>
      </body>
    </html>
  );
}
