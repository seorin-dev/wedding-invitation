"use client";

import { useEffect, useState, useCallback } from "react";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";

interface PhotoItem {
  name: string;
  signedUrl: string;
}

interface RsvpItem {
  id: string;
  name: string;
  attending: boolean | null;
  guest_count: number;
  after_party: string | null;
  accommodation: boolean | null;
  dietary: string | null;
  message: string | null;
  created_at: string;
}

interface GuestMessage {
  id: string;
  name: string;
  message: string;
  created_at: string;
}

function uploaderName(path: string): string {
  const file = path.split("/").pop() ?? path;
  const idx = file.indexOf("__");
  if (idx <= 0) return "";
  try {
    return decodeURIComponent(file.slice(0, idx));
  } catch {
    return file.slice(0, idx);
  }
}

type AdminState = "login" | "main";
type TabType = "photos" | "rsvp" | "guestbook";
type RsvpFilter = "all" | "yes" | "maybe" | "no";

export default function AdminPage() {
  const [state, setState] = useState<AdminState>("login");
  const [tab, setTab] = useState<TabType>("photos");
  const [rsvpFilter, setRsvpFilter] = useState<RsvpFilter>("all");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [photos, setPhotos] = useState<PhotoItem[]>([]);
  const [rsvpList, setRsvpList] = useState<RsvpItem[]>([]);
  const [messages, setMessages] = useState<GuestMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [lightboxUrl, setLightboxUrl] = useState<string | null>(null);
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined" && localStorage.getItem("admin-auth") === "true") {
      setState("main");
    }
  }, []);

  const loadPhotos = useCallback(async () => {
    if (!supabase) return;
    setLoading(true);
    const { data: objects, error } = await supabase.storage.from("guest-photos").list("", {
      limit: 200,
      offset: 0,
      sortBy: { column: "created_at", order: "desc" },
    });
    if (error || !objects) {
      setLoading(false);
      return;
    }
    const names = objects.map((o) => o.name);
    if (names.length === 0) {
      setPhotos([]);
      setLoading(false);
      return;
    }
    const { data: signed } = await supabase.storage
      .from("guest-photos")
      .createSignedUrls(names, 3600);
    if (signed) {
      setPhotos(
        signed
          .filter((s) => s.signedUrl && s.path)
          .map((s) => ({ name: s.path as string, signedUrl: s.signedUrl as string }))
      );
    }
    setLoading(false);
  }, []);

  const loadRsvp = useCallback(async () => {
    if (!supabase) return;
    setLoading(true);
    const { data } = await supabase
      .from("rsvp")
      .select("*")
      .order("created_at", { ascending: false });
    setRsvpList((data as RsvpItem[]) ?? []);
    setLoading(false);
  }, []);

  const loadMessages = useCallback(async () => {
    if (!supabase) return;
    setLoading(true);
    const { data } = await supabase
      .from("guest_messages")
      .select("id, name, message, created_at")
      .order("created_at", { ascending: false });
    setMessages((data as GuestMessage[]) ?? []);
    setLoading(false);
  }, []);

  useEffect(() => {
    if (state !== "main") return;
    if (tab === "photos") loadPhotos();
    else if (tab === "rsvp") loadRsvp();
    else if (tab === "guestbook") loadMessages();
  }, [state, tab, loadPhotos, loadRsvp, loadMessages]);

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    const adminPw = process.env.NEXT_PUBLIC_ADMIN_PASSWORD;
    if (!adminPw) {
      setLoginError("관리자 비밀번호가 설정되지 않았습니다.");
      return;
    }
    if (password === adminPw) {
      localStorage.setItem("admin-auth", "true");
      setState("main");
      setLoginError("");
    } else {
      setLoginError("비밀번호가 올바르지 않습니다.");
    }
  }

  function handleLogout() {
    localStorage.removeItem("admin-auth");
    setState("login");
    setPassword("");
    setPhotos([]);
    setRsvpList([]);
    setMessages([]);
  }

  async function downloadSingle(photo: PhotoItem) {
    const res = await fetch(photo.signedUrl);
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = photo.name.split("/").pop() ?? "photo.jpg";
    a.click();
    URL.revokeObjectURL(url);
  }

  async function downloadAll() {
    if (photos.length === 0) return;
    setDownloading(true);
    const JSZip = (await import("jszip")).default;
    const zip = new JSZip();
    await Promise.all(
      photos.map(async (photo) => {
        const res = await fetch(photo.signedUrl);
        const blob = await res.blob();
        const filename = photo.name.split("/").pop() ?? "photo.jpg";
        zip.file(filename, blob);
      })
    );
    const content = await zip.generateAsync({ type: "blob" });
    const url = URL.createObjectURL(content);
    const a = document.createElement("a");
    a.href = url;
    a.download = "guest-photos.zip";
    a.click();
    URL.revokeObjectURL(url);
    setDownloading(false);
  }

  async function deleteMessage(id: string) {
    if (!supabase) return;
    await supabase.from("guest_messages").delete().eq("id", id);
    setMessages((prev) => prev.filter((m) => m.id !== id));
  }

  if (!isSupabaseConfigured) {
    return (
      <div className="min-h-screen bg-paper-deep flex items-center justify-center">
        <div className="bg-card border border-line rounded-sm p-8 text-center max-w-xs">
          <p className="text-soft text-sm">Supabase 설정 필요</p>
          <p className="text-faint text-xs mt-2">
            .env.local에 Supabase 환경변수를 설정해 주세요.
          </p>
        </div>
      </div>
    );
  }

  if (state === "login") {
    return (
      <div className="min-h-screen bg-paper-deep flex items-center justify-center px-6">
        <div className="bg-card border border-line rounded-sm p-8 w-full max-w-xs">
          <h1 className="font-serif text-xl text-ink-bright text-center mb-6">관리자</h1>
          <form onSubmit={handleLogin} className="flex flex-col gap-3">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="비밀번호"
              className="bg-card border border-line text-ink placeholder:text-faint px-3 py-2.5 text-sm outline-none focus:border-rose"
              autoFocus
            />
            {loginError && <p className="text-rose text-xs">{loginError}</p>}
            <button
              type="submit"
              className="border border-rose text-rose hover:bg-rose hover:text-card transition-colors py-2.5 text-sm tracking-widest"
            >
              로그인
            </button>
          </form>
        </div>
      </div>
    );
  }

  const attendingGuests = rsvpList.filter((r) => r.attending === true);
  const undecidedGuests = rsvpList.filter((r) => r.attending === null);
  const declinedGuests = rsvpList.filter((r) => r.attending === false);
  const totalGuestCount = attendingGuests.reduce((sum, r) => sum + (r.guest_count ?? 0), 0);
  const afterPartyCount = rsvpList.filter((r) => r.after_party && r.after_party !== "no").length;
  const accommodationCount = rsvpList.filter((r) => r.accommodation === true).length;

  const filteredRsvp = rsvpList.filter((r) => {
    if (rsvpFilter === "yes") return r.attending === true;
    if (rsvpFilter === "maybe") return r.attending === null;
    if (rsvpFilter === "no") return r.attending === false;
    return true;
  });

  return (
    <div className="min-h-screen bg-paper-deep px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="font-serif text-xl text-ink-bright">관리자</h1>
          <button
            onClick={handleLogout}
            className="border border-line text-soft hover:border-rose hover:text-rose transition-colors px-3 py-1.5 text-xs tracking-widest"
          >
            로그아웃
          </button>
        </div>

        {/* 탭 */}
        <div className="flex border-b border-line mb-6">
          {(["photos", "rsvp", "guestbook"] as TabType[]).map((t) => {
            const labels: Record<TabType, string> = { photos: "사진", rsvp: "RSVP", guestbook: "방명록" };
            return (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`px-5 py-2.5 text-sm tracking-widest transition-colors ${
                  tab === t
                    ? "border-b-2 border-rose text-rose -mb-px"
                    : "text-soft hover:text-ink"
                }`}
              >
                {labels[t]}
              </button>
            );
          })}
        </div>

        {/* 사진 탭 */}
        {tab === "photos" && (
          <>
            <div className="flex justify-end mb-4">
              <button
                onClick={downloadAll}
                disabled={downloading || photos.length === 0}
                className="border border-line text-soft hover:border-rose hover:text-rose transition-colors px-3 py-1.5 text-xs tracking-widest disabled:opacity-50"
              >
                {downloading ? "압축 중..." : "전체 다운로드"}
              </button>
            </div>
            {loading ? (
              <p className="text-soft text-sm text-center py-16">불러오는 중...</p>
            ) : photos.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-soft text-sm">아직 업로드된 사진이 없습니다</p>
              </div>
            ) : (
              <>
                <p className="text-faint text-xs mb-4">총 {photos.length}장</p>
                <div className="grid grid-cols-2 gap-2">
                  {photos.map((photo, i) => (
                    <div
                      key={i}
                      className="relative group aspect-square bg-card border border-line rounded-sm overflow-hidden cursor-pointer"
                      onClick={() => setLightboxUrl(photo.signedUrl)}
                    >
                      <img src={photo.signedUrl} alt="" className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-ink opacity-0 group-hover:opacity-30 transition-opacity" />
                      {uploaderName(photo.name) && (
                        <span className="absolute top-1 left-1 bg-ink/70 text-paper text-[10px] px-1.5 py-0.5 rounded-sm max-w-[90%] truncate">
                          {uploaderName(photo.name)}
                        </span>
                      )}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          downloadSingle(photo);
                        }}
                        className="absolute bottom-2 right-2 bg-card border border-line text-ink text-xs px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        저장
                      </button>
                    </div>
                  ))}
                </div>
              </>
            )}
          </>
        )}

        {/* RSVP 탭 */}
        {tab === "rsvp" && (
          <>
            {/* 요약 카드 */}
            <div className="grid grid-cols-3 gap-2 mb-6">
              <div className="bg-card border border-line rounded-sm p-3 text-center">
                <p className="text-faint text-xs mb-1">총 응답</p>
                <p className="text-ink-bright text-lg font-medium">{rsvpList.length}건</p>
              </div>
              <div className="bg-card border border-line rounded-sm p-3 text-center">
                <p className="text-faint text-xs mb-1">참석 인원</p>
                <p className="text-rose text-lg font-medium">{totalGuestCount}명</p>
              </div>
              <div className="bg-card border border-line rounded-sm p-3 text-center">
                <p className="text-faint text-xs mb-1">불참</p>
                <p className="text-soft text-lg font-medium">{declinedGuests.length}명</p>
              </div>
              <div className="bg-card border border-line rounded-sm p-3 text-center">
                <p className="text-faint text-xs mb-1">미정</p>
                <p className="text-soft text-lg font-medium">{undecidedGuests.length}명</p>
              </div>
              <div className="bg-card border border-line rounded-sm p-3 text-center">
                <p className="text-faint text-xs mb-1">애프터파티</p>
                <p className="text-ink text-lg font-medium">{afterPartyCount}명</p>
              </div>
              <div className="bg-card border border-line rounded-sm p-3 text-center">
                <p className="text-faint text-xs mb-1">숙박 필요</p>
                <p className="text-ink text-lg font-medium">{accommodationCount}명</p>
              </div>
            </div>

            {/* 필터 버튼 */}
            <div className="flex gap-2 mb-4">
              {([
                { key: "all", label: "전체" },
                { key: "yes", label: "참석" },
                { key: "maybe", label: "미정" },
                { key: "no", label: "불참" },
              ] as { key: RsvpFilter; label: string }[]).map(({ key, label }) => (
                <button
                  key={key}
                  onClick={() => setRsvpFilter(key)}
                  className={`px-3 py-1.5 text-xs tracking-widest border transition-colors ${
                    rsvpFilter === key
                      ? "border-rose text-rose"
                      : "border-line text-soft hover:border-rose hover:text-rose"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {loading ? (
              <p className="text-soft text-sm text-center py-16">불러오는 중...</p>
            ) : filteredRsvp.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-soft text-sm">RSVP 응답이 없습니다</p>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {filteredRsvp.map((r) => (
                  <div key={r.id} className="bg-card border border-line rounded-sm p-4">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <span className="text-sm font-medium text-ink-bright">{r.name}</span>
                      {r.attending === true ? (
                        <span className="text-xs px-2 py-0.5 rounded-full bg-green-100 text-green-700 flex-shrink-0">참석</span>
                      ) : r.attending === false ? (
                        <span className="text-xs px-2 py-0.5 rounded-full bg-red-100 text-red-600 flex-shrink-0">불참</span>
                      ) : (
                        <span className="text-xs px-2 py-0.5 rounded-full bg-yellow-100 text-yellow-700 flex-shrink-0">미정</span>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-soft mb-2">
                      <span>인원 {r.guest_count ?? "-"}명</span>
                      {r.after_party && r.after_party !== "no" && (
                        <span>애프터파티 {r.after_party}</span>
                      )}
                      {r.accommodation === true && <span>숙박 필요</span>}
                      {r.dietary && <span>식이제한: {r.dietary}</span>}
                    </div>
                    {r.message && (
                      <p className="text-xs text-soft italic border-t border-line pt-2 mt-2">{r.message}</p>
                    )}
                    <p className="text-xs text-faint mt-2">
                      {r.created_at ? new Date(r.created_at).toLocaleString("ko-KR") : ""}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {/* 방명록 탭 */}
        {tab === "guestbook" && (
          <>
            {loading ? (
              <p className="text-soft text-sm text-center py-16">불러오는 중...</p>
            ) : messages.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-soft text-sm">방명록이 없습니다</p>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {messages.map((msg) => (
                  <div key={msg.id} className="bg-card border border-line rounded-sm p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-ink-bright font-medium">{msg.name}</p>
                        <p className="text-sm text-soft mt-1 leading-relaxed">{msg.message}</p>
                        <p className="text-xs text-faint mt-2">
                          {msg.created_at ? new Date(msg.created_at).toLocaleString("ko-KR") : ""}
                        </p>
                      </div>
                      <button
                        onClick={() => deleteMessage(msg.id)}
                        className="border border-line text-faint hover:border-rose hover:text-rose transition-colors px-2 py-1 text-xs flex-shrink-0"
                      >
                        삭제
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>

      {lightboxUrl && (
        <div
          className="fixed inset-0 z-[80] bg-ink flex items-center justify-center cursor-pointer"
          style={{ opacity: 0.97 }}
          onClick={() => setLightboxUrl(null)}
        >
          <img
            src={lightboxUrl}
            alt=""
            className="max-w-full max-h-full object-contain p-4"
            onClick={(e) => e.stopPropagation()}
          />
          <button
            className="absolute top-4 right-4 text-paper text-2xl leading-none"
            onClick={() => setLightboxUrl(null)}
          >
            ✕
          </button>
        </div>
      )}
    </div>
  );
}
