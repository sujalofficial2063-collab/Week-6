function Contact() {
  return (
    <section className="info-page contact-page">
      <p className="eyebrow">WE’RE HERE TO HELP</p>
      <h1>Say <em>hello.</em></h1>
      <p className="info-lead">
        Have a question, spotted an issue, or just want to share a thought? We’d love to hear from you.
      </p>
      <div className="contact-card">
        <span className="contact-icon" aria-hidden="true">✉</span>
        <div>
          <p className="metric-label">GET IN TOUCH</p>
          <a href="mailto:hello@daylightweather.app">hello@daylightweather.app</a>
          <p>We’ll get back to you as soon as we can.</p>
        </div>
      </div>
    </section>
  )
}

export default Contact
