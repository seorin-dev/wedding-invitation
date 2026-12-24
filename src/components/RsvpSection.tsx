"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";

const USE_SUPABASE = isSupabaseConfigured;

export default function RsvpSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const [form, setForm] = useState({ name: "", attendance: "yes", count: "1", meal: "yes" });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!USE_SUPABASE) {
      alert("접수되었습니다. 감사합니다! 💐");
      setForm({ name: "", attendance: "yes", count: "1", meal: "yes" });
      return;
    }

    setSubmitting(true);
    const { error: err } = await supabase!.from("rsvp").insert({
      name: form.name,
      attending: form.attendance === "yes",
      meal: form.meal === "yes",
      guest_count: parseInt(form.count, 10),
    });

    if (err) {
      setError("접수에 실패했습니다. 다시 시도해 주세요.");
    } else {
      setSubmitted(true);
    }
    setSubmitting(false);
  }

  if (submitted) {
    return (
      <section className="bg-white py-16">
        <div className="section-wrapper text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="py-12"
          >
            <p className="text-4xl mb-4">✅</p>
            <p className="text-wedding-text text-lg font-medium">접수되었습니다</p>
            <p className="text-wedding-text/60 text-sm mt-2">
              참석해 주셔서 감사합니다 💐
            </p>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section ref={ref} className="bg-white py-16">
      <div className="section-wrapper">
        <motion.h2
          className="text-primary text-2xl mb-8 text-center font-light tracking-widest"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          RSVP
        </motion.h2>

        <motion.form
          onSubmit={handleSubmit}
          className="space-y-5"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <div>
            <label className="block text-sm text-wedding-text/70 mb-1">성함</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              className="w-full border border-primary/30 rounded-xl px-4 py-3 text-wedding-text focus:outline-none focus:border-primary transition-colors"
              placeholder="홍길동"
            />
          </div>

          <div>
            <label className="block text-sm text-wedding-text/70 mb-2">참석 여부</label>
            <div className="flex gap-3">
              {[
                { value: "yes", label: "참석" },
                { value: "no", label: "불참" },
              ].map(({ value, label }) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setForm((f) => ({ ...f, attendance: value }))}
                  className={`flex-1 py-3 rounded-xl border text-sm transition-all ${
                    form.attendance === value
                      ? "bg-primary border-primary text-white"
                      : "border-primary/30 text-wedding-text/70"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {form.attendance === "yes" && (
            <div>
              <label className="block text-sm text-wedding-text/70 mb-1">참석 인원</label>
              <select
                value={form.count}
                onChange={(e) => setForm((f) => ({ ...f, count: e.target.value }))}
                className="w-full border border-primary/30 rounded-xl px-4 py-3 text-wedding-text focus:outline-none focus:border-primary transition-colors"
              >
                {[1, 2, 3, 4, 5].map((n) => (
                  <option key={n} value={String(n)}>
                    {n}명
                  </option>
                ))}
              </select>
            </div>
          )}

          {error && <p className="text-red-400 text-xs px-1">{error}</p>}

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-primary text-white py-4 rounded-xl font-medium shadow hover:shadow-md transition-all disabled:opacity-60"
          >
            {submitting ? "접수 중..." : "참석 의사 전달하기 💌"}
          </button>
        </motion.form>
      </div>
    </section>
  );
}
