import type { Metadata, Viewport } from "next";
import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/500.css";
import "@fontsource/dm-sans/600.css";
import "@fontsource/dm-sans/700.css";
import "@fontsource/manrope/400.css";
import "@fontsource/manrope/500.css";
import "@fontsource/manrope/600.css";
import "@fontsource/manrope/700.css";
import "@fontsource/manrope/800.css";
import "@fontsource/bebas-neue/400.css";
import "./globals.css";
import { IntroLoader } from "@/components/IntroLoader";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Header } from "@/components/Header";
import { BottomBar } from "@/components/BottomBar";

export const metadata: Metadata = {
  title: { default: "F1 Calendar | Temporada 2027", template: "%s | F1 Calendar" },
  description: "Horarios de toda la temporada 2027. Descubre el calendario de F1 y MotoGP.",
};

export const viewport: Viewport = { themeColor: "#111217", colorScheme: "dark" };


const scriptIntro = `(function(){try{document.documentElement.setAttribute('data-js','1');var r=window.matchMedia('(prefers-reduced-motion: reduce)').matches;if(!r){document.documentElement.setAttribute('data-intro','mostrar');}}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: scriptIntro }} />
      </head>
      <body>
        <IntroLoader />
        <SmoothScroll />
        <Header />
        {children}
        <BottomBar />
      </body>
    </html>
  );
}
