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
import "./globals.css";
import { IntroLoader } from "@/components/IntroLoader";

export const metadata: Metadata = {
  title: "Motor Calendar | Temporada 2027",
  description: "Horarios de toda la temporada 2027. Descubre el calendario de F1 y MotoGP.",
};

export const viewport: Viewport = { themeColor: "#111217", colorScheme: "dark" };

// Se ejecuta antes de pintar: solo primera visita y sin "reducir movimiento".
const scriptIntro = `(function(){try{var v=localStorage.getItem('f1calendar:intro-vista');var r=window.matchMedia('(prefers-reduced-motion: reduce)').matches;if(!v&&!r){document.documentElement.setAttribute('data-intro','mostrar');}}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: scriptIntro }} />
      </head>
      <body>
        <IntroLoader />
        {children}
      </body>
    </html>
  );
}
