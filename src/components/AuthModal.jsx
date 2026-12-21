import { useState } from 'react'

function AuthModal({ initialTab, onClose, onLogin, onRegister }) {
  const [activeTab, setActiveTab] = useState(initialTab)
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  function switchTab(tab) {
    setActiveTab(tab)
    setError('')
    setShowPassword(false)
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
              <input
                autoComplete="tel"
                inputMode="numeric"
                maxLength="10"
                name="phone_number"
                pattern="[6-9][0-9]{9}"
                placeholder="9876543210"
                required
                title="Enter a 10-digit mobile number starting with 6 to 9"
                type="tel"
              />
            </label>
            <label>
              Password
              <span className="password-input-wrap">
                <input
                  autoComplete="current-password"
                  name="password"
                  placeholder="Your password"
                  required
                  type={showPassword ? 'text' : 'password'}
                />
                <button
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  aria-pressed={showPassword}
                  className="password-visibility-toggle"
                  onClick={() => setShowPassword((visible) => !visible)}
                  type="button"
                >
                  <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
                    <path
                      d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.8"
                    />
                    <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.8" />
                    {showPassword && (
                      <path
                        d="m4 4 16 16"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeWidth="1.8"
                      />
                    )}
                  </svg>
                </button>
              </span>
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
                <input
                  autoComplete="tel"
                  inputMode="numeric"
                  maxLength="10"
                  name="phone_number"
                  pattern="[6-9][0-9]{9}"
                  placeholder="9876543210"
                  required
                  title="Enter a 10-digit mobile number starting with 6 to 9"
                  type="tel"
                />
              </label>
            </div>
            <label>
              Email Address
              <input
                autoComplete="email"
                maxLength="254"
                name="email"
                placeholder="you@example.com"
                required
                type="email"
              />
            </label>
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
