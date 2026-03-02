import '../styles/controls.css'

const MOVES = [
  { id: 'dance', label: '댄스', emoji: '💃' },
  { id: 'spin', label: '스핀', emoji: '🌀' },
  { id: 'bounce', label: '점프', emoji: '⬆️' },
  { id: 'wiggle', label: '흔들기', emoji: '〰️' },
]

export default function AnimationControls({ isPlaying, speed, currentMove, onToggle, onSpeedChange, onMoveChange }) {
  return (
    <div className="controls" role="group" aria-label="애니메이션 컨트롤">
      {/* Play/Pause */}
      <button
        className={`btn-toggle ${isPlaying ? 'playing' : 'paused'}`}
        onClick={onToggle}
        aria-label={isPlaying ? '애니메이션 정지' : '애니메이션 시작'}
      >
        {isPlaying ? '⏸ 정지' : '▶ 시작'}
      </button>

      {/* Move selector */}
      <div className="move-selector" role="group" aria-label="춤 동작 선택">
        {MOVES.map(move => (
          <button
            key={move.id}
            className={`btn-move ${currentMove === move.id ? 'active' : ''}`}
            onClick={() => onMoveChange(move.id)}
            aria-pressed={currentMove === move.id}
          >
            {move.emoji} {move.label}
          </button>
        ))}
      </div>

      {/* Speed control */}
      <div className="speed-control">
        <label htmlFor="speed-range" className="speed-label">
          속도: {speed === 0.5 ? '느림' : speed === 1 ? '보통' : '빠름'}
        </label>
        <input
          id="speed-range"
          type="range"
          min="0.5"
          max="2"
          step="0.5"
          value={speed}
          onChange={e => onSpeedChange(Number(e.target.value))}
          className="speed-slider"
          aria-label="애니메이션 속도 조절"
        />
        <div className="speed-labels">
          <span>🐢</span>
          <span>🐇</span>
        </div>
      </div>
    </div>
  )
}
