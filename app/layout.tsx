import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "星宇漫游节 · COSMOS COMIC FEST",
  description: "跨越次元的夏日派对，2026 年 8 月相约上海。",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
