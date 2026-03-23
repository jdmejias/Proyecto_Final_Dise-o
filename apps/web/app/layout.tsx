import type { Metadata } from "next";
import { Inria_Sans, Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { AppProviders } from "@/components/ui/providers";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";

const inriaSans = Inria_Sans({
  variable: "--font-inria-sans",
  subsets: ["latin"],
  weight: ["300", "400", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Encuentro 55+ | Comunidad Digital",
  description: "Plataforma digital moderna e inclusiva para el envejecimiento activo de personas mayores de 55 años.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inriaSans.variable} ${inter.variable} ${plusJakartaSans.variable} antialiased`}>
      <body
        suppressHydrationWarning
        className="min-h-screen flex flex-col font-sans overflow-x-hidden relative text-[18px]"
      >
        <AppProviders>
          <SiteHeader />
          <main className="flex-1 w-full flex flex-col">
            {children}
          </main>
          <SiteFooter />
        </AppProviders>
      </body>
    </html>
  );
}
