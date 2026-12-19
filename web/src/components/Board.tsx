import { useCallback, useMemo } from "react";
import { useGame } from "@/hooks/useGame";
import { useI18n } from "@/i18n/store";

const SIZE = 15;
const CELL = 34;
const PAD = 27;
const R = CELL * 0.43;
const TOTAL = 540;
const STAR_COORDS = [3, 7, 11];

const gridLines = Array.from({ length: SIZE }, (_, i) => ({
  i,
  pos: PAD + i * CELL,
}));

const starPoints = STAR_COORDS.flatMap((sx) =>
  STAR_COORDS.map((sy) => ({
    key: `star-${sx}-${sy}`,
    cx: PAD + sx * CELL,
    cy: PAD + sy * CELL,
  })),
);

type BoardProps = {
  replayBoard?: number[][];
  replayLastMove?: { x: number; y: number } | null;
};

export function Board({ replayBoard, replayLastMove }: BoardProps) {
  const isReplay = !!replayBoard;
  const {
    board: gameBoard,
    playMove,
    winner,
    isThinking,
    lastAiMove,
    lastPlayerMove,
    currentPlayer,
    playerColor,
    waitingToStart,
    startGame,
  } = useGame();
  const { t } = useI18n();
  const board = replayBoard ?? gameBoard;

  const handleClick = useCallback(
    (x: number, y: number) => {
      if (isReplay) return;
      if (winner || isThinking || waitingToStart || currentPlayer !== playerColor) return;
      if (board[y][x] !== 0) return;
      playMove(x, y);
    },
    [isReplay, winner, isThinking, waitingToStart, currentPlayer, playerColor, board, playMove],
  );

  const cx = (x: number) => PAD + x * CELL;
  const cy = (y: number) => PAD + y * CELL;
  const lastMove = isReplay ? replayLastMove : (lastAiMove ?? lastPlayerMove);

  const stones = useMemo(() => {
    const result: { x: number; y: number; isBlack: boolean }[] = [];
    for (let y = 0; y < SIZE; y++) {
      for (let x = 0; x < SIZE; x++) {
        const cell = board[y][x];
        if (cell !== 0) {
          result.push({ x, y, isBlack: cell === 1 });
        }
      }
    }
    return result;
  }, [board]);

  const emptyCells = useMemo(() => {
    const result: { x: number; y: number }[] = [];
    for (let y = 0; y < SIZE; y++) {
      for (let x = 0; x < SIZE; x++) {
        if (board[y][x] === 0) {
          result.push({ x, y });
        }
      }
    }
    return result;
  }, [board]);

  return (
    <div className="board-frame">
      <div className="board-surface">
        <svg viewBox={`0 0 ${TOTAL} ${TOTAL}`} role="application" aria-label={t.common.brandTitle}>
          <defs>
            <linearGradient id="woodBg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--wood-light)" />
              <stop offset="48%" stopColor="var(--wood)" />
              <stop offset="100%" stopColor="var(--wood-dark)" />
            </linearGradient>
            <radialGradient id="blackStone" cx="35%" cy="30%">
              <stop offset="0%" stopColor="#66625E" />
              <stop offset="45%" stopColor="#23201E" />
              <stop offset="100%" stopColor="#090807" />
            </radialGradient>
            <radialGradient id="whiteStone" cx="35%" cy="30%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="65%" stopColor="#F2EDE3" />
              <stop offset="100%" stopColor="#D3CCC0" />
            </radialGradient>
          </defs>

          <rect width={TOTAL} height={TOTAL} rx={4} fill="url(#woodBg)" />

          {gridLines.map(({ i, pos }) => (
            <g key={`lines-${i}`}>
              <line x1={cx(0)} y1={pos} x2={cx(SIZE - 1)} y2={pos} stroke="var(--board-line)" strokeWidth={0.85} opacity={0.75} />
              <line x1={pos} y1={cy(0)} x2={pos} y2={cy(SIZE - 1)} stroke="var(--board-line)" strokeWidth={0.85} opacity={0.75} />
            </g>
          ))}

          {starPoints.map(({ key, cx: sx, cy: sy }) => (
            <circle key={key} cx={sx} cy={sy} r={3.2} fill="var(--board-line)" opacity={0.82} />
          ))}

          {stones.map(({ x, y, isBlack }) => {
            const isLatest = lastMove?.x === x && lastMove?.y === y;
            return (
              <g key={`stone-${x}-${y}`} className={isLatest ? "stone-new" : undefined}>
                <circle cx={cx(x) + 1.2} cy={cy(y) + 2.2} r={R} fill="rgba(20, 12, 5, 0.28)" />
                <circle
                  cx={cx(x)}
                  cy={cy(y)}
                  r={R}
                  fill={isBlack ? "url(#blackStone)" : "url(#whiteStone)"}
                  stroke={isBlack ? undefined : "#C1B9AC"}
                  strokeWidth={isBlack ? undefined : 0.6}
                />
              </g>
            );
          })}

          {(() => {
            const effectiveLastMove = isReplay ? replayLastMove : (lastAiMove ?? lastPlayerMove);
            return effectiveLastMove ? (
              <circle
                className="last-marker"
                cx={cx(effectiveLastMove.x)}
                cy={cy(effectiveLastMove.y)}
                r={4.2}
                fill="var(--red)"
                stroke="var(--paper)"
                strokeWidth={1.3}
                style={{ animation: "pulse 2s ease-in-out infinite" }}
              />
            ) : null;
          })()}

          {!isReplay &&
            emptyCells.map(({ x, y }) => (
              <rect
                key={`tap-${x}-${y}`}
                className="tap-target"
                data-testid={`cell-${x}-${y}`}
                data-x={x}
                data-y={y}
                x={cx(x) - CELL / 2}
                y={cy(y) - CELL / 2}
                width={CELL}
                height={CELL}
                fill="transparent"
                onClick={() => handleClick(x, y)}
                style={{ cursor: "pointer" }}
              />
            ))}
        </svg>

        {!isReplay && waitingToStart && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "rgba(20, 14, 8, 0.52)",
              backdropFilter: "blur(3px)",
              WebkitBackdropFilter: "blur(3px)",
            }}
          >
            <button
              type="button"
              className="btn-primary"
              style={{ height: 48, padding: "0 34px", fontSize: "1.05rem", letterSpacing: "0.08em" }}
              onClick={() => void startGame()}
            >
              {t.game.controls.start}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
