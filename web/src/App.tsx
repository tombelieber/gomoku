import { useEffect, useState } from "react";
import { Board } from "@/components/Board";
import { GameControls } from "@/components/GameControls";
import { GameEndOverlay } from "@/components/GameEndOverlay";
import { InstallBanner } from "@/components/InstallBanner";
import { ReplayControls } from "@/components/ReplayControls";
import { SettingsSheet } from "@/components/SettingsSheet";
import { ToastHost } from "@/components/Toast";
import { useGame } from "@/hooks/useGame";
import { usePWA } from "@/hooks/usePWA";
import { useReplay } from "@/hooks/useReplay";
import { useTheme } from "@/hooks/useTheme";
import { useI18n } from "@/i18n/store";

declare const APP_VERSION: string;

export default function App() {
  const init = useGame((s) => s.init);
  const destroy = useGame((s) => s.destroy);
  const replayRecord = useReplay((s) => s.record);
  const replayBoard = useReplay((s) => s.board);
  const replayStep = useReplay((s) => s.step);
  const setShowIOSGuide = usePWA((s) => s.setShowIOSGuide);
  const isInstalled = usePWA((s) => s.isInstalled);
  const { mode: themeMode, resolved: resolvedTheme, setMode: setThemeMode } = useTheme();
  const { t, locale } = useI18n();
  const isCJK = /^(zh|ja|ko)/.test(locale);
  const [starCount, setStarCount] = useState<number | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);

  const isReplaying = !!replayRecord;
  const replayLastMove =
    replayRecord && replayStep > 0
      ? replayRecord.moves[replayStep - 1]
      : null;

  useEffect(() => {
    init();
    return () => destroy();
  }, [init, destroy]);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(() => {
    fetch("https://api.github.com/repos/tombelieber/gomoku")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.stargazers_count != null) setStarCount(data.stargazers_count);
      })
      .catch(() => {});
  }, []);

  const nextThemeLabel =
    themeMode === "auto" ? t.settings.themeAuto : themeMode === "dark" ? t.settings.themeDark : t.settings.themeLight;

  function cycleTheme() {
    setThemeMode(themeMode === "auto" ? "light" : themeMode === "light" ? "dark" : "auto");
  }

  return (
    <div className="app-root">
      {/* Opaque fixed top anchor prevents iOS 26 scroll-edge blur smear */}
      <div className="shell-top-edge" aria-hidden="true" />

      {/* Compact AAA Top Header */}
      <header className="app-header">
        <div className="brand-lockup">
          <div className="brand-seal" aria-hidden="true">{"棋"}</div>
          <div className="brand-copy">
            <h1 className={`brand-title ${isCJK ? "is-cjk" : ""}`}>{t.common.brandTitle}</h1>
            <span className="brand-sub">{isCJK ? "GOMOKU" : "五子棋"}</span>
          </div>
        </div>

        <div className="header-actions">
          <button
            type="button"
            className="icon-pill-btn icon-only"
            onClick={cycleTheme}
            aria-label={`${t.settings.theme}: ${nextThemeLabel}`}
            title={`${t.settings.theme}: ${nextThemeLabel}`}
            data-testid="theme-cycle-btn"
          >
            {themeMode === "auto" ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" stroke="none" />
              </svg>
            ) : resolvedTheme === "dark" ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
              </svg>
            )}
          </button>

          {!isInstalled && (
            <button
              type="button"
              className="icon-pill-btn icon-only"
              onClick={() => setShowIOSGuide(true)}
              aria-label={t.pwa.installAction}
              title={t.pwa.installAction}
              data-testid="header-install-btn"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
            </button>
          )}

          <button
            type="button"
            className="icon-pill-btn settings-btn"
            onClick={() => setSettingsOpen(true)}
            aria-label={t.settings.title}
          >
            <svg className="settings-gear" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="3" />
              <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06A1.65 1.65 0 0019.32 9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z" />
            </svg>
            <span className="header-label">{t.settings.title}</span>
          </button>
        </div>
      </header>

      {/* Container-constrained Board Stage (never overlaps header or HUD) */}
      <main className="board-stage">
        <Board
          replayBoard={isReplaying ? replayBoard : undefined}
          replayLastMove={isReplaying ? replayLastMove : undefined}
        />
      </main>

      {/* Tactile Bottom HUD Dock */}
      <div className="hud-dock">
        {isReplaying ? (
          <ReplayControls />
        ) : (
          <GameControls onOpenSettings={() => setSettingsOpen(true)} />
        )}

        <footer className="site-footer">
          <span>
            {t.footer.madeWith}{" "}
            <span style={{ color: "var(--red)" }} aria-hidden="true">&#9829;</span>{" "}
            {t.footer.by}{" "}
            <a
              href="https://tomtang3.ai/"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              Tom Tang
            </a>
          </span>

          <a
            href="https://github.com/tombelieber/gomoku"
            target="_blank"
            rel="noopener noreferrer"
            className="github-cta"
          >
            <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0016 8c0-4.42-3.58-8-8-8z" />
            </svg>
            <span>{t.footer.starOnGithub}</span>
            {starCount != null && <span style={{ opacity: 0.7 }}>{starCount}</span>}
          </a>

          <span style={{ opacity: 0.6, fontVariantNumeric: "tabular-nums" }}>v{APP_VERSION}</span>
        </footer>
      </div>

      <SettingsSheet open={settingsOpen} onClose={() => setSettingsOpen(false)} />
      <GameEndOverlay />
      <InstallBanner />
      <ToastHost />
    </div>
  );
}
