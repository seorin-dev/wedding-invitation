"use client";

import { useEffect, useState } from "react";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import SectionHeader from "@/components/ui/SectionHeader";
import RevealWrapper from "@/components/ui/RevealWrapper";

const USE_SUPABASE = isSupabaseConfigured;

const inputClass = "w-full bg-card border border-line text-ink placeholder:text-faint focus:border-rose outline-none rounded-sm px-4 py-3 text-sm transition-colors";

interface GuestMessage {
  id: number;
  name: string;
  message: string;
  createdAt: string;
}

export default function GuestBookSection() {
  const [messages, setMessages] = useState<GuestMessage[]>([]);
  const [form, setForm] = useState({ name: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!USE_SUPABASE || !supabase) return;
    setLoading(true);
    supabase
      .from("guest_messages")
      .select("id, name, message, created_at")
      .order("created_at", { ascending: false })
      .limit(50)
      .then(({ data, error: err }) => {
        if (err) {
          setError("메시지를 불러오지 못했습니다.");
        } else if (data) {
          setMessages(
            data.map((row) => ({
              id: row.id as number,
              name: row.name as string,
              message: row.message as string,
              createdAt: new Date(row.created_at as string).toLocaleDateString("ko-KR"),
            }))
          );
        }
        setLoading(false);
      });
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim() || !form.message.trim()) return;
    setError(null);

    if (!USE_SUPABASE) {
      setMessages((prev) => [
        {
          id: Date.now(),
          name: form.name,
          message: form.message,
          createdAt: new Date().toLocaleDateString("ko-KR"),
        },
        ...prev,
      ]);
      setForm({ name: "", message: "" });
      return;
    }

    setSubmitting(true);
    const { data, error: err } = await supabase!
      .from("guest_messages")
      .insert({ name: form.name, message: form.message })
      .select("id, name, message, created_at")
      .single();

    if (err) {
      setError("메시지 저장에 실패했습니다. 다시 시도해 주세요.");
    } else if (data) {
      const newMsg: GuestMessage = {
        id: data.id as number,
        name: data.name as string,
        message: data.message as string,
        createdAt: new Date(data.created_at as string).toLocaleDateString("ko-KR"),
      };
      setMessages((prev) => [newMsg, ...prev]);
      setForm({ name: "", message: "" });
    }
    setSubmitting(false);
  }

  return (
    <section className="bg-paper-deep py-16 px-6">
      <div className="max-w-sm mx-auto">
        <SectionHeader en="Guest Book" ko="방명록" />

        <RevealWrapper delay={1} className="mt-8">
          <form onSubmit={handleSubmit} className="space-y-3 mb-8">
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              placeholder="이름"
              maxLength={20}
              className={inputClass}
            />
            <textarea
              required
              value={form.message}
              onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
              placeholder="축하 메시지를 남겨주세요 💐"
              maxLength={200}
              rows={3}
              className={`${inputClass} resize-none`}
            />
            {error && <p className="text-rose text-xs px-1">{error}</p>}
            <button
              type="submit"
              disabled={submitting}
              className="w-full border border-rose text-rose hover:bg-rose hover:text-card transition-colors py-3 text-sm tracking-widest disabled:opacity-60"
            >
              {submitting ? "저장 중..." : "메시지 남기기 ✉️"}
            </button>
          </form>
        </RevealWrapper>

        {loading && (
          <div className="flex justify-center py-6">
            <span className="w-6 h-6 border-2 border-rose border-t-transparent rounded-full animate-spin" />
          </div>
        )}

        {!loading && messages.length > 0 && (
          <div className="space-y-3">
            {messages.map((msg) => (
              <div key={msg.id} className="bg-card border border-line rounded-sm p-4 shadow-sm">
                <div className="flex justify-between items-center mb-1">
                  <span className="font-serif text-ink-bright text-sm tracking-wide">{msg.name}</span>
                  <span className="text-faint text-xs">{msg.createdAt}</span>
                </div>
                <p className="text-soft text-sm leading-relaxed">{msg.message}</p>
              </div>
            ))}
          </div>
        )}

        {!loading && messages.length === 0 && (
          <p className="text-center text-faint text-sm mt-4">
            첫 번째 축하 메시지를 남겨주세요 🌸
          </p>
        )}
      </div>
    </section>
  );
}
