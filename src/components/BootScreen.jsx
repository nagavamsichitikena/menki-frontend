import { useEffect, useState } from 'react'

function BootScreen({ onComplete }) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setProgress((current) => {
        const next = Math.min(current + Math.floor(Math.random() * 9) + 5, 100)
        if (next === 100) {
          window.clearInterval(timer)
          window.setTimeout(onComplete, 350)
        }
        return next
      })
    }, 100)

    return () => window.clearInterval(timer)
  }, [onComplete])

  return (
    <div className="boot-screen" role="status" aria-label="Loading Menki Gaming">
      <div className="boot-curtain boot-curtain-top" />
      <div className="boot-curtain boot-curtain-bottom" />
      <button className="boot-skip hud-font" onClick={onComplete} type="button">
        Skip intro »
      </button>
      <div className="boot-content">
        <div className="boot-emblem">MG</div>
        <p className="gaming-font text-amber tracking-widest">MENKI GAMING ACADEMY</p>
        <p className="hud-font text-cyan tracking-widest">INITIALIZING SCRIM LOBBIES...</p>
        <div className="boot-progress">
          <span style={{ width: `${progress}%` }} />
        </div>
        <p className="hud-font text-muted">{progress}% · BOOTING HUD</p>
      </div>
    </div>
  )
}

export default BootScreen
