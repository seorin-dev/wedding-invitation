"use client";

import { config } from "@/config";
import SectionHeader from "@/components/ui/SectionHeader";
import RevealWrapper from "@/components/ui/RevealWrapper";

export default function GreetingSection() {
  const lines = config.greetingMessage.split("\n");

  return (
    <section className="bg-paper-deep py-16 px-6">
      <div className="max-w-sm mx-auto">
        <SectionHeader en="Greeting" ko="인사말" />

        <RevealWrapper delay={1} className="mt-8 text-center space-y-3">
          {lines.map((line, i) => (
            <p key={i} className="text-ink text-base leading-relaxed">
              {line}
            </p>
          ))}
        </RevealWrapper>

        <RevealWrapper delay={2} className="mt-10 text-center text-soft text-sm">
          <p className="mb-1">
            {config.groom.father}·{config.groom.mother}의 아들{" "}
            <strong className="text-ink-bright font-serif">{config.groom.name}</strong>
          </p>
          <p>
            {config.bride.father}·{config.bride.mother}의 딸{" "}
            <strong className="text-ink-bright font-serif">{config.bride.name}</strong>
          </p>
        </RevealWrapper>
      </div>
    </section>
  );
}
