import { tournaments } from '../data/siteContent'

function TournamentSection({ onOpenTeam }) {
  return (
    <section className="section section-dark" id="tournaments">
      <div className="section-inner">
        <div className="section-heading heading-with-controls">
          <div>
            <p className="eyebrow hud-font">// ORGANIZED COMPETITIVE PLAY</p>
            <h2 className="gaming-font">
              Tournaments &amp; <span className="text-amber">Local Scrims</span>
            </h2>
          </div>
          <button className="button button-outline gaming-font" onClick={onOpenTeam} type="button">
            Create / Join Team »
          </button>
        </div>
        <div className="tournament-grid">
          {tournaments.map((tournament) => (
            <article
              className={`tournament-card glass-hud tournament-${tournament.color}`}
              key={tournament.title}
            >
              <div className="tournament-card-content">
                <div className="tournament-meta hud-font">
                  <span className={`tournament-label text-${tournament.color}`}>
                    {tournament.label}
                  </span>
                  <span>{tournament.schedule}</span>
                </div>
                <h3 className="gaming-font">{tournament.title}</h3>
                <p>{tournament.description}</p>
                <dl>
                  {tournament.details.map(([label, value, color]) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd className={`text-${color}`}>{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <button
                className={`tournament-action action-${tournament.color} gaming-font`}
                onClick={onOpenTeam}
                type="button"
              >
                {tournament.action}
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TournamentSection
