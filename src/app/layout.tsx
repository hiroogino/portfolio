import type { Metadata } from "next";
import { Noto_Sans_JP } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import "./globals.css";

const notoSansJP = Noto_Sans_JP({
  variable: "--font-noto-sans-jp",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hiroyuki Ogino — Portfolio（準備中）",
  description: "UIエンジニア 荻野弘之のポートフォリオサイト。準備中です。",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ja" className={notoSansJP.variable}>
      <body>
        <Header />
        <main className="container mainContent">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
