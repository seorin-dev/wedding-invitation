"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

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

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim() || !form.message.trim()) return;
    // TODO: 실제 저장 로직 연결 (Supabase 등)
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
          <button
            type="submit"
            className="w-full bg-secondary text-wedding-text py-3 rounded-xl text-sm font-medium shadow hover:shadow-md transition-all"
          >
            메시지 남기기 ✉️
          </button>
        </motion.form>

        {messages.length > 0 && (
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

        {messages.length === 0 && (
          <p className="text-center text-wedding-text/40 text-sm">
            첫 번째 축하 메시지를 남겨주세요 🌸
          </p>
        )}
      </div>
    </section>
  );
}
