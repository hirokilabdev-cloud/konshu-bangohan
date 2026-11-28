import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Script from "next/script";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://konshu-bangohan.vercel.app";
const siteTitle = "今週の晩ご飯どうする？｜共働き子育て家庭の週間献立提案ツール";
const siteDescription =
  "共働き子育て家庭向けの週間献立提案ツール。人数と好みに合わせて今週の晩ご飯と副菜を提案し、買い物リストまで自動で作成します。冷蔵庫の在庫に合わせた提案、お気に入り・履歴機能で、毎週の献立決めを時短できます。";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "ja_JP",
    url: siteUrl,
    siteName: "今週の晩ご飯どうする？",
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: "/ogp.png",
        width: 1200,
        height: 630,
        alt: "今週の晩ご飯どうする？",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/ogp.png"],
  },

  verification: {
    google: "xKO_EJwT7p0A_8sqH5eiTjyS6duTpu4CBOu6ycze-Nw",
  },

  icons: {
    icon: "/icon.png",
    apple: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >

      <body className="min-h-full flex flex-col">
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-822024817429441"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-YL6VM5Y3E7"
          strategy="afterInteractive"
        />

        <Script id="google-analytics" strategy="beforeInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-YL6VM5Y3E7');
          `}
        </Script>

        {children}
      </body>
    </html>
  );
}
