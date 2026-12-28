"use client";

import { useState } from "react";
import Script from "next/script";
import { config } from "@/config";
import SectionHeader from "@/components/ui/SectionHeader";
import RevealWrapper from "@/components/ui/RevealWrapper";

declare global {
  interface Window {
    Kakao?: {
      isInitialized: () => boolean;
      init: (key: string) => void;
      Share: {
        sendDefault: (params: Record<string, unknown>) => void;
      };
    };
  }
}

const HAS_KAKAO = !!config.kakaoApiKey;

export default function ShareSection() {
  const [urlCopied, setUrlCopied] = useState(false);
  const [kakaoReady, setKakaoReady] = useState(false);

  function copyUrl() {
    navigator.clipboard.writeText(window.location.href).then(() => {
      setUrlCopied(true);
      setTimeout(() => setUrlCopied(false), 2000);
    });
  }

  function shareNative() {
    if (typeof navigator !== "undefined" && navigator.share) {
      navigator.share({
        title: `${config.groom.name} ♥ ${config.bride.name} 결혼합니다`,
        text: `${config.wedding.date}, 함께 자리해 주시면 감사합니다.`,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href).then(() => {
        alert("링크가 복사되었습니다.");
      });
    }
  }

  function shareKakao() {
    if (!window.Kakao?.Share) return;
    window.Kakao.Share.sendDefault({
      objectType: "feed",
      content: {
        title: `${config.groom.name} ♥ ${config.bride.name} 결혼합니다`,
        description: `${config.wedding.date} · ${config.wedding.venueName}`,
        imageUrl: `${window.location.origin}/og-image.svg`,
        link: {
          mobileWebUrl: window.location.href,
          webUrl: window.location.href,
        },
      },
    });
  }

  return (
    <>
      {/* Kakao SDK — apiKey가 있을 때만 로드 */}
      {HAS_KAKAO && (
        <Script
          src="https://t1.kakaocdn.net/kakao_js_sdk/2.7.4/kakao.min.js"
          crossOrigin="anonymous"
          strategy="lazyOnload"
          onLoad={() => {
            if (window.Kakao && !window.Kakao.isInitialized()) {
              window.Kakao.init(config.kakaoApiKey);
            }
            setKakaoReady(true);
          }}
        />
      )}

      <section className="bg-paper py-16 px-6">
        <div className="max-w-sm mx-auto text-center">
          <SectionHeader en="Share" ko="공유하기" />

          <RevealWrapper delay={1} className="mt-4">
            <p className="text-soft text-sm mb-8">
              소중한 분들에게 청첩장을 전해보세요 🌸
            </p>
          </RevealWrapper>

          <RevealWrapper delay={2} className="flex flex-col gap-3">
            {/* 카카오톡 공유 — apiKey 있을 때만 노출 */}
            {HAS_KAKAO && (
              <button
                onClick={shareKakao}
                disabled={!kakaoReady}
                className="w-full bg-[#FEE500] text-[#3C1E1E] hover:brightness-95 transition-all py-3 text-sm tracking-widest rounded-sm font-medium disabled:opacity-50"
              >
                💬 카카오톡으로 공유
              </button>
            )}

            <button
              onClick={copyUrl}
              className="w-full border border-line text-soft hover:border-rose hover:text-rose transition-colors py-3 text-sm tracking-widest"
            >
              {urlCopied ? "✅ 링크 복사됨!" : "🔗 링크 복사하기"}
            </button>

            <button
              onClick={shareNative}
              className="w-full border border-rose text-rose hover:bg-rose hover:text-card transition-colors py-3 text-sm tracking-widest"
            >
              공유하기 📤
            </button>
          </RevealWrapper>

          <RevealWrapper delay={3} className="mt-10 space-y-3">
            <p className="text-faint text-xs font-display italic">
              배동연 ♥ 주수민 · 2027.05.01
            </p>
            <a
              href="/en"
              className="inline-flex items-center gap-1.5 text-xs text-soft hover:text-rose transition-colors border border-line rounded-full px-4 py-1.5"
            >
              🌍 English Invitation
            </a>
          </RevealWrapper>
        </div>
      </section>
    </>
  );
}
