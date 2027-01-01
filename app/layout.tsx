import type { Metadata, Viewport } from "next";
import { siteConfig } from "@/site.config";
import SiteNav from "@/components/SiteNav";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: "Calculadoras Laborales",
  twitter: { card: "summary" },
};

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f2f5f3" },
    { media: "(prefers-color-scheme: dark)", color: "#101613" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const adsense = siteConfig.adsenseClientId;
  return (
    <html lang="es-AR">
      <head>
        {adsense !== "" && (
          <>
            {/* Script literal de AdSense en el <head> para que el robot de
                verificación lo detecte (no usar next/script aquí). */}
            <script
              async
              src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsense}`}
              crossOrigin="anonymous"
            />
            {/* Método de verificación alternativo por meta tag */}
            <meta name="google-adsense-account" content={adsense} />
          </>
        )}
      </head>
      <body>
        <SiteNav />
        {children}
      </body>
    </html>
  );
}
