import type { Metadata, Viewport } from "next";
import "./globals.css";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? "https://wedding.example.com";

export const viewport: Viewport = {
  themeColor: "#faf7f1",
};

export const metadata: Metadata = {
  title: "배동연 ♥ 주수민 결혼합니다",
  description: "2027년 5월 1일 배동연과 주수민의 결혼식에 초대합니다.",
  metadataBase: new URL(BASE_URL),
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "청첩장",
  },
  openGraph: {
    title: "배동연 ♥ 주수민 결혼합니다",
    description: "2027년 5월 1일, 함께 자리해 주시면 감사하겠습니다.",
    url: BASE_URL,
    siteName: "모바일 청첩장",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "배동연 ♥ 주수민 웨딩 청첩장",
      },
    ],
    locale: "ko_KR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "배동연 ♥ 주수민 결혼합니다",
    description: "2027년 5월 1일, 함께 자리해 주시면 감사하겠습니다.",
    images: ["/og-image.svg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <head>
        <script dangerouslySetInnerHTML={{ __html: `try{var t=localStorage.getItem('wedding-theme')||'editorial';var m={'warm-paper':{'--paper':'#faf7f1','--paper-deep':'#f1ece2','--card':'#ffffff','--line':'#e7e0d2','--line-soft':'#efe9dc','--ink':'#433e35','--ink-bright':'#2b2720','--soft':'#8a8172','--faint':'#a89f8e','--rose':'#bd5d7c','--rose-soft':'#e7c3cf','--leaf':'#5a7a5e','--gold':'#b08d4f'},'dark-romantic':{'--paper':'#1C1C1E','--paper-deep':'#141416','--card':'#242426','--line':'rgba(232,196,184,0.18)','--line-soft':'rgba(232,196,184,0.10)','--ink':'#F5EDE8','--ink-bright':'#FFFFFF','--soft':'#A09A98','--faint':'#7A7470','--rose':'#E8C4B8','--rose-soft':'#C9A09A','--leaf':'#8BAF8A','--gold':'#D4B896'},'editorial':{'--paper':'#FAFAFA','--paper-deep':'#F3F3F3','--card':'#FFFFFF','--line':'#E0E0E0','--line-soft':'#EBEBEB','--ink':'#1A1A1A','--ink-bright':'#000000','--soft':'#888888','--faint':'#AAAAAA','--rose':'#C4A0A0','--rose-soft':'#E8D0D0','--leaf':'#8A9E8A','--gold':'#B8A080'},'botanical':{'--paper':'#F5F3EE','--paper-deep':'#EDE9E0','--card':'#FDFCF9','--line':'#D4C9B8','--line-soft':'#E0D8CC','--ink':'#2C2416','--ink-bright':'#1A1408','--soft':'#7A6E5A','--faint':'#9A8E7A','--rose':'#C17A6A','--rose-soft':'#E8C4B4','--leaf':'#7C9070','--gold':'#A89060'}};if(m[t]){var r=document.documentElement;Object.entries(m[t]).forEach(function(e){r.style.setProperty(e[0],e[1])})}}catch(e){}` }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=Gowun+Batang:wght@400&family=IBM+Plex+Sans+KR:wght@300;400;500&family=Noto+Sans+KR:wght@300;400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
