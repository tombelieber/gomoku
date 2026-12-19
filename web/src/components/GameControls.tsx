import { useEffect, useMemo, useState } from "react";
import { useGame } from "@/hooks/useGame";
import { useI18n } from "@/i18n/store";
import { getStats } from "@/lib/game-history";

type GameControlsProps = {
  onOpenSettings?: () => void;
};

export function GameControls({ onOpenSettings }: GameControlsProps) {
  const {
    reset,
    undo,
    winner,
    isDraw,
    isThinking,
    isReady,
    difficulty,
    playerColor,
    moveLog,
  } = useGame();
  const turnStartTime = useGame((s) => s.turnStartTime);
  const { t } = useI18n();
  const difficultyLabel = [
    t.game.difficulty.easy,
    t.game.difficulty.medium,
    t.game.difficulty.hard,
    t.game.difficulty.expert,
    t.game.difficulty.master,
  ][difficulty];

  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (!turnStartTime || winner || isDraw) {
      setElapsed(0);
      return;
    }
    setElapsed(Math.floor((Date.now() - turnStartTime) / 1000));
    const id = setInterval(() => {
      setElapsed(Math.floor((Date.now() - (turnStartTime ?? Date.now())) / 1000));
    }, 1000);
    return () => clearInterval(id);
  }, [turnStartTime, winner, isDraw]);

  const timerText = `${Math.floor(elapsed / 60)}:${String(elapsed % 60).padStart(2, "0")}`;

  if (!isReady) {
    return (
      <div className="status-capsule" aria-busy="true">
        <div className="status-left">
          <span className="async-spinner" style={{ color: "var(--accent)" }} />
          <span className="status-text">{t.game.loading}</span>
        </div>
      </div>
    );
  }

  const isPlayerTurn = !isThinking && !winner && !isDraw;
  const displayColor = isPlayerTurn ? playerColor : playerColor === "black" ? "white" : "black";
  const stoneBg =
    displayColor === "black"
      ? "radial-gradient(circle at 35% 30%, #555, #111)"
      : "radial-gradient(circle at 35% 30%, #fff, #d6cfc3)";

  let statusText = "";
  if (winner === "black") statusText = t.game.status.blackWins;
  else if (winner === "white") statusText = t.game.status.whiteWins;
  else if (isDraw) statusText = t.game.status.draw;
  else if (isThinking) statusText = t.game.ai.thinking;
  else statusText = playerColor === "black" ? t.game.status.yourTurnBlack : t.game.status.yourTurnWhite;

  return (
    <>
      {/* Frosted Telemetry & Turn Capsule */}
      <div className="status-capsule" aria-busy={isThinking || undefined}>
        <div className="status-left">
          <span className="status-stone" style={{ background: stoneBg }} aria-hidden="true" />
          <span className="status-text">{statusText}</span>
          {isThinking && (
            <span style={{ display: "inline-flex", alignItems: "center", gap: 3 }}>
              {[0, 0.2, 0.4].map((delay, i) => (
                <span
                  key={i}
                  style={{
                    width: 4,
                    height: 4,
                    borderRadius: "50%",
                    background: "var(--accent)",
                    animation: `thinkBounce 1.4s ease-in-out ${delay}s infinite`,
                  }}
                />
              ))}
            </span>
          )}
        </div>

        <div className="status-metrics">
          {moveLog.length > 0 && (
            <span className="status-move-count">{t.game.controls.moveCount.replace("{0}", String(moveLog.length))}</span>
          )}
          {turnStartTime && !winner && !isDraw && <span>{timerText}</span>}
          <button type="button" className="status-chip" onClick={onOpenSettings}>
            {difficultyLabel}
          </button>
        </div>
      </div>

      {/* Compact Record Summary (if played) */}
      <CompactStats />

      {/* Tactile Action Row */}
      <div className="action-row">
        <button
          type="button"
          className="btn-secondary"
          onClick={undo}
          disabled={isThinking || !!winner || moveLog.length === 0}
        >
          {t.game.controls.undo}
        </button>
        <button type="button" className="btn-primary" onClick={reset}>
          {t.game.controls.newGame}
        </button>
      </div>
    </>
  );
}

function CompactStats() {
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
    <div className="stats-strip">
      {items.map(({ label, value, color }, i) => (
        <span key={label} style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
          {i > 0 && <span style={{ marginRight: 6, opacity: 0.4 }}>·</span>}
          <strong style={{ color }}>{value}</strong>
          <span>{label}</span>
        </span>
      ))}
    </div>
  );
}
