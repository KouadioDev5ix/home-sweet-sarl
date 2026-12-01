import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SH Group Sarl — Construction de maisons clé en main",
  description:
    "SH Group Sarl conçoit et bâtit votre maison : plans, gros œuvre, finitions et rénovation. Demandez votre devis gratuit sur WhatsApp.",
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={jakarta.variable} suppressHydrationWarning>
      <head>
        {/* Masque les éléments animés avant le premier rendu (évite un clignotement). */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('reveal-ready')" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
