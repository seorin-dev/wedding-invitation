"use client";

import { useEffect, useState, useCallback } from "react";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";

interface PhotoItem {
  name: string;
  signedUrl: string;
}

type AdminState = "login" | "gallery";

export default function AdminPage() {
  const [state, setState] = useState<AdminState>("login");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [photos, setPhotos] = useState<PhotoItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [lightboxUrl, setLightboxUrl] = useState<string | null>(null);
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined" && localStorage.getItem("admin-auth") === "true") {
      setState("gallery");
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

  useEffect(() => {
    if (state === "gallery") loadPhotos();
  }, [state, loadPhotos]);

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    const adminPw = process.env.NEXT_PUBLIC_ADMIN_PASSWORD;
    if (!adminPw) {
      setLoginError("관리자 비밀번호가 설정되지 않았습니다.");
      return;
    }
    if (password === adminPw) {
      localStorage.setItem("admin-auth", "true");
      setState("gallery");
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

  return (
    <div className="min-h-screen bg-paper-deep px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="font-serif text-xl text-ink-bright">하객 사진</h1>
          <div className="flex gap-2">
            <button
              onClick={downloadAll}
              disabled={downloading || photos.length === 0}
              className="border border-line text-soft hover:border-rose hover:text-rose transition-colors px-3 py-1.5 text-xs tracking-widest disabled:opacity-50"
            >
              {downloading ? "압축 중..." : "전체 다운로드"}
            </button>
            <button
              onClick={handleLogout}
              className="border border-line text-soft hover:border-rose hover:text-rose transition-colors px-3 py-1.5 text-xs tracking-widest"
            >
              로그아웃
            </button>
          </div>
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
                  <img
                    src={photo.signedUrl}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-ink opacity-0 group-hover:opacity-30 transition-opacity" />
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
