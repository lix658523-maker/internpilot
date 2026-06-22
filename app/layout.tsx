import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "InternPilot | AI 实习投递决策助手",
  description: "把 JD 转化为你的实习投递准备方案"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
