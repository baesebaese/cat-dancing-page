import catSvg from '../assets/images/cat.svg'
import '../styles/animations.css'

const MOVES = {
  dance: 'dance',
  spin: 'spin',
  bounce: 'bounce',
  wiggle: 'wiggle',
}

export default function DancingCat({ isPlaying, speed, currentMove }) {
  const duration = (1 / speed).toFixed(2)

  const style = {
    animationDuration: `${duration}s`,
    animationPlayState: isPlaying ? 'running' : 'paused',
  }

  return (
    <div className="cat-stage">
      <div className="music-notes" aria-hidden="true">
        {isPlaying && (
          <>
            <span className="note note-1">♪</span>
            <span className="note note-2">♫</span>
            <span className="note note-3">♩</span>
            <span className="note note-4">♬</span>
          </>
        )}
      </div>

      <div
        className={`cat-wrapper cat-${MOVES[currentMove] || 'dance'}`}
        style={style}
        role="img"
        aria-label="춤추는 고양이"
      >
        <img src={catSvg} alt="고양이" className="cat-image" />
      </div>

      <div className="shadow" style={{ opacity: isPlaying ? 0.4 : 0.2 }} />
    </div>
  )
}
