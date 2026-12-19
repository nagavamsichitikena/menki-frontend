import { socialCards } from '../data/siteContent'

function SocialSection() {
  return (
    <section className="section section-grid" id="socials">
      <div className="section-inner">
        <div className="section-heading centered">
          <p className="eyebrow hud-font">// CONNECT ACROSS FREQUENCIES</p>
          <h2 className="gaming-font">
            Official <span className="text-amber">Academy Hub</span>
          </h2>
        </div>
        <div className="social-grid">
          {socialCards.map((social) => (
            <a
              className={`social-card glass-hud border-${social.color}`}
              href={social.href}
              key={social.name}
              target="_blank"
              rel="noreferrer"
            >
              <span className={`social-icon text-${social.color}`}>
                {social.name === 'YouTube' ? '▶' : '◎'}
              </span>
              <h3 className="gaming-font">{social.name}</h3>
              <p className="hud-font text-cyan">{social.handle}</p>
              <p>{social.description}</p>
              <strong className="gaming-font text-amber">{social.action}</strong>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default SocialSection
