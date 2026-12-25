"use client";

import { useState } from "react";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import SectionHeader from "@/components/ui/SectionHeader";
import RevealWrapper from "@/components/ui/RevealWrapper";

const USE_SUPABASE = isSupabaseConfigured;

const inputClass = "w-full bg-card border border-line text-ink placeholder:text-faint focus:border-rose outline-none rounded-sm px-4 py-3 text-sm transition-colors";

export default function RsvpSection() {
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
    const attendingValue =
      form.attendance === "yes" ? true : form.attendance === "no" ? false : null;
    const { error: err } = await supabase!.from("rsvp").insert({
      name: form.name,
      attending: attendingValue,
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
      <section className="bg-paper py-16 px-6">
        <div className="max-w-sm mx-auto text-center">
          <SectionHeader en="RSVP" ko="참석 의사" />
          <div className="mt-12 py-8">
            <p className="text-4xl mb-4">✅</p>
            <p className="font-serif text-ink-bright text-lg tracking-wide">접수되었습니다</p>
            <p className="text-soft text-sm mt-2">참석해 주셔서 감사합니다 💐</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-paper py-16 px-6">
      <div className="max-w-sm mx-auto">
        <SectionHeader en="RSVP" ko="참석 의사" />

        <RevealWrapper delay={1} className="mt-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs text-soft mb-1 tracking-wider">성함</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                className={inputClass}
                placeholder="홍길동"
              />
            </div>

            <div>
              <label className="block text-xs text-soft mb-2 tracking-wider">참석 여부</label>
              <div className="flex gap-3">
                {[
                  { value: "yes", label: "참석" },
                  { value: "maybe", label: "미정" },
                  { value: "no", label: "불참" },
                ].map(({ value, label }) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setForm((f) => ({ ...f, attendance: value }))}
                    className={`flex-1 py-3 rounded-sm border text-sm transition-all tracking-widest ${
                      form.attendance === value
                        ? "bg-rose border-rose text-card"
                        : "border-line text-soft hover:border-rose hover:text-rose"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {form.attendance === "yes" && (
              <div>
                <label className="block text-xs text-soft mb-1 tracking-wider">참석 인원</label>
                <select
                  value={form.count}
                  onChange={(e) => setForm((f) => ({ ...f, count: e.target.value }))}
                  className={inputClass}
                >
                  {[1, 2, 3, 4, 5].map((n) => (
                    <option key={n} value={String(n)}>
                      {n}명
                    </option>
                  ))}
                </select>
              </div>
            )}

            {error && <p className="text-rose text-xs px-1">{error}</p>}

            <button
              type="submit"
              disabled={submitting}
              className="w-full border border-rose text-rose hover:bg-rose hover:text-card transition-colors py-3 text-sm tracking-widest disabled:opacity-60"
            >
              {submitting ? "접수 중..." : "참석 의사 전달하기 💌"}
            </button>
          </form>
        </RevealWrapper>
      </div>
    </section>
  );
}
