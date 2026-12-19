import { useMemo } from "react";
import { useGame } from "@/hooks/useGame";
import { useReplay } from "@/hooks/useReplay";
import { useI18n } from "@/i18n/store";
import type { Translation } from "@/i18n/types";
import { type GameRecord, loadHistory } from "@/lib/game-history";

function relativeDate(iso: string, t: Translation): string {
  const d = new Date(iso);
  const now = new Date();
  const diffDays = Math.floor((now.getTime() - d.getTime()) / 86400000);
  if (diffDays === 0) return t.history.dates.today;
  if (diffDays === 1) return t.history.dates.yesterday;
  return `${d.getMonth() + 1}/${d.getDate()}`;
}

function resultLabel(record: GameRecord, t: Translation): { text: string; color: string } {
  const humanColor = record.playerColor ?? "black";
  if (record.winner === "draw") {
    return { text: t.history.labels.draw, color: "var(--accent)" };
  }
  if (record.winner === humanColor) {
    return { text: t.history.labels.won, color: "var(--win-green)" };
  }
  return { text: t.history.labels.lost, color: "var(--red)" };
}

export function HistoryPanel() {
  const { t } = useI18n();
  const winner = useGame((s) => s.winner);
  const startReplay = useReplay((s) => s.startReplay);
  const history = useMemo(() => loadHistory(), [winner]);

  if (history.length === 0) return null;

  const diffLabels = [
    t.game.difficulty.easy,
    t.game.difficulty.medium,
    t.game.difficulty.hard,
    t.game.difficulty.expert,
    t.game.difficulty.master,
  ];

  return (
    <div style={{ width: "100%", fontFamily: "var(--ui-font)" }}>
      <div
        style={{
          fontSize: "0.8rem",
          fontWeight: 650,
          color: "var(--ink-muted)",
          marginBottom: 8,
        }}
      >
        {t.history.panel.header}
      </div>

      <div
        style={{
          maxHeight: 180,
          overflowY: "auto",
          borderTop: "1px solid var(--glass-border)",
          paddingBottom: 6,
        }}
      >
        {history.map((record, index) => {
          const gameNumber = history.length - index;
          const { text: resultText, color: resultColor } = resultLabel(record, t);
          const diffLabel = diffLabels[record.difficulty] ?? diffLabels[1];

          return (
            <button
              key={record.id}
              type="button"
              onClick={() => startReplay(record)}
              style={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "9px 6px",
                fontSize: "0.84rem",
                color: "var(--ink-light)",
                background: "transparent",
                border: "none",
                borderBottom: "1px solid var(--glass-border)",
                cursor: "pointer",
                textAlign: "left",
                fontVariantNumeric: "tabular-nums",
              }}
            >
              <span style={{ color: "var(--accent)", opacity: 0.75, flexShrink: 0 }}>#{gameNumber}</span>
              <span style={{ fontWeight: 700, color: resultColor, flexShrink: 0, minWidth: "2em" }}>
                {resultText}
              </span>
              <span style={{ flexShrink: 0 }}>{diffLabel}</span>
              <span style={{ flexShrink: 0 }}>
                {record.totalMoves} {t.history.moves}
              </span>
              <span style={{ flex: 1 }} />
              <span style={{ flexShrink: 0, color: "var(--ink-muted)" }}>{relativeDate(record.date, t)}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
