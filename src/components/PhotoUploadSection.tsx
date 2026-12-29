"use client";

import { useRef, useState } from "react";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import SectionHeader from "@/components/ui/SectionHeader";
import RevealWrapper from "@/components/ui/RevealWrapper";

interface PreviewFile {
  file: File;
  url: string;
}

type UploadState = "idle" | "uploading" | "success" | "error";

const MAX_FILES = 10;

export default function PhotoUploadSection() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [name, setName] = useState("");
  const [previews, setPreviews] = useState<PreviewFile[]>([]);
  const [dragOver, setDragOver] = useState(false);
  const [uploadState, setUploadState] = useState<UploadState>("idle");
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);

  function showToast(message: string, type: "success" | "error") {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  }

  function addFiles(files: FileList | File[]) {
    const arr = Array.from(files).filter((f) => f.type.startsWith("image/"));
    const remaining = MAX_FILES - previews.length;
    const toAdd = arr.slice(0, remaining).map((file) => ({
      file,
      url: URL.createObjectURL(file),
    }));
    setPreviews((prev) => [...prev, ...toAdd]);
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    if (e.target.files) addFiles(e.target.files);
    e.target.value = "";
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files) addFiles(e.dataTransfer.files);
  }

  function removePreview(index: number) {
    setPreviews((prev) => {
      URL.revokeObjectURL(prev[index].url);
      return prev.filter((_, i) => i !== index);
    });
  }

  async function handleUpload() {
    if (!supabase || previews.length === 0 || name.trim() === "") return;
    setUploadState("uploading");

    const failed: string[] = [];
    const guest = encodeURIComponent(name.trim());
    for (const { file } of previews) {
      const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
      const path = `${guest}__${Date.now()}_${safeName}`;
      const { error } = await supabase.storage
        .from("guest-photos")
        .upload(path, file, { cacheControl: "3600", upsert: false });
      if (error) failed.push(file.name);
    }

    previews.forEach((p) => URL.revokeObjectURL(p.url));
    setPreviews([]);

    if (failed.length === 0) {
      setUploadState("success");
      setName("");
      showToast("소중한 사진 감사해요 💕", "success");
    } else {
      setUploadState("error");
      showToast(`${failed.length}개 사진 업로드에 실패했습니다.`, "error");
    }
  }

  return (
    <section className="bg-paper py-16 px-6">
      <div className="max-w-sm mx-auto">
        <SectionHeader en="Share Your Memories" ko="추억 남기기" />

        <RevealWrapper delay={1} className="mt-8">
          <p className="text-soft text-sm text-center mb-2">
            결혼식에서 찍은 사진을 공유해 주세요 🌸
          </p>
          <p className="text-rose text-sm text-center mb-6">
            사진을 남겨주시면 사진을 골라서 선물을 드립니다 🎁
          </p>

          {!isSupabaseConfigured ? (
            <div className="border border-line rounded-sm p-8 text-center bg-card">
              <p className="text-soft text-sm">현재 사진 업로드가 준비 중입니다</p>
              <p className="text-faint text-xs mt-1">곧 이용하실 수 있습니다 💕</p>
            </div>
          ) : (
            <>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="성함 (누가 남긴 사진인지 구분돼요)"
                maxLength={20}
                className="w-full mb-3 bg-card border border-line rounded-sm px-4 py-2.5 text-sm text-ink placeholder:text-faint focus:border-rose focus:outline-none"
              />

              <div
                className={`border-2 border-dashed rounded-sm p-8 text-center cursor-pointer transition-colors ${
                  dragOver ? "border-rose bg-paper-deep" : "border-line hover:border-rose"
                }`}
                onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  className="hidden"
                  onChange={handleFileChange}
                />
                <p className="text-soft text-sm">
                  {previews.length >= MAX_FILES
                    ? `최대 ${MAX_FILES}장까지 선택 가능합니다`
                    : "사진을 드래그하거나 클릭하여 선택"}
                </p>
                <p className="text-faint text-xs mt-1">최대 {MAX_FILES}장</p>
              </div>

              {previews.length > 0 && (
                <div className="mt-4 grid grid-cols-3 gap-2">
                  {previews.map((preview, i) => (
                    <div key={i} className="relative aspect-square">
                      <img
                        src={preview.url}
                        alt=""
                        className="w-full h-full object-cover rounded-sm border border-line"
                      />
                      <button
                        onClick={() => removePreview(i)}
                        className="absolute top-1 right-1 bg-card border border-line text-ink text-xs w-5 h-5 rounded-full flex items-center justify-center leading-none"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {previews.length > 0 && (
                <>
                  <button
                    onClick={handleUpload}
                    disabled={uploadState === "uploading" || name.trim() === ""}
                    className="mt-4 w-full border border-rose text-rose hover:bg-rose hover:text-card transition-colors py-2.5 text-sm tracking-widest disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-rose"
                  >
                    {uploadState === "uploading"
                      ? "업로드 중..."
                      : `사진 ${previews.length}장 업로드`}
                  </button>
                  {name.trim() === "" && (
                    <p className="text-faint text-xs text-center mt-2">성함을 입력하면 업로드할 수 있어요</p>
                  )}
                </>
              )}
            </>
          )}
        </RevealWrapper>
      </div>

      {toast && (
        <div
          className={`fixed bottom-24 left-1/2 -translate-x-1/2 z-[70] px-5 py-3 rounded-sm shadow-lg text-sm tracking-wide ${
            toast.type === "success"
              ? "bg-card border border-rose text-rose"
              : "bg-card border border-line text-soft"
          }`}
        >
          {toast.message}
        </div>
      )}
    </section>
  );
}
