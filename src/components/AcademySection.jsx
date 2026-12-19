import { academyPillars } from '../data/siteContent'

function AcademySection() {
  return (
    <section className="section section-grid" id="academy">
      <div className="section-inner">
        <div className="section-heading centered">
          <p className="eyebrow hud-font">// STRUCTURED PLAYER DEVELOPMENT</p>
          <h2 className="gaming-font">
            How Our <span className="text-amber">Academy</span> Works
          </h2>
          <p>
            Every strong squad is built on repeatable habits. Menki Academy focuses on four
            core pillars to take players from casual classic matches to tournament-ready
            competitors.
          </p>
        </div>
        <div className="academy-grid">
          {academyPillars.map((pillar, index) => (
            <article
              className={`academy-card glass-hud border-${pillar.color}`}
              key={pillar.title}
            >
              <span className={`pillar-number text-${pillar.color} hud-font`}>
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="gaming-font">{pillar.title}</h3>
              <p>{pillar.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default AcademySection
