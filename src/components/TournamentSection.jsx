import { formatTournamentDate } from '../utils/tournament'

function TournamentSection({
  isAdmin,
  onOpenAdmin,
  onOpenTeam,
  onRegisterTournament,
  showTeamSetupButton,
  tournaments,
  tournamentError,
  tournamentsLoading,
}) {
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
          <div className="tournament-section-actions">
            {isAdmin && (
              <button className="button button-outline gaming-font" onClick={onOpenAdmin} type="button">
                Manage Tournaments
              </button>
            )}
            {showTeamSetupButton && (
              <button className="button button-outline gaming-font" onClick={onOpenTeam} type="button">
                Create / Join Team »
              </button>
            )}
          </div>
        </div>
        {tournamentsLoading ? (
          <p role="status">Loading tournaments…</p>
        ) : tournamentError ? (
          <p role="alert">{tournamentError}</p>
        ) : tournaments.length > 0 ? (
          <div className="tournament-grid">
            {tournaments.map((tournament) => (
              <article
                className={`tournament-card glass-hud tournament-${tournament.color}`}
                key={tournament.id}
              >
                <div className="tournament-card-content">
                  <div className="tournament-meta hud-font">
                    <span className={`tournament-label text-${tournament.color}`}>
                      {tournament.label}
                    </span>
                    <span>{formatTournamentDate(tournament.scheduled_at)}</span>
                  </div>
                  <h3 className="gaming-font">{tournament.title}</h3>
                  <p>{tournament.description}</p>
                  <dl>
                    <div><dt>Format</dt><dd>{tournament.format}</dd></div>
                    <div><dt>Maps</dt><dd>{tournament.maps}</dd></div>
                    <div><dt>Slots</dt><dd>{tournament.registered_count} / {tournament.capacity} Teams</dd></div>
                  </dl>
                </div>
                <button
                  className={`tournament-action action-${tournament.color} gaming-font`}
                  disabled={!tournament.registration_open}
                  onClick={() => onRegisterTournament(tournament)}
                  type="button"
                >
                  {tournament.registration_open
                    ? `Register Team · ${Math.max(0, tournament.capacity - tournament.registered_count)} Slots Left »`
                    : tournament.registered_count >= tournament.capacity
                      ? 'Tournament Full'
                      : 'Registration Closed'}
                </button>
              </article>
            ))}
          </div>
        ) : (
          <p>No tournaments are currently available.</p>
        )}
      </div>
    </section>
  )
}

export default TournamentSection
