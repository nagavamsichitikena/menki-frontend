import { heroStats } from '../data/siteContent'

function Hero({ onRegister }) {
  return (
    <section className="hero-section" id="home">
      <div className="hero-grid" />
      <div className="hero-glow" />
      <div className="hero-content">
        <div className="status-pill hud-font">
          <span /> BGMI ESPORTS ACADEMY · DAILY LOCAL SCRIMS
        </div>
        <div className="hero-avatar gaming-font">MG</div>
        <p className="hud-font text-amber tracking-widest">EST. 2025</p>
        <h1 className="gaming-font">
          MENKI <span>ACADEMY</span>
        </h1>
        <h2 className="hud-font text-cyan">
          Local Scrims, Community Tournaments &amp; Pro-Level Coaching
        </h2>
        <p className="hero-description">
          A dedicated BGMI training ground built for squads ready to climb from underdog lobbies
          to competitive tournaments. Register your profile, form or join a squad with your
          unique Team ID, and drop into organized scrims every week.
        </p>
        <div className="hero-actions">
          <button className="button button-primary gaming-font" onClick={onRegister} type="button">
            Register Your Squad »
          </button>
          <a
            className="button button-outline gaming-font"
            href="#tournaments"
          >
            View Scrim Schedule
          </a>
        </div>
        <div className="stat-grid">
          {heroStats.map(([value, label, color]) => (
            <div className="stat-card glass-hud" key={label}>
              <strong className={`gaming-font text-${color}`}>{value}</strong>
              <span className="hud-font">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Hero
