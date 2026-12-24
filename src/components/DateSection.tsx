"use client";

import { useEffect, useState } from "react";
import { config } from "@/config";
import SectionHeader from "@/components/ui/SectionHeader";
import RevealWrapper from "@/components/ui/RevealWrapper";

function getDDay(dateStr: string): number {
  const target = new Date(dateStr);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  target.setHours(0, 0, 0, 0);
  const diff = target.getTime() - today.getTime();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

function downloadIcs() {
  const { date, time, venueName, venueAddress } = config.wedding;
  const start = `${date.replace(/-/g, "")}T${time.replace(":", "")}00`;
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "BEGIN:VEVENT",
    `DTSTART:${start}`,
    `SUMMARY:배동연 ♥ 주수민 결혼식`,
    `LOCATION:${venueName} ${venueAddress}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "wedding.ics";
  a.click();
  URL.revokeObjectURL(url);
}

export default function DateSection() {
  const [dDay, setDDay] = useState<number>(0);

  useEffect(() => {
    setDDay(getDDay(config.wedding.date));
  }, []);

  const weddingDate = new Date(config.wedding.date);
  const dayNames = ["일", "월", "화", "수", "목", "금", "토"];

  return (
    <section className="bg-paper-deep py-16 px-6">
      <div className="max-w-sm mx-auto text-center">
        <SectionHeader en="Date" ko="날짜" />

        <RevealWrapper delay={1} className="mt-8">
          <div className="bg-card border border-line rounded-sm shadow-sm p-8 mb-6">
            <p className="font-display italic text-gold text-5xl font-light mb-2">
              {dDay > 0 ? `D-${dDay}` : dDay === 0 ? "D-Day" : `D+${Math.abs(dDay)}`}
            </p>
            <p className="font-serif text-ink-bright text-xl mt-4 tracking-wider">
              {weddingDate.getFullYear()}년 {weddingDate.getMonth() + 1}월 {weddingDate.getDate()}일{" "}
              ({dayNames[weddingDate.getDay()]}요일)
            </p>
            <p className="text-soft text-sm mt-1">{config.wedding.time}</p>
          </div>
        </RevealWrapper>

        <RevealWrapper delay={2}>
          <button
            onClick={downloadIcs}
            className="border border-rose text-rose hover:bg-rose hover:text-white transition-colors px-6 py-2.5 text-sm tracking-widest"
          >
            📅 캘린더에 등록하기
          </button>
        </RevealWrapper>
      </div>
    </section>
  );
}
