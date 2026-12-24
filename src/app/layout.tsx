import type { Metadata, Viewport } from "next";
import "./globals.css";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? "https://wedding.example.com";

export const viewport: Viewport = {
  themeColor: "#FFB7C5",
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
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@300;400;600&family=Noto+Sans+KR:wght@300;400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
