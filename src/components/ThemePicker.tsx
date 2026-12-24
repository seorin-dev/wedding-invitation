"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { themes, type ThemeId } from "@/lib/themes";
import { applyTheme, getInitialThemeId } from "@/lib/themeUtils";

export default function ThemePicker() {
  const [open, setOpen] = useState(false);
  const [currentId, setCurrentId] = useState<ThemeId>("warm-paper");
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setCurrentId(getInitialThemeId());
  }, []);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  function handleSelect(themeId: ThemeId) {
    const theme = themes.find((t) => t.id === themeId);
    if (!theme) return;
    applyTheme(theme);
    setCurrentId(themeId);
    setOpen(false);
  }

  return (
    <div ref={containerRef} className="fixed bottom-20 right-4 z-[60] flex flex-col items-end gap-2">
      <AnimatePresence>
        {open && (
          <motion.div
            className="flex flex-col gap-2"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.2 }}
          >
            {themes.map((theme) => (
              <motion.button
                key={theme.id}
                onClick={() => handleSelect(theme.id)}
                className="flex items-center gap-2 bg-card border border-line rounded-sm px-3 py-2 shadow-md text-left hover:border-rose transition-colors"
                whileHover={{ x: -2 }}
              >
                <span className="text-base">{theme.emoji}</span>
                <div className="flex gap-1">
                  <div
                    className="w-3 h-3 rounded-full border border-line"
                    style={{ backgroundColor: theme.vars["--paper"] }}
                  />
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: theme.vars["--rose"] }}
                  />
                </div>
                <span className="text-xs text-ink font-sans tracking-wider whitespace-nowrap">
                  {theme.name}
                </span>
                {currentId === theme.id && (
                  <span className="text-rose text-xs ml-1">✓</span>
                )}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setOpen((v) => !v)}
        className="w-10 h-10 rounded-full bg-card border border-line shadow-md flex items-center justify-center text-lg"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        title="테마 변경"
      >
        🎨
      </motion.button>
    </div>
  );
}
