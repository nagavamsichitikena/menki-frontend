import { socialUrls } from '../data/siteContent'

function Footer() {
  return (
    <footer className="site-footer hud-font">
      <p>
        © 2026 <strong className="text-amber">Menki Gaming Academy</strong> · Tournaments
        &amp; Local Scrims.
      </p>
      <div>
        <a href={socialUrls.youtube} target="_blank" rel="noreferrer">YouTube</a>
        <a href={socialUrls.instagram} target="_blank" rel="noreferrer">Instagram</a>
        <a href="#home">Back to Top ↑</a>
      </div>
    </footer>
  )
}

export default Footer
