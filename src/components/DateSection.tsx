"use client";

import { useEffect, useState } from "react";
import { config } from "@/config";
import SectionHeader from "@/components/ui/SectionHeader";
import RevealWrapper from "@/components/ui/RevealWrapper";

interface Countdown {
  days: number;
  hours: number;
  mins: number;
  secs: number;
}

function getCountdown(dateStr: string, timeStr: string): Countdown | null {
  const [h, m] = timeStr.split(":").map(Number);
  const target = new Date(dateStr);
  target.setHours(h, m, 0, 0);
  const diff = target.getTime() - Date.now();
  if (diff <= 0) return null;
  const s = Math.floor(diff / 1000);
  return {
    days:  Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    mins:  Math.floor((s % 3600) / 60),
    secs:  s % 60,
  };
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

function buildCalendar(dateStr: string) {
  const d = new Date(dateStr);
  const year = d.getFullYear();
  const monthIdx = d.getMonth();
  const wedDay = d.getDate();
  const firstDow = new Date(year, monthIdx, 1).getDay();
  const daysInMonth = new Date(year, monthIdx + 1, 0).getDate();
  const cells: (number | null)[] = [
    ...Array(firstDow).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];
  while (cells.length % 7 !== 0) cells.push(null);
  return { year, monthLabel: monthIdx + 1, wedDay, cells, dow: d.getDay() };
}

const DOW_LABELS = ["일", "월", "화", "수", "목", "금", "토"];

export default function DateSection() {
  // null = 아직 로드 안 됨 (SSR hydration 안전)
  const [countdown, setCountdown] = useState<Countdown | null | "past">(null);

  useEffect(() => {
    function tick() {
      const c = getCountdown(config.wedding.date, config.wedding.time);
      setCountdown(c ?? "past");
    }
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const { year, monthLabel, wedDay, cells, dow } = buildCalendar(config.wedding.date);

  return (
    <section className="bg-paper-deep py-16 px-6">
      <div className="max-w-sm mx-auto text-center">
        <SectionHeader en="Date" ko="날짜" />

        <RevealWrapper delay={1} className="mt-8">
          <div className="bg-card border border-line rounded-sm shadow-sm p-8 mb-6">
            {/* ── 카운트다운 ── */}
            {countdown && countdown !== "past" ? (
              <>
                <p className="font-display italic text-gold text-5xl font-light tracking-tight">
                  D-{countdown.days}
                </p>
                <div className="flex justify-center items-start gap-2 mt-3">
                  {[
                    { v: countdown.hours, u: "시간" },
                    { v: countdown.mins,  u: "분" },
                    { v: countdown.secs,  u: "초" },
                  ].map(({ v, u }, i) => (
                    <div key={u} className="flex items-start gap-2">
                      {i > 0 && (
                        <span className="text-line text-lg mt-1 select-none">:</span>
                      )}
                      <div className="text-center w-10">
                        <span className="font-serif text-2xl text-ink-bright tabular-nums">
                          {String(v).padStart(2, "0")}
                        </span>
                        <p className="text-faint text-xs mt-0.5">{u}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ) : countdown === "past" ? (
              <p className="font-display italic text-gold text-3xl font-light">
                결혼식 당일입니다 ♥
              </p>
            ) : (
              /* SSR placeholder — 같은 높이를 차지해 레이아웃 안정 */
              <div className="h-24" />
            )}

            <div className="border-t border-line mt-5 pt-5">
              <p className="font-serif text-ink-bright text-xl tracking-wider">
                {year}년 {monthLabel}월 {wedDay}일&nbsp;
                ({DOW_LABELS[dow]}요일)
              </p>
              <p className="text-soft text-sm mt-1">{config.wedding.time}</p>
            </div>
          </div>
        </RevealWrapper>

        {/* ── 달력 ── */}
        <RevealWrapper delay={2} className="mb-6">
          <div className="bg-card border border-line rounded-sm shadow-sm p-5">
            <p className="text-soft text-xs tracking-[0.3em] mb-3">
              {year} · {monthLabel}월
            </p>
            {/* 요일 헤더 */}
            <div className="grid grid-cols-7 text-center text-xs mb-1">
              {DOW_LABELS.map((d) => (
                <span
                  key={d}
                  className={`py-1 font-medium ${
                    d === "일" ? "text-rose" : d === "토" ? "text-soft" : "text-faint"
                  }`}
                >
                  {d}
                </span>
              ))}
            </div>
            {/* 날짜 그리드 */}
            <div className="grid grid-cols-7 text-center text-xs gap-y-0.5">
              {cells.map((day, idx) => {
                const isWed = day === wedDay;
                const colDow = idx % 7;
                const baseColor = isWed
                  ? ""
                  : colDow === 0
                  ? "text-rose"
                  : colDow === 6
                  ? "text-soft"
                  : "text-ink";
                return (
                  <div
                    key={idx}
                    className={`aspect-square flex flex-col items-center justify-center rounded-full text-xs ${
                      isWed
                        ? "bg-rose text-card font-semibold"
                        : baseColor
                    }`}
                  >
                    {day !== null && (
                      <>
                        <span>{day}</span>
                        {isWed && (
                          <span className="text-[6px] leading-none mt-px opacity-80">
                            ♥
                          </span>
                        )}
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </RevealWrapper>

        <RevealWrapper delay={3}>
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
