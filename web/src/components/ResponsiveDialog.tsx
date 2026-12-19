import { type ReactNode, useCallback, useEffect, useRef, useState } from "react";
import { useI18n } from "@/i18n/store";

type ResponsiveDialogProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  className?: string;
  layerClassName?: string;
  children: ReactNode;
};

function useIsDesktop(): boolean {
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia("(min-width: 768px)").matches : true,
  );
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = () => setIsDesktop(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return isDesktop;
}

export function ResponsiveDialog({
  open,
  onClose,
  title,
  className = "",
  layerClassName = "",
  children,
}: ResponsiveDialogProps) {
  const { t } = useI18n();
  const isDesktop = useIsDesktop();
  const surfaceRef = useRef<HTMLDivElement>(null);
  const touchStartY = useRef(0);
  const currentTranslateY = useRef(0);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    if (isDesktop) return;
    touchStartY.current = e.touches[0].clientY;
    currentTranslateY.current = 0;
  }, [isDesktop]);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    if (isDesktop || !surfaceRef.current) return;
    const deltaY = e.touches[0].clientY - touchStartY.current;
    if (deltaY > 0) {
      currentTranslateY.current = deltaY;
      surfaceRef.current.style.transform = `translateY(${deltaY}px)`;
      surfaceRef.current.style.transition = "none";
    }
  }, [isDesktop]);

  const handleTouchEnd = useCallback(() => {
    if (isDesktop || !surfaceRef.current) return;
    if (currentTranslateY.current > 96) {
      onClose();
    } else {
      surfaceRef.current.style.transform = "";
      surfaceRef.current.style.transition = "transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)";
    }
    currentTranslateY.current = 0;
  }, [isDesktop, onClose]);

  if (!open) return null;

  return (
    <>
      <div
        className={`dialog-backdrop ${layerClassName}`.trim()}
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        ref={surfaceRef}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        data-dialog-mode={isDesktop ? "dialog" : "sheet"}
        className={`dialog-surface ${className} ${layerClassName}`.trim()}
      >
        {!isDesktop && (
          <div
            className="dialog-drag-handle"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <div className="dialog-drag-bar" />
          </div>
        )}
        <div className="dialog-header">
          <h2 className="dialog-title">{title}</h2>
          <button
            type="button"
            className="dialog-close"
            onClick={onClose}
            aria-label={t.pwa.close}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              <line x1="6" y1="6" x2="18" y2="18" />
              <line x1="18" y1="6" x2="6" y2="18" />
            </svg>
          </button>
        </div>
        <div className="dialog-body">{children}</div>
      </div>
    </>
  );
}
