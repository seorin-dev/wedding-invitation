"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { config } from "@/config";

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
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [dDay, setDDay] = useState<number>(0);

  useEffect(() => {
    setDDay(getDDay(config.wedding.date));
  }, []);

  const weddingDate = new Date(config.wedding.date);
  const dayNames = ["일", "월", "화", "수", "목", "금", "토"];

  return (
    <section ref={ref} className="bg-bg py-16">
      <div className="section-wrapper text-center">
        <motion.h2
          className="text-primary text-2xl mb-8 font-light tracking-widest"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          DATE
        </motion.h2>

        <motion.div
          className="bg-white rounded-2xl shadow-sm p-8 mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <p className="text-5xl font-light text-primary mb-2">
            {dDay > 0 ? `D-${dDay}` : dDay === 0 ? "D-Day" : `D+${Math.abs(dDay)}`}
          </p>
          <p className="text-wedding-text text-xl mt-4 font-light">
            {weddingDate.getFullYear()}년 {weddingDate.getMonth() + 1}월 {weddingDate.getDate()}일{" "}
            ({dayNames[weddingDate.getDay()]}요일)
          </p>
          <p className="text-wedding-text/60 text-sm mt-1">{config.wedding.time}</p>
        </motion.div>

        <motion.button
          onClick={downloadIcs}
          className="bg-secondary text-wedding-text px-6 py-3 rounded-full text-sm shadow hover:shadow-md transition-all"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          📅 캘린더에 등록하기
        </motion.button>
      </div>
    </section>
  );
}
