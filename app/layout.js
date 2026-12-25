import { Outfit, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata = {
  title: "RegaloYa | Regalos para cada ocasión",
  description: "Encontrá algo especial para las personas que querés.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es-AR">
      <body className={`${outfit.variable} ${jakarta.variable}`}>
        {children}
      </body>
    </html>
  );
}
