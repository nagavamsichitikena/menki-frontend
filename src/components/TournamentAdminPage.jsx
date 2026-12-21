import { useEffect, useState } from 'react'
import {
  createTournament,
  exportTournamentRegistrations,
  getAdminTeams,
  getAdminTournaments,
  setTournamentRegistration,
  updateTournament,
} from '../services/authApi'
import { formatTournamentDate } from '../utils/tournament'

const emptyTournament = {
  title: '',
  label: '',
  scheduled_at: '',
  description: '',
  format: '',
  maps: '',
  extra_info: '',
  color: 'amber',
}

function getErrorMessage(error) {
  return error instanceof Error ? error.message : 'An unexpected error occurred.'
}

function TournamentAdminPage({ onClose }) {
  const [tournaments, setTournaments] = useState([])
  const [teams, setTeams] = useState([])
  const [form, setForm] = useState(emptyTournament)
  const [editingId, setEditingId] = useState(null)
  const [activeSection, setActiveSection] = useState('tournaments')
  const [loading, setLoading] = useState(true)
  const [teamsLoading, setTeamsLoading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [exportingId, setExportingId] = useState(null)
  const [error, setError] = useState('')

  async function loadTournaments() {
    try {
      const response = await getAdminTournaments()
      setTournaments(response.tournaments)
      setError('')
    } catch (loadError) {
      setError(getErrorMessage(loadError))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    let active = true
    getAdminTournaments()
      .then((response) => {
        if (active) {
          setTournaments(response.tournaments)
          setError('')
        }
      })
      .catch((loadError) => {
        if (active) {
          setError(getErrorMessage(loadError))
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false)
        }
      })

    return () => {
      active = false
    }
  }, [])

  function startEditing(tournament) {
    setEditingId(tournament.id)
    setForm({
      title: tournament.title,
      label: tournament.label,
      scheduled_at: tournament.scheduled_at,
      description: tournament.description,
      format: tournament.format,
      maps: tournament.maps,
      extra_info: tournament.extra_info,
      color: tournament.color,
    })
    setError('')
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setSaving(true)
    setError('')
    try {
      if (editingId) {
        await updateTournament(editingId, form)
      } else {
        await createTournament(form)
      }
      setForm(emptyTournament)
      setEditingId(null)
      setLoading(true)
      await loadTournaments()
    } catch (saveError) {
      setError(getErrorMessage(saveError))
    } finally {
      setSaving(false)
    }
  }

  async function toggleRegistration(tournament) {
    setError('')
    try {
      await setTournamentRegistration(tournament.id, !tournament.registration_open)
      setLoading(true)
      await loadTournaments()
    } catch (updateError) {
      setError(getErrorMessage(updateError))
    }
  }

  async function showTeams() {
    setActiveSection('teams')
    setTeamsLoading(true)
    setError('')
    try {
      const response = await getAdminTeams()
      setTeams(response.teams)
    } catch (loadError) {
      setError(getErrorMessage(loadError))
    } finally {
      setTeamsLoading(false)
    }
  }

  async function exportRegistrations(tournament) {
    setExportingId(tournament.id)
    setError('')
    try {
      const workbook = await exportTournamentRegistrations(tournament.id)
      const url = window.URL.createObjectURL(workbook)
      const link = document.createElement('a')
      const safeTitle = tournament.title.replace(/[^\w-]+/g, '-').replace(/^-|-$/g, '') || 'tournament'
      link.href = url
      link.download = `${safeTitle}-registrations.xlsx`
      document.body.appendChild(link)
      link.click()
      link.remove()
      window.setTimeout(() => window.URL.revokeObjectURL(url), 1000)
    } catch (exportError) {
      setError(getErrorMessage(exportError))
    } finally {
      setExportingId(null)
    }
  }

  return (
    <div className="modal-backdrop" onClick={onClose} role="presentation">
      <section
        aria-labelledby="tournament-admin-title"
        aria-modal="true"
        className="portal-modal tournament-admin-page glass-hud"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
      >
        <header className="modal-header portal-header">
          <div>
            <p className="eyebrow hud-font">// ADMINISTRATION</p>
            <h2 className="gaming-font" id="tournament-admin-title">Manage Tournaments</h2>
          </div>
          <button className="close-button" onClick={onClose} type="button">Close [X]</button>
        </header>

        <div className="portal-tabs admin-section-tabs">
          <button
            aria-pressed={activeSection === 'tournaments'}
            className={activeSection === 'tournaments' ? 'active' : ''}
            onClick={() => setActiveSection('tournaments')}
            type="button"
          >
            Tournaments
          </button>
          <button
            aria-pressed={activeSection === 'teams'}
            className={activeSection === 'teams' ? 'active' : ''}
            onClick={showTeams}
            type="button"
          >
            Teams
          </button>
        </div>

        {activeSection === 'tournaments' ? (
          <>
        <form className="portal-form tournament-admin-form" onSubmit={handleSubmit}>
          <h3 className="gaming-font">{editingId ? 'Edit Tournament' : 'Create Tournament'}</h3>
          <div className="tournament-admin-fields">
            <label>
              Tournament Name
              <input
                maxLength="120"
                onChange={(event) => setForm({ ...form, title: event.target.value })}
                required
                value={form.title}
              />
            </label>
            <label>
              Category
              <input
                maxLength="60"
                onChange={(event) => setForm({ ...form, label: event.target.value })}
                required
                value={form.label}
              />
            </label>
            <label>
              Date &amp; Time (IST)
              <input
                onChange={(event) => setForm({ ...form, scheduled_at: event.target.value })}
                required
                type="datetime-local"
                value={form.scheduled_at}
              />
            </label>
            <label>
              Card Color
              <select onChange={(event) => setForm({ ...form, color: event.target.value })} value={form.color}>
                <option value="amber">Amber</option>
                <option value="crimson">Crimson</option>
                <option value="cyan">Cyan</option>
              </select>
            </label>
            <label className="tournament-admin-wide">
              Description
              <textarea
                onChange={(event) => setForm({ ...form, description: event.target.value })}
                required
                rows="3"
                value={form.description}
              />
            </label>
            <label>
              Format
              <input
                maxLength="160"
                onChange={(event) => setForm({ ...form, format: event.target.value })}
                required
                value={form.format}
              />
            </label>
            <label>
              Maps
              <input
                maxLength="255"
                onChange={(event) => setForm({ ...form, maps: event.target.value })}
                required
                value={form.maps}
              />
            </label>
            <label className="tournament-admin-wide">
              Additional Details
              <input
                maxLength="255"
                onChange={(event) => setForm({ ...form, extra_info: event.target.value })}
                required
                value={form.extra_info}
              />
            </label>
          </div>
          {error && <p className="form-error" role="alert">{error}</p>}
          <div className="tournament-admin-actions">
            <button className="button button-primary gaming-font" disabled={saving} type="submit">
              {saving ? 'Saving…' : editingId ? 'Save Tournament' : 'Create Tournament'}
            </button>
            {editingId && (
              <button
                className="button button-outline gaming-font"
                onClick={() => {
                  setEditingId(null)
                  setForm(emptyTournament)
                  setError('')
                }}
                type="button"
              >
                Cancel Edit
              </button>
            )}
          </div>
        </form>

        <div className="tournament-admin-list">
          <h3 className="gaming-font">Tournaments &amp; Registered Teams</h3>
          {loading ? (
            <p role="status">Loading tournament records…</p>
          ) : tournaments.length === 0 ? (
            <p>No tournaments have been created yet.</p>
          ) : tournaments.map((tournament) => (
            <article className="tournament-admin-item" key={tournament.id}>
              <div className="tournament-admin-item-heading">
                <div>
                  <p className="eyebrow hud-font">{tournament.label} · {formatTournamentDate(tournament.scheduled_at)}</p>
                  <h4 className="gaming-font">{tournament.title}</h4>
                </div>
                <strong className="hud-font">
                  {tournament.registered_count} / {tournament.capacity} TEAMS
                </strong>
              </div>
              <p>{tournament.description}</p>
              <div className="tournament-admin-actions">
                <button className="button button-outline gaming-font" onClick={() => startEditing(tournament)} type="button">
                  Edit Details
                </button>
                <button
                  className="button button-outline gaming-font"
                  disabled={tournament.registered_count >= tournament.capacity}
                  onClick={() => toggleRegistration(tournament)}
                  type="button"
                >
                  {tournament.registration_open ? 'Close Registration' : 'Open Registration'}
                </button>
                <button
                  className="button button-outline gaming-font"
                  disabled={exportingId === tournament.id}
                  onClick={() => exportRegistrations(tournament)}
                  type="button"
                >
                  {exportingId === tournament.id ? 'Exporting…' : 'Export Excel'}
                </button>
              </div>
              {tournament.registered_teams.length > 0 ? (
                <ul className="registered-team-list">
                  {tournament.registered_teams.map((registration) => (
                    <li key={registration.team_code}>
                      <strong>{registration.team_name}</strong>
                      <span>{registration.team_code} · Captain: {registration.captain_name}</span>
                      <span>{registration.contact_email} · {registration.contact_phone}</span>
                      <span>Registered {registration.registered_at}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="portal-note">No teams registered yet.</p>
              )}
            </article>
          ))}
        </div>
          </>
        ) : (
          <section aria-labelledby="admin-teams-title" className="admin-teams-section">
            <h3 className="gaming-font" id="admin-teams-title">All Teams &amp; Rosters</h3>
            {error && <p className="form-error" role="alert">{error}</p>}
            {teamsLoading ? (
              <p role="status">Loading teams…</p>
            ) : teams.length === 0 ? (
              <p>No teams have been created yet.</p>
            ) : (
              <div className="admin-team-list">
                {teams.map((team) => (
                  <article className="tournament-admin-item" key={team.id}>
                    <div className="tournament-admin-item-heading">
                      <div>
                        <p className="eyebrow hud-font">TEAM ID · {team.team_code}</p>
                        <h4 className="gaming-font">{team.team_name}</h4>
                      </div>
                      <strong className="hud-font">
                        {team.members.length} {team.members.length === 1 ? 'PLAYER' : 'PLAYERS'}
                      </strong>
                    </div>
                    <div className="admin-team-captain">
                      <strong>Captain</strong>
                      <span>{team.captain.full_name} · {team.captain.bgmi_ign || 'No IGN'}</span>
                      <span>BGMI UID: {team.captain.bgmi_uid} · Phone: {team.captain.phone_number}</span>
                    </div>
                    <h5 className="hud-font">Team Members</h5>
                    <ul className="registered-team-list">
                      {team.members.map((member) => (
                        <li key={member.user_id}>
                          <strong>
                            {member.full_name} {member.member_role === 'captain' ? '(Captain)' : ''}
                          </strong>
                          <span>IGN: {member.bgmi_ign || '—'} · BGMI UID: {member.bgmi_uid}</span>
                          <span>Phone: {member.phone_number} · Joined: {member.joined_at}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            )}
          </section>
        )}
      </section>
    </div>
  )
}

export default TournamentAdminPage
