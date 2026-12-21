import { useState } from 'react'
import { formatTournamentDate } from '../utils/tournament'

function TournamentRegistrationPage({
  tournament,
  user,
  team,
  teamLoading,
  onClose,
  onLogin,
  onOpenTeam,
  onRegister,
}) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [registered, setRegistered] = useState(false)
  const memberCount = Number(team?.member_count || 0)
  const teamIsEligible = memberCount >= 4 && memberCount <= 5
  const slotsRemaining = Math.max(0, tournament.capacity - tournament.registered_count)
  const registrationOpen = tournament.registration_open && slotsRemaining > 0

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setIsSubmitting(true)
    try {
      const formData = new FormData(event.currentTarget)
      const message = await onRegister({
        contact_email: String(formData.get('contact_email')).trim(),
        contact_phone: String(formData.get('contact_phone')).trim(),
      })
      if (message) {
        setError(message)
        return
      }

      setRegistered(true)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="modal-backdrop" onClick={onClose} role="presentation">
      <section
        aria-labelledby="tournament-registration-title"
        aria-modal="true"
        className="portal-modal tournament-registration-page glass-hud"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
      >
        <header className="modal-header portal-header">
          <div>
            <p className="eyebrow hud-font">{tournament.label}</p>
            <h2 className="gaming-font" id="tournament-registration-title">{tournament.title}</h2>
          </div>
          <button className="close-button" onClick={onClose} type="button">Close [X]</button>
        </header>

        <div className="tournament-registration-content">
          <div className="tournament-registration-details">
            <p>{tournament.description}</p>
            <dl>
              <div><dt>Date &amp; Time</dt><dd>{formatTournamentDate(tournament.scheduled_at)}</dd></div>
              <div><dt>Format</dt><dd>{tournament.format}</dd></div>
              <div><dt>Maps</dt><dd>{tournament.maps}</dd></div>
              <div><dt>Details</dt><dd>{tournament.extra_info}</dd></div>
              <div><dt>Team Size</dt><dd>4–5 players</dd></div>
              <div><dt>Slots</dt><dd>{tournament.registered_count} / {tournament.capacity} teams</dd></div>
            </dl>
          </div>

          <div className="tournament-registration-form">
            {registered ? (
              <div role="status">
                <h3 className="gaming-font text-cyan">Registration Confirmed</h3>
                <p>{team.team_name} is registered for this tournament.</p>
                <button className="button button-outline gaming-font" onClick={onClose} type="button">
                  Back to Tournaments
                </button>
              </div>
            ) : !user ? (
              <div>
                <h3 className="gaming-font">Captain Login Required</h3>
                <p>Log in with the team captain’s account to register your squad.</p>
                <button className="button button-primary gaming-font" onClick={onLogin} type="button">
                  Login to Continue
                </button>
              </div>
            ) : teamLoading ? (
              <p role="status">Checking your team…</p>
            ) : !team ? (
              <div>
                <h3 className="gaming-font">Create or Join a Team</h3>
                <p>A team captain must register a squad with 4 or 5 members.</p>
                <button className="button button-primary gaming-font" onClick={onOpenTeam} type="button">
                  Open Team Profile
                </button>
              </div>
            ) : !team.is_owner ? (
              <div>
                <h3 className="gaming-font">Captain Registration Required</h3>
                <p>Ask {team.owner_ign || team.owner_name || 'your team captain'} to log in and register this team.</p>
              </div>
            ) : !teamIsEligible ? (
              <div>
                <h3 className="gaming-font text-amber">Team Size Not Eligible</h3>
                <p>Your team has {memberCount} {memberCount === 1 ? 'member' : 'members'}. Tournaments require 4–5 players.</p>
                <button className="button button-primary gaming-font" onClick={onOpenTeam} type="button">
                  View Team Roster
                </button>
              </div>
            ) : !registrationOpen ? (
              <div>
                <h3 className="gaming-font text-amber">Registration Closed</h3>
                <p>
                  {slotsRemaining === 0
                    ? 'All 16 team slots have been filled.'
                    : 'Registration for this tournament is currently closed.'}
                </p>
              </div>
            ) : (
              <form className="portal-form" onSubmit={handleSubmit}>
                <h3 className="gaming-font">Register {team.team_name}</h3>
                <p className="portal-note">
                  Team size: {memberCount} players · {slotsRemaining} slot{slotsRemaining === 1 ? '' : 's'} remaining
                </p>
                <p className="portal-note">First come, first served · 16 team slots total.</p>
                <label>
                  Captain Email
                  <input
                    autoComplete="email"
                    defaultValue={user.email || ''}
                    maxLength="254"
                    name="contact_email"
                    required
                    type="email"
                  />
                </label>
                <label>
                  Captain Phone
                  <input
                    autoComplete="tel"
                    defaultValue={user.phone_number || ''}
                    maxLength="20"
                    minLength="7"
                    name="contact_phone"
                    pattern="[+()0-9 -]{7,20}"
                    required
                    type="tel"
                  />
                </label>
                {error && <p className="form-error" role="alert">{error}</p>}
                <button className="button button-primary gaming-font" disabled={isSubmitting} type="submit">
                  {isSubmitting ? 'Registering Team…' : 'Confirm Tournament Registration »'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}

export default TournamentRegistrationPage
