"use client";

import { useState } from "react";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import SectionHeader from "@/components/ui/SectionHeader";
import RevealWrapper from "@/components/ui/RevealWrapper";

const USE_SUPABASE = isSupabaseConfigured;

const inputClass =
  "w-full bg-card border border-line text-ink placeholder:text-faint focus:border-rose outline-none rounded-sm px-4 py-3 text-sm transition-colors";

type ToggleValue = "yes" | "no" | "unsure";

function ToggleGroup({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <div>
      <label className="block text-xs text-soft mb-2 tracking-wider">{label}</label>
      <div className="flex gap-3">
        {options.map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            className={`flex-1 py-3 rounded-sm border text-sm transition-all tracking-widest ${
              value === opt.value
                ? "bg-rose border-rose text-card"
                : "border-line text-soft hover:border-rose hover:text-rose"
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function RsvpSectionEn() {
  const [form, setForm] = useState({
    name: "",
    attending: "yes" as ToggleValue,
    count: "1",
    afterParty: "yes" as ToggleValue,
    accommodation: "no" as "yes" | "no",
    dietary: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!USE_SUPABASE) {
      setSubmitted(true);
      return;
    }

    setSubmitting(true);
    const attendingValue =
      form.attending === "yes" ? true : form.attending === "no" ? false : null;

    const { error: err } = await supabase!.from("rsvp").insert({
      name: form.name,
      attending: attendingValue,
      guest_count: parseInt(form.count, 10),
      message: form.message || null,
      source: "en",
      after_party: form.afterParty,
      accommodation: form.accommodation === "yes",
      dietary: form.dietary || null,
    });

    if (err) {
      setError("Submission failed. Please try again.");
    } else {
      setSubmitted(true);
    }
    setSubmitting(false);
  }

  if (submitted) {
    return (
      <section className="bg-paper py-16 px-6">
        <div className="max-w-sm mx-auto text-center">
          <SectionHeader en="RSVP" ko="Thank You" />
          <div className="mt-12 py-8">
            <p className="text-4xl mb-4">💌</p>
            <p className="font-serif text-ink-bright text-lg tracking-wide">We got your RSVP!</p>
            <p className="text-soft text-sm mt-2">
              We cannot wait to celebrate with you. 🌸
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-paper py-16 px-6">
      <div className="max-w-sm mx-auto">
        <SectionHeader en="RSVP" ko="Kindly Reply" />

        <RevealWrapper delay={1} className="mt-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs text-soft mb-1 tracking-wider">Full Name</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                className={inputClass}
                placeholder="Your name"
              />
            </div>

            <ToggleGroup
              label="Will you be attending?"
              value={form.attending}
              onChange={(v) => setForm((f) => ({ ...f, attending: v as ToggleValue }))}
              options={[
                { value: "yes", label: "Yes! 🎉" },
                { value: "unsure", label: "Not sure" },
                { value: "no", label: "Regretfully no" },
              ]}
            />

            {form.attending === "yes" && (
              <div>
                <label className="block text-xs text-soft mb-1 tracking-wider">
                  Number of guests (including yourself)
                </label>
                <select
                  value={form.count}
                  onChange={(e) => setForm((f) => ({ ...f, count: e.target.value }))}
                  className={inputClass}
                >
                  {[1, 2, 3, 4, 5].map((n) => (
                    <option key={n} value={String(n)}>
                      {n} {n === 1 ? "person" : "people"}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {form.attending !== "no" && (
              <>
                <ToggleGroup
                  label="We're considering hosting an after-party — would you be interested?"
                  value={form.afterParty}
                  onChange={(v) => setForm((f) => ({ ...f, afterParty: v as ToggleValue }))}
                  options={[
                    { value: "yes", label: "Yes!" },
                    { value: "unsure", label: "Maybe" },
                    { value: "no", label: "No" },
                  ]}
                />

                <ToggleGroup
                  label="Will you need accommodation?"
                  value={form.accommodation}
                  onChange={(v) => setForm((f) => ({ ...f, accommodation: v as "yes" | "no" }))}
                  options={[
                    { value: "yes", label: "Yes please" },
                    { value: "no", label: "I'm sorted" },
                  ]}
                />

                <div>
                  <label className="block text-xs text-soft mb-1 tracking-wider">
                    Dietary restrictions or allergies
                  </label>
                  <input
                    type="text"
                    value={form.dietary}
                    onChange={(e) => setForm((f) => ({ ...f, dietary: e.target.value }))}
                    className={inputClass}
                    placeholder="e.g. vegetarian, nut allergy (optional)"
                  />
                </div>
              </>
            )}

            <div>
              <label className="block text-xs text-soft mb-1 tracking-wider">
                Message for the couple (optional)
              </label>
              <textarea
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                className={`${inputClass} resize-none`}
                placeholder="Share your well wishes 💐"
                rows={3}
                maxLength={300}
              />
            </div>

            {error && <p className="text-rose text-xs px-1">{error}</p>}

            <button
              type="submit"
              disabled={submitting}
              className="w-full border border-rose text-rose hover:bg-rose hover:text-card transition-colors py-3 text-sm tracking-widest disabled:opacity-60"
            >
              {submitting ? "Sending..." : "Send My RSVP 💌"}
            </button>
          </form>
        </RevealWrapper>
      </div>
    </section>
  );
}
