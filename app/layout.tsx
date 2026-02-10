import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "./components/ThemeProvider";

export const metadata: Metadata = {
  title: "포트폴리오 | Full Stack Developer",
  description: "개인 포트폴리오 웹사이트 - 프로젝트, 기술 스택, 경력 소개",
  openGraph: {
    title: "포트폴리오 | Full Stack Developer",
    description: "개인 포트폴리오 웹사이트 - 프로젝트, 기술 스택, 경력 소개",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body className="antialiased">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
