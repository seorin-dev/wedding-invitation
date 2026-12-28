"use client";

import { useEffect, useState } from "react";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import SectionHeader from "@/components/ui/SectionHeader";
import RevealWrapper from "@/components/ui/RevealWrapper";

const USE_SUPABASE = isSupabaseConfigured;

const inputClass =
  "w-full bg-card border border-line text-ink placeholder:text-faint focus:border-rose outline-none rounded-sm px-4 py-3 text-sm transition-colors";

interface GuestMessage {
  id: number;
  name: string;
  message: string;
  createdAt: string;
  passwordHash?: string; // btoa(4자리 비밀번호)
}

interface DeleteState {
  input: string;
  error: boolean;
}

export default function GuestBookSection() {
  const [messages, setMessages] = useState<GuestMessage[]>([]);
  const [form, setForm] = useState({ name: "", message: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [deleteStates, setDeleteStates] = useState<Record<number, DeleteState>>({});

  useEffect(() => {
    if (!USE_SUPABASE || !supabase) return;
    setLoading(true);
    supabase
      .from("guest_messages")
      .select("id, name, message, created_at, password_hash")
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
              passwordHash: (row.password_hash as string | null) ?? undefined,
            }))
          );
        }
        setLoading(false);
      });
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim() || !form.message.trim() || form.password.length !== 4) return;
    setError(null);
    const passwordHash = btoa(form.password);

    if (!USE_SUPABASE) {
      setMessages((prev) => [
        {
          id: Date.now(),
          name: form.name,
          message: form.message,
          createdAt: new Date().toLocaleDateString("ko-KR"),
          passwordHash,
        },
        ...prev,
      ]);
      setForm({ name: "", message: "", password: "" });
      return;
    }

    setSubmitting(true);
    const { data, error: err } = await supabase!
      .from("guest_messages")
      .insert({ name: form.name, message: form.message, password_hash: passwordHash })
      .select("id, name, message, created_at, password_hash")
      .single();

    if (err) {
      setError("메시지 저장에 실패했습니다. 다시 시도해 주세요.");
    } else if (data) {
      setMessages((prev) => [
        {
          id: data.id as number,
          name: data.name as string,
          message: data.message as string,
          createdAt: new Date(data.created_at as string).toLocaleDateString("ko-KR"),
          passwordHash: (data.password_hash as string | null) ?? undefined,
        },
        ...prev,
      ]);
      setForm({ name: "", message: "", password: "" });
    }
    setSubmitting(false);
  }

  function startDelete(id: number) {
    setDeleteStates((prev) => ({ ...prev, [id]: { input: "", error: false } }));
  }

  function cancelDelete(id: number) {
    setDeleteStates((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  }

  async function confirmDelete(msg: GuestMessage) {
    const state = deleteStates[msg.id];
    if (!state) return;

    if (btoa(state.input) !== msg.passwordHash) {
      setDeleteStates((prev) => ({
        ...prev,
        [msg.id]: { ...prev[msg.id], error: true },
      }));
      return;
    }

    if (USE_SUPABASE && supabase) {
      await supabase.from("guest_messages").delete().eq("id", msg.id);
    }
    setMessages((prev) => prev.filter((m) => m.id !== msg.id));
    cancelDelete(msg.id);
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
            <input
              type="password"
              inputMode="numeric"
              required
              value={form.password}
              onChange={(e) =>
                setForm((f) => ({
                  ...f,
                  password: e.target.value.replace(/\D/g, "").slice(0, 4),
                }))
              }
              placeholder="비밀번호 4자리 (삭제 시 필요)"
              maxLength={4}
              className={inputClass}
            />
            {error && <p className="text-rose text-xs px-1">{error}</p>}
            <button
              type="submit"
              disabled={submitting || form.password.length !== 4}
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
            {messages.map((msg) => {
              const ds = deleteStates[msg.id];
              return (
                <div key={msg.id} className="bg-card border border-line rounded-sm p-4 shadow-sm">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-serif text-ink-bright text-sm tracking-wide">
                      {msg.name}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="text-faint text-xs">{msg.createdAt}</span>
                      {msg.passwordHash && !ds && (
                        <button
                          onClick={() => startDelete(msg.id)}
                          className="text-faint text-xs hover:text-rose transition-colors"
                          aria-label="삭제"
                        >
                          ✕
                        </button>
                      )}
                    </div>
                  </div>
                  <p className="text-soft text-sm leading-relaxed">{msg.message}</p>

                  {/* 삭제 확인 인라인 */}
                  {ds && (
                    <div className="mt-3 pt-3 border-t border-line flex gap-2">
                      <input
                        type="password"
                        inputMode="numeric"
                        value={ds.input}
                        onChange={(e) =>
                          setDeleteStates((prev) => ({
                            ...prev,
                            [msg.id]: {
                              input: e.target.value.replace(/\D/g, "").slice(0, 4),
                              error: false,
                            },
                          }))
                        }
                        placeholder="비밀번호 4자리"
                        maxLength={4}
                        className={`flex-1 bg-paper-deep border ${
                          ds.error ? "border-rose" : "border-line"
                        } text-ink text-xs rounded-sm px-3 py-2 outline-none focus:border-rose`}
                      />
                      <button
                        onClick={() => confirmDelete(msg)}
                        className="border border-rose text-rose text-xs px-3 py-2 rounded-sm hover:bg-rose hover:text-card transition-colors"
                      >
                        삭제
                      </button>
                      <button
                        onClick={() => cancelDelete(msg.id)}
                        className="border border-line text-soft text-xs px-3 py-2 rounded-sm hover:border-rose hover:text-rose transition-colors"
                      >
                        취소
                      </button>
                    </div>
                  )}
                  {ds?.error && (
                    <p className="text-rose text-xs mt-1">비밀번호가 일치하지 않습니다.</p>
                  )}
                </div>
              );
            })}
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
