import { useState } from 'react'

function TeamModal({
  user,
  team,
  initialTab,
  inviteId,
  onClose,
  onLogout,
  onCreate,
  onJoin,
  onLeave,
  onShare,
  onCopy,
}) {
  const [activeTab, setActiveTab] = useState(initialTab)
  const [joinTeamId, setJoinTeamId] = useState(inviteId || '')
  const [joinError, setJoinError] = useState('')
  const initials = (user.ign || user.name || 'P').charAt(0).toUpperCase()

  function handleCreate(event) {
    event.preventDefault()
    onCreate(new FormData(event.currentTarget).get('teamName').toString().trim())
  }

  function handleJoin(event) {
    event.preventDefault()
    const error = onJoin(joinTeamId.trim().toUpperCase())
    setJoinError(error || '')
  }

  return (
    <div className="modal-backdrop" onClick={onClose} role="presentation">
      <section
        aria-labelledby="team-modal-title"
        aria-modal="true"
        className="portal-modal team-modal glass-hud"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
      >
        <header className="modal-header portal-header">
          <div className="player-summary">
            <span className="profile-initial">{initials}</span>
            <div>
              <h2 className="gaming-font" id="team-modal-title">{user.ign || user.name}</h2>
              <p className="hud-font">
                {user.role ? `${user.role} · ` : ''}
                {user.phone_number}
              </p>
            </div>
          </div>
          <div className="modal-controls">
            <button className="close-button secondary" onClick={onLogout} type="button">Logout</button>
            <button className="close-button" onClick={onClose} type="button">Close [X]</button>
          </div>
        </header>

        {team ? (
          <div className="team-view">
            <div className="team-summary">
              <div>
                <p className="eyebrow hud-font">TEAM NAME</p>
                <h3 className="gaming-font">{team.name}</h3>
              </div>
              <div className="team-id">
                <span className="hud-font">UNIQUE TEAM ID</span>
                <strong className="gaming-font">{team.id}</strong>
              </div>
            </div>
            <div className="team-actions">
              <button className="button button-primary gaming-font" onClick={onShare} type="button">
                Share Invite Link
              </button>
              <button className="button button-outline gaming-font" onClick={onCopy} type="button">
                Copy ID
              </button>
            </div>
            <div className="roster-heading hud-font">
              <strong>// SQUAD ROSTER</strong>
              <span>{team.members.length} {team.members.length === 1 ? 'Player' : 'Players'}</span>
            </div>
            <ol className="team-roster">
              {team.members.map((member, index) => (
                <li key={member.userId || `${member.name}-${index}`}>
                  <span className="roster-player">
                    <span className="roster-number">{index + 1}</span>
                    <strong className="gaming-font">{member.name}</strong>
                  </span>
                  <span className={member.isOwner ? 'owner-badge' : 'member-badge'}>
                    {member.isOwner ? 'Owner' : 'Member'}
                  </span>
                </li>
              ))}
            </ol>
            <div className="leave-team">
              <button className="close-button secondary" onClick={onLeave} type="button">
                Leave Team
              </button>
            </div>
          </div>
        ) : (
          <div className="team-setup">
            <div className="section-heading centered">
              <p className="eyebrow hud-font">// TEAM SECTION</p>
              <h3 className="gaming-font">
                Create or Join a <span className="text-cyan">Squad</span>
              </h3>
              <p>Form a team to get a shareable Team ID, or join your friend&apos;s squad.</p>
            </div>
            <div className="portal-tabs">
              <button
                aria-pressed={activeTab === 'create'}
                className={activeTab === 'create' ? 'active' : ''}
                onClick={() => {
                  setActiveTab('create')
                  setJoinError('')
                }}
                type="button"
              >
                Create Team
              </button>
              <button
                aria-pressed={activeTab === 'join'}
                className={activeTab === 'join' ? 'active cyan' : ''}
                onClick={() => {
                  setActiveTab('join')
                  setJoinError('')
                }}
                type="button"
              >
                Join Team
              </button>
            </div>
            {activeTab === 'create' ? (
              <form className="portal-form" onSubmit={handleCreate}>
                <label>
                  Team Name
                  <input maxLength="30" minLength="2" name="teamName" placeholder="e.g. Menki Dominators" required />
                </label>
                <button className="button button-primary gaming-font" type="submit">
                  Create Team &amp; Generate ID »
                </button>
              </form>
            ) : (
              <form className="portal-form" onSubmit={handleJoin}>
                <label>
                  Enter Friend&apos;s Team ID
                  <input
                    onChange={(event) => setJoinTeamId(event.target.value)}
                    placeholder="e.g. MNK-4829"
                    required
                    value={joinTeamId}
                  />
                </label>
                {joinError && <p className="form-error" role="alert">{joinError}</p>}
                <button className="button button-outline gaming-font" type="submit">
                  Join Squad »
                </button>
              </form>
            )}
          </div>
        )}
      </section>
    </div>
  )
}

export default TeamModal
