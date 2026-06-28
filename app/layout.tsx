import type { Metadata } from "next";
import { Anton, Montserrat } from "next/font/google";
import "@/styles/globals.css";

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap"
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap"
});

export const metadata: Metadata = {
  title: "Oxente Whey | Proteina com a forca do Nordeste",
  description: "Bebida proteica premium inspirada no Nordeste brasileiro: 20g de whey, zero acucar e energia natural."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body className={`${anton.variable} ${montserrat.variable}`}>{children}</body>
    </html>
  );
}
