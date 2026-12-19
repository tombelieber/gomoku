import { useCallback, useEffect, useRef, useState } from "react";
import { useI18n } from "@/i18n/store";
import { LOCALE_LABELS, SUPPORTED_LOCALES } from "@/i18n/types";

export function LanguageSwitcher() {
  const { locale, setLocale } = useI18n();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const handleClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) close();
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [open, close]);

  return (
    <div ref={ref} style={{ position: "relative", width: "100%" }}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Language"
        aria-expanded={open}
        data-testid="language-selector"
        style={{
          width: "100%",
          fontFamily: "var(--ui-font)",
          fontSize: "1rem",
          padding: "10px 36px 10px 14px",
          borderRadius: 10,
          border: "1px solid var(--glass-border)",
          background: "var(--surface-control)",
          color: "var(--ink)",
          cursor: "pointer",
          textAlign: "left",
          position: "relative",
        }}
      >
        {LOCALE_LABELS[locale]}
        <svg
          style={{
            position: "absolute",
            right: 12,
            top: "50%",
            transform: `translateY(-50%) rotate(${open ? "180deg" : "0"})`,
            transition: "transform 0.2s",
          }}
          width="12"
          height="12"
          viewBox="0 0 8 8"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="1.5"
        >
          <path d="M0 2l4 4 4-4" />
        </svg>
      </button>

      {open && (
        <div
          style={{
            position: "absolute",
            bottom: "calc(100% + 4px)",
            left: 0,
            right: 0,
            background: "var(--paper-elevated)",
            border: "1px solid var(--glass-border)",
            borderRadius: 12,
            boxShadow: "var(--shadow-card)",
            maxHeight: 220,
            overflowY: "auto",
            zIndex: 20,
            padding: "4px 0",
          }}
        >
          {SUPPORTED_LOCALES.map((loc) => {
            const isActive = loc === locale;
            return (
              <button
                key={loc}
                type="button"
                onClick={() => {
                  setLocale(loc);
                  close();
                }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  width: "100%",
                  fontFamily: "var(--ui-font)",
                  fontSize: "0.95rem",
                  padding: "10px 14px",
                  border: "none",
                  background: isActive ? "var(--accent-soft)" : "transparent",
                  color: isActive ? "var(--ink)" : "var(--ink-light)",
                  fontWeight: isActive ? 650 : 400,
                  cursor: "pointer",
                  textAlign: "left",
                }}
              >
                <span>{LOCALE_LABELS[loc]}</span>
                {isActive && (
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="var(--accent)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
