import { InstallGuideSheet } from "@/components/InstallGuideSheet";
import { useGame } from "@/hooks/useGame";
import { usePWA } from "@/hooks/usePWA";
import { useI18n } from "@/i18n/store";

export function InstallBanner() {
  const { needsUpdate, isIOS, isInstalled, dismissed, installPrompt, showIOSGuide } = usePWA();
  const promptInstall = usePWA((s) => s.promptInstall);
  const updateApp = usePWA((s) => s.updateApp);
  const dismiss = usePWA((s) => s.dismiss);
  const setShowIOSGuide = usePWA((s) => s.setShowIOSGuide);
  const { t } = useI18n();
  const hasPlayed = useGame((s) => s.moveLog.length > 0);

  const canShowInstall = !isInstalled && !dismissed && (!!installPrompt || isIOS);

  return (
    <>
      <InstallGuideSheet open={showIOSGuide} onClose={() => setShowIOSGuide(false)} />

      {needsUpdate && (
        <div
          style={{
            position: "fixed",
            bottom: 0,
            left: 0,
            right: 0,
            zIndex: 999,
            padding: "0 12px calc(12px + env(safe-area-inset-bottom, 0px))",
          }}
        >
          <div
            style={{
              maxWidth: 480,
              marginInline: "auto",
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "10px 12px",
              background: "var(--paper-elevated)",
              border: "1px solid var(--glass-border)",
              borderRadius: 14,
              boxShadow: "var(--shadow-card)",
            }}
          >
            <span style={{ flex: 1, fontWeight: 600, fontSize: "0.85rem", color: "var(--ink)" }}>
              {t.pwa.updateAvailable}
            </span>
            <button type="button" className="btn-primary" style={{ height: 34, fontSize: "0.8rem" }} onClick={updateApp}>
              {t.pwa.updateAction}
            </button>
          </div>
        </div>
      )}

      {canShowInstall && hasPlayed && !needsUpdate && (
        <div
          style={{
            position: "fixed",
            bottom: 0,
            left: 0,
            right: 0,
            zIndex: 999,
            padding: "0 12px calc(12px + env(safe-area-inset-bottom, 0px))",
          }}
        >
          <div
            style={{
              maxWidth: 480,
              marginInline: "auto",
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "10px 12px",
              background: "var(--paper-elevated)",
              border: "1px solid var(--glass-border)",
              borderRadius: 14,
              boxShadow: "var(--shadow-card)",
            }}
          >
            <img src="/icon-192.png" alt="" width={34} height={34} style={{ borderRadius: 8, flexShrink: 0 }} />
            <span style={{ flex: 1, minWidth: 0, fontWeight: 600, fontSize: "0.84rem", color: "var(--ink)" }}>
              {t.pwa.installTitle}
            </span>
            <button
              type="button"
              className="btn-primary"
              style={{ height: 34, fontSize: "0.78rem", padding: "0 12px" }}
              onClick={() => (isIOS ? setShowIOSGuide(true) : void promptInstall())}
            >
              {t.pwa.installAction}
            </button>
            <button
              type="button"
              aria-label={t.pwa.dismiss}
              onClick={dismiss}
              style={{
                background: "none",
                border: "none",
                padding: 4,
                cursor: "pointer",
                color: "var(--ink-muted)",
                fontSize: "1rem",
                lineHeight: 1,
                flexShrink: 0,
              }}
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </>
  );
}
