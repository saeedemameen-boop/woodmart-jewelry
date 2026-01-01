import type { Metadata } from "next";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";

export const metadata: Metadata = {
  title: "جواهری وودمارت | فروشگاه جواهرات و طلا",
  description: "فروشگاه آنلاین جواهرات و طلا - انگشتر، گردنبند، گوشواره، دستبند و ساعت با بهترین قیمت و کیفیت",
  keywords: "جواهرات، طلا، انگشتر، گردنبند، گوشواره، دستبند، ساعت، وودمارت",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
