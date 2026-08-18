import { Nunito_Sans, Sora } from "next/font/google";
import Link from "next/link";
import Image from "next/image";
import "./globals.css";

const nunitoSans = Nunito_Sans({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800", "900"],
  variable: "--font-sans",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-heading",
  display: "swap",
});

export const metadata = {
  title: {
    default: "Milik Listings — Find Your Next Home",
    template: "%s | Milik Listings",
  },
  description: "Browse vacant rental units managed on Milik, Kenya's property management platform.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${nunitoSans.variable} ${sora.variable}`}>
      <body className="min-h-screen bg-milik-bg text-slate-900 antialiased">
        <header className="sticky top-0 z-50 bg-[#0B3B2E] shadow-md">
          <div className="mx-auto flex max-w-[1600px] items-center justify-between px-4 py-2 sm:px-6 lg:px-8">
            <Link href="/" className="flex items-center gap-2">
              <span className="flex items-center rounded bg-white px-1.5 py-0.5">
                <Image src="/logo.png" alt="Milik" width={80} height={40} className="h-5 w-auto object-contain" priority />
              </span>
              <span className="hidden text-xs font-bold uppercase tracking-wider text-milik-orange sm:inline">Listings</span>
            </Link>
            <p className="hidden text-xs font-semibold text-white/60 sm:block">
              Vacant units, managed by verified property managers
            </p>
          </div>
        </header>

        <main className="min-h-[calc(100vh-64px-64px)]">{children}</main>

        <footer className="bg-[#0B3B2E]">
          <div className="mx-auto flex max-w-[1600px] flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-white/60 sm:flex-row sm:px-6 lg:px-8">
            <span>&copy; {new Date().getFullYear()} Milik Listings</span>
            <span className="flex items-center gap-1.5">
              Powered by
              <span className="inline-flex items-center rounded bg-white/10 px-1.5 py-0.5">
                <Image src="/logo.png" alt="Milik" width={40} height={20} className="h-4 w-auto object-contain" />
              </span>
            </span>
          </div>
        </footer>
      </body>
    </html>
  );
}
