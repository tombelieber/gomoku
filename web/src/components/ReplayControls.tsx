import { useEffect, useMemo } from "react";
import { useReplay } from "@/hooks/useReplay";
import { useI18n } from "@/i18n/store";
import { loadHistory } from "@/lib/game-history";

type TransportButtonProps = {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  "data-testid"?: string;
};

function TransportButton({ label, onClick, disabled, "data-testid": testId }: TransportButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      data-testid={testId}
      className="btn-secondary"
      style={{
        width: 44,
        height: 38,
        padding: 0,
        borderRadius: 999,
        fontSize: "0.86rem",
      }}
    >
      {label}
    </button>
  );
}

export function ReplayControls() {
  const { record, step, isPlaying, stepForward, stepBack, goToStep, togglePlay, stopReplay } = useReplay();
  const { t } = useI18n();

  useEffect(() => {
    if (!isPlaying || !record) return;
    const id = setInterval(() => {
      const state = useReplay.getState();
      if (!state.record || state.step >= state.record.moves.length) {
        state.togglePlay();
        return;
      }
      state.stepForward();
    }, 600);
    return () => clearInterval(id);
  }, [isPlaying, record]);

  const gameNumber = useMemo(() => {
    if (!record) return 0;
    const history = loadHistory();
    const idx = history.findIndex((g) => g.id === record.id);
    return idx >= 0 ? history.length - idx : 0;
  }, [record]);

  if (!record) return null;

  const totalMoves = record.moves.length;
  const atStart = step === 0;
  const atEnd = step >= totalMoves;
  const diffLabels = [
    t.game.difficulty.easy,
    t.game.difficulty.medium,
    t.game.difficulty.hard,
    t.game.difficulty.expert,
    t.game.difficulty.master,
  ];
  const diffLabel = diffLabels[record.difficulty] ?? diffLabels[1];

  const resultText =
    record.winner === "draw"
      ? t.game.status.draw
      : record.winner === "black"
        ? t.game.status.blackWins
        : t.game.status.whiteWins;

  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 8, alignItems: "center" }}>
      <div className="status-capsule">
        <div className="status-left">
          <span className="status-text">
            {gameNumber > 0 ? `#${gameNumber} ` : ""}
            {resultText}
          </span>
        </div>
        <div className="status-metrics">
          <span>{t.replay.step.replace("{0}", String(step)).replace("{1}", String(totalMoves))}</span>
          {step > 0 && record.moves[step - 1]?.thinkMs != null && (
            <span>{(record.moves[step - 1].thinkMs! / 1000).toFixed(1)}s</span>
          )}
          <span className="status-chip" style={{ cursor: "default" }}>{diffLabel}</span>
        </div>
      </div>

      <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
        <TransportButton label="|◁" onClick={() => goToStep(0)} disabled={atStart} />
        <TransportButton label="◁" onClick={stepBack} disabled={atStart} />
        <TransportButton label={isPlaying ? "❚❚" : "▶"} onClick={togglePlay} />
        <TransportButton label="▷" onClick={stepForward} disabled={atEnd} data-testid="replay-step-fwd-btn" />
        <TransportButton label="▷|" onClick={() => goToStep(totalMoves)} disabled={atEnd} />
      </div>

      <button type="button" data-testid="replay-return-btn" className="btn-primary" style={{ minWidth: 160, height: 40 }} onClick={stopReplay}>
        {t.history.back}
      </button>
    </div>
  );
}
