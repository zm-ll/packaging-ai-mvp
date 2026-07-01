import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI辅助包装升级获客系统",
  description: "上传旧包装或产品信息，获得 AI 辅助包装升级诊断。"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
