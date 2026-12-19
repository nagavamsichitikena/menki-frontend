function ContactSection({ onShowToast }) {
  function handleSubmit(event) {
    event.preventDefault()
    event.currentTarget.reset()
    onShowToast(
      'Transmission Sent',
      'GG! Menki Academy management will respond soon.',
    )
  }

  return (
    <section className="section contact-section" id="contact">
      <div className="section-inner contact-inner">
        <div className="section-heading centered">
          <p className="eyebrow hud-font">// ACADEMY COMMS OPEN</p>
          <h2 className="gaming-font">
            Contact <span className="text-amber">Management</span>
          </h2>
          <p>
            Tournament partnerships, custom lobby hosting, or coaching inquiries—drop a
            message below.
          </p>
        </div>
        <form className="contact-form glass-hud" onSubmit={handleSubmit}>
          <div className="form-row">
            <label className="hud-font">
              Player / Team Name
              <input name="name" placeholder="e.g. Menki Squad" required />
            </label>
            <label className="hud-font">
              Email or BGMI ID
              <input name="contact" placeholder="e.g. 5123456789" required />
            </label>
          </div>
          <label className="hud-font">
            Message / Inquiry
            <textarea
              name="message"
              rows="4"
              placeholder="Ask about upcoming scrims, coaching, or sponsorships..."
              required
            />
          </label>
          <button className="button button-primary gaming-font" type="submit">
            Deploy Transmission »
          </button>
        </form>
      </div>
    </section>
  )
}

export default ContactSection
