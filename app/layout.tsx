import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const startYear = 2025;

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://milkee.oto.im"),
  title: {
    default: "Milkee",
    template: "%s | Milkee",
  },
  description: "A delightful build tool for CoffeeScript. Simple, fast, and creamy smooth.",
  openGraph: {
    title: "Milkee",
    description: "A delightful build tool for CoffeeScript.",
    url: "https://milkee.oto.im",
    siteName: "Milkee",
    locale: "ja_JP",
    type: "website",
    images: [
      {
        url: "/img/milkee-logo.png",
        width: 800,
        height: 600,
        alt: "Milkee Logo",
      },
    ],
  },

  twitter: {
    card: "summary",
    title: "Milkee",
    description: "A delightful build tool for CoffeeScript.",
    creator: "@rin_pineapple",
    images: ["/img/milkee-logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className={inter.className}>
        <header className="fixed top-0 left-0 w-full z-50 bg-coffee-dark text-milk py-4 shadow-md">
          <div className="w-full px-6 md:px-10 flex justify-between items-center">
            <div className="font-bold text-2xl tracking-wider">
              <Link href="/">Milkee</Link>
            </div>
            <nav className="flex gap-6 font-medium">
              <Link href="/docs" className="hover:text-milk-dark transition">
                Docs
              </Link>
              <Link href="/plugins" className="hover:text-milk-dark transition">
                Plugins
              </Link>
              <a
                href="https://www.npmjs.com/package/milkee"
                target="_blank"
                rel="noreferrer"
                className="hover:text-milk-dark transition"
              >
                npm
              </a>
              <a
                href="https://github.com/otoneko1102/coffeescript-milkee"
                target="_blank"
                rel="noreferrer"
                className="hover:text-milk-dark transition"
              >
                GitHub
              </a>
            </nav>
          </div>
        </header>

        <div className="min-h-screen pt-20">
          {children}
        </div>

        <footer className="bg-milk-cream text-coffee-light py-8 text-center mt-12 border-t border-milk-dark">
          <p>
            &copy; {`${startYear}${new Date().getFullYear() === startYear ? '' : ` - ${new Date().getFullYear()}`}`} Milkee Project by otoneko.
          </p>
        </footer>
      </body>
    </html>
  );
}
