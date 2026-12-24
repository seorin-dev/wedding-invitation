export default function SectionDivider() {
  return (
    <div className="flex items-center gap-4 px-8 py-6">
      <div className="flex-1 h-px bg-line-soft" />
      <span className="text-rose-soft text-base font-display">❧</span>
      <div className="flex-1 h-px bg-line-soft" />
    </div>
  );
}
