import type { Metadata } from "next";
import { Be_Vietnam_Pro, JetBrains_Mono, Spectral } from "next/font/google";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SITE_CONFIG } from "@/lib/site-config";
import "./globals.css";

const beVietnamPro = Be_Vietnam_Pro({
  variable: "--font-sans-vn",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono-code",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const spectral = Spectral({
  variable: "--font-editorial",
  subsets: ["latin", "vietnamese"],
  weight: "500",
  style: ["normal", "italic"],
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  applicationName: SITE_CONFIG.name,
  icons: {
    icon: { url: SITE_CONFIG.iconPath, sizes: "192x192", type: "image/png" },
  },
  title: {
    default: `${SITE_CONFIG.brandTagline}`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${beVietnamPro.variable} ${jetbrainsMono.variable} ${spectral.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">
        <a
          href="#noi-dung"
          className="sr-only focus:fixed focus:top-2 focus:left-3 focus:z-50 focus:not-sr-only focus:rounded focus:bg-stone-900 focus:px-4 focus:py-3 focus:text-white"
        >
          Chuyển đến nội dung chính
        </a>
        <SiteHeader />
        <main id="noi-dung" tabIndex={-1} className="flex-1 scroll-mt-20 focus:outline-none">{children}</main>
        <SiteFooter />
        <script src="/vx-count.js" defer />
      </body>
    </html>
  );
}
