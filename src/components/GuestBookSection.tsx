"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";

const USE_SUPABASE = isSupabaseConfigured;

interface GuestMessage {
  id: number;
  name: string;
  message: string;
  createdAt: string;
}

export default function GuestBookSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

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
    <section ref={ref} className="bg-bg py-16">
      <div className="section-wrapper">
        <motion.h2
          className="text-primary text-2xl mb-8 text-center font-light tracking-widest"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          GUEST BOOK
        </motion.h2>

        <motion.form
          onSubmit={handleSubmit}
          className="space-y-3 mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            placeholder="이름"
            maxLength={20}
            className="w-full border border-primary/30 rounded-xl px-4 py-3 text-wedding-text focus:outline-none focus:border-primary transition-colors text-sm"
          />
          <textarea
            required
            value={form.message}
            onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
            placeholder="축하 메시지를 남겨주세요 💐"
            maxLength={200}
            rows={3}
            className="w-full border border-primary/30 rounded-xl px-4 py-3 text-wedding-text focus:outline-none focus:border-primary transition-colors text-sm resize-none"
          />
          {error && <p className="text-red-400 text-xs px-1">{error}</p>}
          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-secondary text-wedding-text py-3 rounded-xl text-sm font-medium shadow hover:shadow-md transition-all disabled:opacity-60"
          >
            {submitting ? "저장 중..." : "메시지 남기기 ✉️"}
          </button>
        </motion.form>

        {loading && (
          <div className="flex justify-center py-6">
            <span className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        )}

        {!loading && messages.length > 0 && (
          <motion.div
            className="space-y-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {messages.map((msg) => (
              <div key={msg.id} className="bg-white rounded-xl p-4 shadow-sm">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-wedding-text font-medium text-sm">{msg.name}</span>
                  <span className="text-wedding-text/40 text-xs">{msg.createdAt}</span>
                </div>
                <p className="text-wedding-text/70 text-sm leading-relaxed">{msg.message}</p>
              </div>
            ))}
          </motion.div>
        )}

        {!loading && messages.length === 0 && (
          <p className="text-center text-wedding-text/40 text-sm">
            첫 번째 축하 메시지를 남겨주세요 🌸
          </p>
        )}
      </div>
    </section>
  );
}
