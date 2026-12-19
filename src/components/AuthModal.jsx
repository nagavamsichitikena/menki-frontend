import { useState } from 'react'

function AuthModal({ initialTab, onClose, onLogin, onRegister }) {
  const [activeTab, setActiveTab] = useState(initialTab)
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  function switchTab(tab) {
    setActiveTab(tab)
    setError('')
  }

  async function handleSubmit(event, submit, switchToLogin = false) {
    event.preventDefault()
    setError('')
    setIsSubmitting(true)

    try {
      const message = await submit(Object.fromEntries(new FormData(event.currentTarget)))
      setError(message)
      if (switchToLogin) {
        switchTab('login')
      }
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : 'The request could not be completed.',
      )
    } finally {
      setIsSubmitting(false)
    }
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
              Phone Number
              <input autoComplete="tel" name="phone_number" placeholder="9876543210" required type="tel" />
            </label>
            <label>
              Password
              <input autoComplete="current-password" name="password" placeholder="Your password" required type="password" />
            </label>
            {error && <p className="form-error" role="alert">{error}</p>}
            <button className="button button-primary gaming-font" disabled={isSubmitting} type="submit">
              {isSubmitting ? 'Signing In…' : 'Login to Academy »'}
            </button>
          </form>
        ) : (
          <form className="portal-form" onSubmit={(event) => handleSubmit(event, onRegister, true)}>
            <div className="form-row">
              <label>
                Full Name
                <input autoComplete="name" name="full_name" placeholder="e.g. Rahul Verma" required />
              </label>
              <label>
                Phone Number
                <input autoComplete="tel" name="phone_number" placeholder="9876543210" required type="tel" />
              </label>
            </div>
            <label>
              Password
              <input autoComplete="new-password" minLength="6" name="password" placeholder="Create password" required type="password" />
            </label>
            <div className="form-row">
              <label>
                BGMI In-Game Name (IGN)
                <input name="bgmi_ign" placeholder="e.g. MENKI Clutch" required />
              </label>
              <label>
                BGMI UID
                <input
                  inputMode="numeric"
                  name="bgmi_uid"
                  pattern="[0-9]+"
                  placeholder="e.g. 5123456789"
                  required
                  title="Enter a numeric BGMI UID"
                />
              </label>
            </div>
            {error && <p className="form-error" role="alert">{error}</p>}
            <button className="button button-primary gaming-font" disabled={isSubmitting} type="submit">
              {isSubmitting ? 'Creating Profile…' : 'Create Player Profile »'}
            </button>
            <p className="portal-note">
              Your player profile is sent to the Menki Academy API.
            </p>
          </form>
        )}
      </section>
    </div>
  )
}

export default AuthModal
