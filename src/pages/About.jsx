import { Link } from 'react-router-dom'

function About() {
  return (
    <section className="info-page">
      <p className="eyebrow">A FORECAST WITH A FRESH PERSPECTIVE</p>
      <h1>Weather for <em>real life.</em></h1>
      <p className="info-lead">
        Daylight makes it easy to check what the sky has in store. Get the essentials at a glance,
        from the temperature outside to the little details that help you plan your day.
      </p>
      <div className="info-cards">
        <article><span aria-hidden="true">🌍</span><h2>Around the world</h2><p>Switch between cities to see current local conditions wherever you need them.</p></article>
        <article><span aria-hidden="true">🌡️</span><h2>Your preferred units</h2><p>Choose Celsius or Fahrenheit. Your selection stays saved on this device.</p></article>
        <article><span aria-hidden="true">☁️</span><h2>Live and up to date</h2><p>Weather data is fetched on demand from the Open-Meteo forecast service.</p></article>
      </div>
      <Link className="text-link" to="/">Explore the forecast <span aria-hidden="true">→</span></Link>
    </section>
  )
}

export default About
