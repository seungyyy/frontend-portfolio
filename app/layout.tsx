import type { Metadata } from "next";
import localFont from "next/font/local";
import { Geist_Mono } from "next/font/google";
import { InlineScript } from "./_components/inline-script";
import { PROFILE } from "@/consts/data";
import "./globals.css";

const pretendard = localFont({
  src: "../node_modules/pretendard/dist/web/variable/woff2/PretendardVariable.woff2",
  variable: "--font-pretendard",
  weight: "45 920",
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${PROFILE.name} · ${PROFILE.role}`,
  description:
    "반복되는 일은 구조로 없애고, 사용자의 실수는 화면으로 막습니다. 프론트엔드 엔지니어 이승연의 포트폴리오.",
};

// 첫 페인트 전에 저장된 테마/레이아웃을 <html>에 반영 (flash 방지)
const PREFERENCE_SCRIPT = `(function(){try{var d=document.documentElement;var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}d.dataset.theme=t;if(localStorage.getItem('layout')==='article'){d.dataset.layout='article'}}catch(e){}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ko"
      suppressHydrationWarning
      className={`${pretendard.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <InlineScript html={PREFERENCE_SCRIPT} />
      </head>
      <body className="min-h-full font-sans">{children}</body>
    </html>
  );
}
