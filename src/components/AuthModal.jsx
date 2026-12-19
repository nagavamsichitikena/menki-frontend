import { useState } from 'react'

function AuthModal({ initialTab, onClose, onLogin, onRegister }) {
  const [activeTab, setActiveTab] = useState(initialTab)
  const [error, setError] = useState('')

  function switchTab(tab) {
    setActiveTab(tab)
    setError('')
  }

  function handleSubmit(event, submit) {
    event.preventDefault()
    setError(submit(Object.fromEntries(new FormData(event.currentTarget))))
  }

  return (
    <div className="modal-backdrop" onClick={onClose} role="presentation">
      <section
        aria-labelledby="auth-modal-title"
        aria-modal="true"
        className="portal-modal glass-hud"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
      >
        <header className="modal-header portal-header">
          <div>
            <p className="eyebrow hud-font">// PLAYER PORTAL</p>
            <h2 className="gaming-font" id="auth-modal-title">
              Academy <span className="text-amber">Access</span>
            </h2>
          </div>
          <button className="close-button" onClick={onClose} type="button">Close [X]</button>
        </header>

        <div className="portal-tabs">
          <button
            aria-pressed={activeTab === 'login'}
            className={activeTab === 'login' ? 'active' : ''}
            onClick={() => switchTab('login')}
            type="button"
          >
            Login
          </button>
          <button
            aria-pressed={activeTab === 'register'}
            className={activeTab === 'register' ? 'active' : ''}
            onClick={() => switchTab('register')}
            type="button"
          >
            Register
          </button>
        </div>

        {activeTab === 'login' ? (
          <form className="portal-form" onSubmit={(event) => handleSubmit(event, onLogin)}>
            <label>
              Email Address
              <input autoComplete="email" name="email" placeholder="player@example.com" required type="email" />
            </label>
            <label>
              Password
              <input autoComplete="current-password" name="password" placeholder="Your password" required type="password" />
            </label>
            {error && <p className="form-error" role="alert">{error}</p>}
            <button className="button button-primary gaming-font" type="submit">
              Login to Academy »
            </button>
          </form>
        ) : (
          <form className="portal-form" onSubmit={(event) => handleSubmit(event, onRegister)}>
            <div className="form-row">
              <label>
                Full Name
                <input autoComplete="name" name="name" placeholder="e.g. Rahul Verma" required />
              </label>
              <label>
                Phone Number
                <input autoComplete="tel" name="phone" placeholder="+91 9876543210" required type="tel" />
              </label>
            </div>
            <div className="form-row">
              <label>
                Email Address
                <input autoComplete="email" name="email" placeholder="player@example.com" required type="email" />
              </label>
              <label>
                Password
                <input autoComplete="new-password" minLength="4" name="password" placeholder="Create password" required type="password" />
              </label>
            </div>
            <div className="form-row">
              <label>
                BGMI In-Game Name (IGN)
                <input name="ign" placeholder="e.g. MENKI Clutch" required />
              </label>
              <label>
                BGMI UID
                <input
                  inputMode="numeric"
                  name="uid"
                  pattern="[0-9]{7,12}"
                  placeholder="e.g. 5123456789"
                  required
                  title="Enter a valid numeric BGMI UID"
                />
              </label>
            </div>
            {error && <p className="form-error" role="alert">{error}</p>}
            <button className="button button-primary gaming-font" type="submit">
              Create Player Profile »
            </button>
            <p className="portal-note">
              Demo portal: profile data is stored in this browser. Use server-side
              authentication before collecting real credentials.
            </p>
          </form>
        )}
      </section>
    </div>
  )
}

export default AuthModal
