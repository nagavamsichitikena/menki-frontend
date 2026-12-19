import { useEffect, useRef, useState } from 'react'
import { clipFilters, clips } from '../data/siteContent'

function ClipCard({ clip, onSelect }) {
  return (
    <button className="clip-card glass-hud" onClick={() => onSelect(clip)} type="button">
      <div className="clip-image">
        <img
          src={`https://img.youtube.com/vi/${clip.id}/hqdefault.jpg`}
          alt={`${clip.title} YouTube thumbnail`}
          loading="lazy"
        />
        <span className="clip-category hud-font">{clip.category}</span>
        <span className="clip-duration hud-font">{clip.duration}</span>
        <span className="clip-play" aria-hidden="true">▶</span>
      </div>
      <div className="clip-details">
        <div className="clip-meta hud-font">
          <span>{clip.date}</span>
          <span>♥ {clip.likes} Likes</span>
        </div>
        <h3 className="gaming-font">{clip.title}</h3>
        <p>{clip.tip}</p>
        <div className="clip-meta">
          <span>{clip.views} views</span>
          <strong className="gaming-font">Open Breakdown »</strong>
        </div>
      </div>
    </button>
  )
}

function ClipModal({ clip, onClose }) {
  const [wide, setWide] = useState(false)

  useEffect(() => {
    if (!clip) {
      return undefined
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [clip, onClose])

  if (!clip) {
    return null
  }

  return (
    <div className="modal-backdrop" onClick={onClose} role="presentation">
      <section
        aria-labelledby="modal-title"
        aria-modal="true"
        className="video-modal glass-hud"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
      >
        <header className="modal-header">
          <h2 className="gaming-font" id="modal-title">{clip.title}</h2>
          <div className="modal-controls">
            <button className={!wide ? 'active' : ''} onClick={() => setWide(false)} type="button">
              Shorts
            </button>
            <button className={wide ? 'active' : ''} onClick={() => setWide(true)} type="button">
              Theater
            </button>
            <button className="close-button" onClick={onClose} type="button">
              Close [X]
            </button>
          </div>
        </header>
        <div className={`modal-body ${wide ? 'is-wide' : ''}`}>
          <div className="video-frame">
            <iframe
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
              src={`https://www.youtube-nocookie.com/embed/${clip.id}?autoplay=1&rel=0`}
              title={clip.title}
            />
          </div>
          <div className="video-info">
            <p className="clip-meta hud-font">
              {clip.date} · {clip.views} Views · {clip.likes} Likes · {clip.duration}
            </p>
            <div className="breakdown">
              <strong className="hud-font text-amber">// ACADEMY BREAKDOWN</strong>
              <p>{clip.tip}</p>
            </div>
            <p className="playback-note">
              If inline playback is unavailable, open the clip directly on YouTube.
            </p>
            <a
              className="button button-primary gaming-font"
              href={`https://www.youtube.com/watch?v=${clip.id}`}
              target="_blank"
              rel="noreferrer"
            >
              Watch on YouTube »
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

function ClipsSection() {
  const [filter, setFilter] = useState('all')
  const [selectedClip, setSelectedClip] = useState(null)
  const carouselRef = useRef(null)
  const visibleClips =
    filter === 'all' ? clips : clips.filter((clip) => clip.category === filter)

  function scrollClips(direction) {
    carouselRef.current?.scrollBy({ left: direction * 360, behavior: 'smooth' })
  }

  return (
    <section className="section section-dark" id="clips">
      <div className="section-inner">
        <div className="section-heading heading-with-controls">
          <div>
            <p className="eyebrow hud-font">// TRAINING LIBRARY</p>
            <h2 className="gaming-font">
              Scrim Clips &amp; <span className="text-amber">Breakdowns</span>
            </h2>
          </div>
          <div className="carousel-controls">
            <button aria-label="Scroll clips left" onClick={() => scrollClips(-1)} type="button">
              ‹
            </button>
            <button aria-label="Scroll clips right" onClick={() => scrollClips(1)} type="button">
              ›
            </button>
          </div>
        </div>
        <div className="filter-list">
          {clipFilters.map(([value, label]) => (
            <button
              aria-pressed={filter === value}
              className={`filter-button hud-font ${filter === value ? 'active' : ''}`}
              key={value}
              onClick={() => setFilter(value)}
              type="button"
            >
              {label}
            </button>
          ))}
        </div>
        <div className="clips-carousel" ref={carouselRef}>
          {visibleClips.map((clip) => (
            <ClipCard clip={clip} key={clip.id} onSelect={setSelectedClip} />
          ))}
        </div>
      </div>
      <ClipModal clip={selectedClip} onClose={() => setSelectedClip(null)} />
    </section>
  )
}

export default ClipsSection
