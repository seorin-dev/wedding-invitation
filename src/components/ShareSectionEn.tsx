"use client";

import { useState } from "react";
import { config } from "@/config";
import SectionHeader from "@/components/ui/SectionHeader";
import RevealWrapper from "@/components/ui/RevealWrapper";

export default function ShareSectionEn() {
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
        title: `You're invited — Baedong-Yeon & Ju Sumin's Wedding`,
        text: `May 1, 2027 · ${config.wedding.venueName}, Seoul`,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href).then(() => {
        alert("Link copied to clipboard!");
      });
    }
  }

  return (
    <section className="bg-paper-deep py-16 px-6">
      <div className="max-w-sm mx-auto text-center">
        <SectionHeader en="Share" ko="Spread the Joy" />

        <RevealWrapper delay={1} className="mt-4">
          <p className="text-soft text-sm mb-8">
            Share this invitation with friends and family 🌸
          </p>
        </RevealWrapper>

        <RevealWrapper delay={2} className="flex flex-col gap-3">
          <button
            onClick={shareNative}
            className="w-full border border-rose text-rose hover:bg-rose hover:text-card transition-colors py-3 text-sm tracking-widest"
          >
            Share Invitation 📤
          </button>

          <button
            onClick={copyUrl}
            className="w-full border border-line text-soft hover:border-rose hover:text-rose transition-colors py-3 text-sm tracking-widest"
          >
            {urlCopied ? "✅ Link Copied!" : "🔗 Copy Link"}
          </button>
        </RevealWrapper>

        <RevealWrapper delay={3} className="mt-10 space-y-3">
          <p className="text-faint text-xs font-display italic">
            Baedong-Yeon ♥ Ju Sumin · 2027.05.01
          </p>
          <a
            href="/"
            className="inline-flex items-center gap-1.5 text-xs text-soft hover:text-rose transition-colors border border-line rounded-full px-4 py-1.5"
          >
            🇰🇷 한국어 청첩장
          </a>
        </RevealWrapper>
      </div>
    </section>
  );
}
