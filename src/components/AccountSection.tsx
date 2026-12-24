"use client";

import { useState } from "react";
import { config } from "@/config";
import SectionHeader from "@/components/ui/SectionHeader";
import RevealWrapper from "@/components/ui/RevealWrapper";

export default function AccountSection() {
  const [copied, setCopied] = useState<string | null>(null);

  function copyToClipboard(text: string, key: string) {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(key);
      setTimeout(() => setCopied(null), 2000);
    });
  }

  return (
    <section className="bg-paper py-16 px-6">
      <div className="max-w-sm mx-auto">
        <SectionHeader en="Account" ko="축의금" />

        <div className="mt-8 space-y-5">
          {config.accounts.map((acc, i) => (
            <RevealWrapper key={i} delay={(i + 1) as 0 | 1 | 2 | 3}>
              <div className="bg-card border border-line rounded-sm shadow-sm p-5">
                <p className="font-serif text-ink-bright tracking-wide mb-1">{acc.owner}</p>
                <p className="text-soft text-sm mb-4">
                  {acc.bank} {acc.number}
                </p>

                <div className="flex gap-2">
                  <button
                    onClick={() => copyToClipboard(acc.number, `copy-${i}`)}
                    className="flex-1 border border-line text-soft hover:border-rose hover:text-rose transition-colors rounded-sm py-2 text-sm tracking-wider"
                  >
                    {copied === `copy-${i}` ? "✅ 복사됨" : "📋 복사"}
                  </button>
                  {acc.kakaoPayUrl && (
                    <a
                      href={acc.kakaoPayUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 border border-rose text-rose hover:bg-rose hover:text-card transition-colors rounded-sm py-2 text-sm text-center tracking-wider"
                    >
                      카카오페이
                    </a>
                  )}
                  {acc.tossUrl && (
                    <a
                      href={acc.tossUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 border border-rose text-rose hover:bg-rose hover:text-card transition-colors rounded-sm py-2 text-sm text-center tracking-wider"
                    >
                      토스
                    </a>
                  )}
                </div>
              </div>
            </RevealWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}
