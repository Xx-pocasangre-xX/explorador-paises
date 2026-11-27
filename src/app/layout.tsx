import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const APP_NAME = process.env.NEXT_PUBLIC_APP_NAME ?? "Mundo Explorer";

export const metadata: Metadata = {
  title: {
    default: `${APP_NAME} · Explorador de países`,
    template: `%s · ${APP_NAME}`,
  },
  description:
    "Explora los 250 países del mundo: busca, filtra por región, consulta detalles y guarda tus favoritos. Hecho con Next.js 16 mediante Vibe Coding.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar appName={APP_NAME} />
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">
          {children}
        </main>
        <footer className="border-t border-slate-200 py-6 text-center text-sm text-slate-500 dark:border-slate-800">
          Datos:{" "}
          <a
            href="https://github.com/mledoze/countries"
            className="underline hover:text-sky-600"
            target="_blank"
            rel="noreferrer"
          >
            mledoze/countries
          </a>{" "}
          · Banderas:{" "}
          <a
            href="https://flagcdn.com"
            className="underline hover:text-sky-600"
            target="_blank"
            rel="noreferrer"
          >
            flagcdn.com
          </a>
        </footer>
      </body>
    </html>
  );
}
