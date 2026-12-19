import { navigationLinks, socialUrls } from '../data/siteContent'

function Header({ user, onLogin, onOpenTeam }) {
  const displayName = user?.ign || user?.name || 'Player'

  return (
    <nav className="site-nav glass-hud">
      <a className="brand" href="#home" aria-label="Menki Gaming Academy home">
        <span className="brand-mark gaming-font">MG</span>
        <span>
          <strong className="gaming-font">MENKI <b>ACADEMY</b></strong>
          <small className="hud-font text-cyan">● SCRIMS &amp; TOURNAMENTS</small>
        </span>
      </a>
      <div className="nav-links hud-font">
        {navigationLinks.map(([label, target]) => (
          <a href={`#${target}`} key={target}>
            {label}
          </a>
        ))}
      </div>
      <div className="nav-actions">
        <a
          className="youtube-link gaming-font"
          href={socialUrls.youtube}
          target="_blank"
          rel="noreferrer"
        >
          YT
        </a>
        {user ? (
          <button className="nav-profile hud-font" onClick={onOpenTeam} type="button">
            <span className="profile-initial">{displayName.charAt(0).toUpperCase()}</span>
            <span>{displayName}</span>
          </button>
        ) : (
          <button className="nav-login gaming-font" onClick={onLogin} type="button">
            Login
          </button>
        )}
      </div>
    </nav>
  )
}

export default Header
