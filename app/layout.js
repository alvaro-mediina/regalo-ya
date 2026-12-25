// Limpia y equilibrada
// import {
//   Plus_Jakarta_Sans as Heading,
//   DM_Sans as Body,
// } from "next/font/google";

// Minimalismo y precisión
// import { Geist as Heading, Inter as Body } from "next/font/google";

// Natural y profesional
// import { DM_Sans as Heading, DM_Sans as Body } from "next/font/google";

// Seriedad y confianza
// import { Albert_Sans as Heading, Inter as Body } from "next/font/google";

// Elegancia minimalista
// import { Manrope as Heading, Manrope as Body } from "next/font/google";

// Sobria y directa
// import { Public_Sans as Heading, Public_Sans as Body } from "next/font/google";

// Identidad comercial sólida
// import { Libre_Franklin as Heading, Inter as Body } from "next/font/google";

// Profesional y con carácter
// import {
//   IBM_Plex_Sans as Heading,
//   IBM_Plex_Sans as Body,
// } from "next/font/google";

// Moderna y equilibrada
import {
  Plus_Jakarta_Sans as Heading,
  DM_Sans as Body,
} from "next/font/google";

import "./globals.css";

const heading = Heading({
  subsets: ["latin"],
  variable: "--font-heading-face",
  display: "swap",
});

const body = Body({
  subsets: ["latin"],
  variable: "--font-body-face",
  display: "swap",
});

export const metadata = {
  title: "RegaloYa | El regalo justo, justo a tiempo",
  description: "Encontrá el regalo perfecto para cada ocasión.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es-AR" className={`${heading.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
