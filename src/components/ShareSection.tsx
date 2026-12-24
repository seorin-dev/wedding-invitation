"use client";

import { useState } from "react";
import SectionHeader from "@/components/ui/SectionHeader";
import RevealWrapper from "@/components/ui/RevealWrapper";

export default function ShareSection() {
  const [urlCopied, setUrlCopied] = useState(false);

  function copyUrl() {
    navigator.clipboard.writeText(window.location.href).then(() => {
      setUrlCopied(true);
      setTimeout(() => setUrlCopied(false), 2000);
    });
  }

  function shareNative() {
    if (typeof navigator !== "undefined" && navigator.share) {
      navigator.share({
        title: "배동연 ♥ 주수민 결혼합니다",
        text: "2027년 5월 1일, 함께 자리해 주시면 감사합니다.",
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href).then(() => {
        alert("링크가 복사되었습니다.");
      });
    }
  }

  return (
    <section className="bg-paper py-16 px-6">
      <div className="max-w-sm mx-auto text-center">
        <SectionHeader en="Share" ko="공유하기" />

        <RevealWrapper delay={1} className="mt-4">
          <p className="text-soft text-sm mb-8">
            소중한 분들에게 청첩장을 전해보세요 🌸
          </p>
        </RevealWrapper>

        <RevealWrapper delay={2} className="flex flex-col gap-3">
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

        <RevealWrapper delay={3} className="mt-10">
          <p className="text-faint text-xs font-display italic">
            배동연 ♥ 주수민 · 2027.05.01
          </p>
        </RevealWrapper>
      </div>
    </section>
  );
}
