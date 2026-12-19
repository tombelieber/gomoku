import { useEffect, useMemo } from "react";
import { HistoryPanel } from "@/components/HistoryPanel";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { ResponsiveDialog } from "@/components/ResponsiveDialog";
import { useGame } from "@/hooks/useGame";
import { usePWA } from "@/hooks/usePWA";
import { useReplay } from "@/hooks/useReplay";
import { type ThemeMode, useTheme } from "@/hooks/useTheme";
import { useI18n } from "@/i18n/store";
import { getStats } from "@/lib/game-history";

declare const APP_VERSION: string;

type Props = {
  open: boolean;
  onClose: () => void;
};

export function SettingsSheet({ open, onClose }: Props) {
  const { difficulty, setDifficulty, reset, playerColor, setPlayerColor } = useGame();
  const { mode: themeMode, setMode: setThemeMode } = useTheme();
  const replayRecord = useReplay((s) => s.record);
  const { t } = useI18n();

  useEffect(() => {
    if (replayRecord) onClose();
  }, [replayRecord, onClose]);

  const difficultyLabels = [
    t.game.difficulty.easy,
    t.game.difficulty.medium,
    t.game.difficulty.hard,
    t.game.difficulty.expert,
    t.game.difficulty.master,
  ];

  const themeOptions: { value: ThemeMode; label: string }[] = [
    { value: "auto", label: t.settings.themeAuto },
    { value: "light", label: t.settings.themeLight },
    { value: "dark", label: t.settings.themeDark },
  ];

  const labelStyle = {
    display: "block",
    fontSize: "0.8rem",
    fontWeight: 650,
    color: "var(--ink-muted)",
    marginBottom: 8,
    letterSpacing: "0.02em",
  } as const;

  return (
    <ResponsiveDialog
      open={open}
      onClose={onClose}
      title={t.settings.title}
      className="settings-sheet"
    >
      {/* Theme (Auto | Light | Dark) */}
      <div style={{ marginBottom: 18 }}>
        <label style={labelStyle}>{t.settings.theme}</label>
        <div className="seg-group" role="group" aria-label={t.settings.theme}>
          {themeOptions.map(({ value, label }) => {
            const isActive = themeMode === value;
            return (
              <button
                key={value}
                type="button"
                data-testid={`theme-${value}`}
                aria-pressed={isActive}
                className={`seg-btn ${isActive ? "is-active" : ""}`}
                onClick={() => setThemeMode(value)}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Play as */}
      <div style={{ marginBottom: 18 }}>
        <label style={labelStyle}>{t.settings.playAs}</label>
        <div className="seg-group" role="group" aria-label={t.settings.playAs}>
          {([
            { value: "black" as const, label: t.settings.playFirst },
            { value: "white" as const, label: t.settings.playSecond },
          ]).map(({ value, label }) => {
            const isActive = playerColor === value;
            return (
              <button
                key={value}
                type="button"
                aria-pressed={isActive}
                className={`seg-btn ${isActive ? "is-active" : ""}`}
                onClick={() => {
                  setPlayerColor(value);
                  reset();
                }}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Difficulty */}
      <div style={{ marginBottom: 18 }}>
        <label style={labelStyle}>{t.settings.difficulty}</label>
        <div className="seg-group" role="group" aria-label={t.settings.difficulty}>
          {difficultyLabels.map((label, i) => {
            const isActive = difficulty === i;
            const testIds = [
              "difficulty-easy",
              "difficulty-medium",
              "difficulty-hard",
              "difficulty-expert",
              "difficulty-master",
            ] as const;
            return (
              <button
                key={i}
                type="button"
                data-testid={testIds[i]}
                aria-pressed={isActive}
                className={`seg-btn ${isActive ? "is-active" : ""}`}
                onClick={() => {
                  setDifficulty(i as 0 | 1 | 2 | 3 | 4);
                  reset();
                }}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Language */}
      <div style={{ marginBottom: 18 }}>
        <label style={labelStyle}>{t.settings.language}</label>
        <LanguageSwitcher />
      </div>

      {/* Install App — always accessible so every platform can view steps or copy link */}
      <InstallAppRow />

      {/* Stats summary */}
      <StatsSection />

      {/* Game history */}
      <HistoryPanel />

      <div
        style={{
          textAlign: "center",
          fontSize: "0.74rem",
          color: "var(--ink-muted)",
          opacity: 0.7,
          paddingTop: 12,
          fontVariantNumeric: "tabular-nums",
        }}
      >
        v{APP_VERSION}
      </div>
    </ResponsiveDialog>
  );
}

function InstallAppRow() {
  const { t } = useI18n();
  const { isInstalled } = usePWA();
  const setShowIOSGuide = usePWA((s) => s.setShowIOSGuide);

  return (
    <div style={{ marginBottom: 18 }}>
      <button
        type="button"
        data-testid="open-install-guide"
        onClick={() => setShowIOSGuide(true)}
        style={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          gap: 12,
          padding: "11px 13px",
          background: "var(--paper-dark)",
          border: "1px solid var(--glass-border)",
          borderRadius: 12,
          cursor: "pointer",
          fontFamily: "var(--ui-font)",
          textAlign: "left",
        }}
      >
        <img
          src="/icon-192.png"
          alt=""
          width={32}
          height={32}
          style={{ width: 32, height: 32, borderRadius: 8, flexShrink: 0 }}
        />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: "0.88rem", fontWeight: 650, color: "var(--ink)", lineHeight: 1.2 }}>
            {isInstalled ? t.pwa.installed : t.pwa.installAction}
          </div>
          <div style={{ fontSize: "0.76rem", color: "var(--ink-muted)", marginTop: 2 }}>
            {isInstalled ? t.pwa.installedNote : t.pwa.installTitle}
          </div>
        </div>
        {isInstalled ? (
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 4,
              padding: "3px 9px",
              borderRadius: 999,
              background: "var(--win-soft)",
              color: "var(--win-green)",
              fontSize: "0.72rem",
              fontWeight: 700,
              flexShrink: 0,
            }}
          >
            {t.pwa.installed}
          </span>
        ) : (
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="var(--ink-muted)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ flexShrink: 0 }}
          >
            <polyline points="9 18 15 12 9 6" />
          </svg>
        )}
      </button>
    </div>
  );
}

function StatsSection() {
  const { t } = useI18n();
  const winner = useGame((s) => s.winner);
  const stats = useMemo(() => getStats(), [winner]);
  const total = stats.wins + stats.losses + stats.draws;

  if (total === 0) return null;

  const items = [
    { label: t.history.labels.won, value: stats.wins, color: "var(--win-green)" },
    { label: t.history.labels.lost, value: stats.losses, color: "var(--red)" },
    { label: t.history.labels.draw, value: stats.draws, color: "var(--accent)" },
  ];

  return (
    <div style={{ marginBottom: 18 }}>
      <label
        style={{
          display: "block",
          fontSize: "0.8rem",
          fontWeight: 650,
          color: "var(--ink-muted)",
          marginBottom: 8,
        }}
      >
        {t.stats.title}
      </label>
      <div
        style={{
          display: "flex",
          background: "var(--paper-dark)",
          borderRadius: 12,
          padding: "10px 0",
          gap: 2,
        }}
      >
        {items.map(({ label, value, color }) => (
          <div
            key={label}
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 2,
            }}
          >
            <span
              style={{
                fontSize: "1.35rem",
                fontWeight: 700,
                color,
                fontVariantNumeric: "tabular-nums",
                lineHeight: 1.1,
              }}
            >
              {value}
            </span>
            <span style={{ fontSize: "0.74rem", color: "var(--ink-muted)", fontWeight: 500 }}>
              {label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
