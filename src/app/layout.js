import {
  Great_Vibes,
  Inter,
  Libre_Baskerville,
  Outfit,
  Playfair_Display,
} from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const greatVibes = Great_Vibes({
  variable: "--font-great-vibes",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

// Fontes do nome das peças e dos números dos indicadores.
const libreBaskerville = Libre_Baskerville({
  variable: "--font-libre-baskerville",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "Cleiton Fernandes | Joias e Acessórios",
  description: "Loja de joias e acessórios.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang='pt-BR'
      className={`${inter.variable} ${playfair.variable} ${greatVibes.variable} ${libreBaskerville.variable} ${outfit.variable}`}
    >
      <body className='min-h-dvh antialiased'>
        {children}
      </body>
    </html>
  );
}
