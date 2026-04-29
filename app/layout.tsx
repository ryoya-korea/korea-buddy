import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Korea Buddy",
  description: "韓国旅行者と新入留学生を現地の先輩留学生とつなぐマッチングアプリ",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
