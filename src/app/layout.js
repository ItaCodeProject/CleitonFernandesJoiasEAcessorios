import {
  Geist,
  Geist_Mono,
} from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title:
    "Cleiton Fernandes | Joias e Acessórios",
  description: "Loja de joias e acessórios.",
};

export default function RootLayout({
  children,
}) {
  return (
    <html lang='pt-BR'>
      <body>
        <nav className='flex w-full justify-center'>
          NavBar Layout padrão
        </nav>
        <main>{children}</main>
        <footer className='flex w-full justify-center'>
          Footer Layout padrão
        </footer>
      </body>
    </html>
  );
}
