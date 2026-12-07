import { useEffect, useState } from 'react'
import { CITIES, fetchWeather, getWeatherDescription } from '../API/weatherApi.js'

function formatTemperature(value, unit, decimals = 0) {
  const converted = unit === 'fahrenheit' ? (value * 9) / 5 + 32 : value
  return `${converted.toFixed(decimals)}°`
}

function formatHour(time) {
  const hour = Number(time.slice(-5, -3))
  const period = hour >= 12 ? 'PM' : 'AM'
  return `${hour % 12 || 12} ${period}`
}

function Home({ unit }) {
  const [cityName, setCityName] = useState(CITIES[0].name)
  const [result, setResult] = useState(null)
  const city = CITIES.find((item) => item.name === cityName)

  useEffect(() => {
    const controller = new AbortController()

    fetchWeather(city, controller.signal)
      .then((data) => {
        setResult({ cityName: city.name, data })
      })
      .catch((error) => {
        if (error.name !== 'AbortError') {
          setResult({ cityName: city.name, error: true })
        }
      })

    return () => controller.abort()
  }, [city])

  const currentResult = result?.cityName === cityName ? result : null
  const weather = currentResult?.data
  const status = !currentResult ? 'loading' : currentResult.error ? 'error' : 'success'
  const current = weather?.current
  const description = current ? getWeatherDescription(current.weather_code) : null
  const currentHour = weather?.hourly?.time?.findIndex((time) => time.slice(0, 13) === current.time.slice(0, 13)) ?? 0
  const firstForecastHour = Math.max(currentHour, 0)
  const forecastHours = weather?.hourly?.time?.slice(firstForecastHour, firstForecastHour + 6) ?? []

  return (
    <div className="weather-page">
      <section className="page-heading">
        <div>
          <p className="eyebrow">YOUR DAILY FORECAST</p>
          <h1>A little more <em>sunshine.</em></h1>
          <p className="heading-copy">A clear view of the weather, wherever the day takes you.</p>
        </div>
        <label className="city-picker">
          <span>YOUR LOCATION</span>
          <select value={cityName} onChange={(event) => setCityName(event.target.value)}>
            {CITIES.map((item) => (
              <option key={item.name} value={item.name}>{item.name}, {item.country}</option>
            ))}
          </select>
        </label>
      </section>

      {status === 'loading' && (
        <section className="message-panel" role="status">
          <span className="loading-sun" aria-hidden="true">☀</span>
          <p>Checking the skies over {city.name}…</p>
        </section>
      )}
      {status === 'error' && (
        <section className="message-panel error-panel" role="alert">
          <span aria-hidden="true">☁</span>
          <p>We couldn’t load the latest forecast. Check your connection and try selecting the city again.</p>
        </section>
      )}
      {status === 'success' && current && (
        <>
          <section className="weather-hero">
            <div className="hero-topline">
              <span className="live-tag"><span /> LIVE WEATHER</span>
              <span>{weather.timezone_abbreviation} LOCAL TIME</span>
            </div>
            <div className="hero-main">
              <div>
                <p className="location-label">{city.name}, {city.country}</p>
                <p className="temperature">{formatTemperature(current.temperature_2m, unit)}<span>{unit === 'celsius' ? 'C' : 'F'}</span></p>
                <p className="condition">{description.label}</p>
              </div>
              <div className="hero-weather-icon" role="img" aria-label={description.label}>{description.icon}</div>
            </div>
            <div className="hero-bottom">
              <span>Feels like <strong>{formatTemperature(current.apparent_temperature, unit)}</strong></span>
              <span>Today’s high <strong>{formatTemperature(weather.daily.temperature_2m_max[0], unit)}</strong></span>
              <span>Low <strong>{formatTemperature(weather.daily.temperature_2m_min[0], unit)}</strong></span>
            </div>
          </section>

          <section className="metrics-grid" aria-label="Current weather details">
            <article className="metric-card">
              <div className="metric-icon humidity-icon" aria-hidden="true">◉</div>
              <p className="metric-label">HUMIDITY</p>
              <p className="metric-value">{current.relative_humidity_2m}<span>%</span></p>
              <p className="metric-note">Relative humidity</p>
            </article>
            <article className="metric-card">
              <div className="metric-icon wind-icon" aria-hidden="true">↗</div>
              <p className="metric-label">WIND SPEED</p>
              <p className="metric-value">{Math.round(current.wind_speed_10m)}<span> km/h</span></p>
              <p className="metric-note">At your location</p>
            </article>
            <article className="metric-card">
              <div className="metric-icon sunrise-icon" aria-hidden="true">↗</div>
              <p className="metric-label">SUNRISE</p>
              <p className="metric-value metric-time">{weather.daily.sunrise[0].slice(-5)}</p>
              <p className="metric-note">Local time</p>
            </article>
            <article className="metric-card">
              <div className="metric-icon sunset-icon" aria-hidden="true">↘</div>
              <p className="metric-label">SUNSET</p>
              <p className="metric-value metric-time">{weather.daily.sunset[0].slice(-5)}</p>
              <p className="metric-note">Local time</p>
            </article>
          </section>

          <section className="hourly-section">
            <div className="section-title">
              <div>
                <p className="eyebrow">PLAN YOUR DAY</p>
                <h2>Coming up today</h2>
              </div>
              <span>Next few hours</span>
            </div>
            <div className="hourly-list">
              {forecastHours.map((time, index) => {
                const label = index === 0 ? 'Now' : formatHour(time)
                const hourWeather = index === 0 ? description : getWeatherDescription(current.weather_code)
                return (
                  <article className={`hour-item${index === 0 ? ' current-hour' : ''}`} key={time}>
                    <span>{label}</span>
                    <span className="hour-icon" aria-hidden="true">{hourWeather.icon}</span>
                    <strong>{formatTemperature(weather.hourly.temperature_2m[firstForecastHour + index], unit)}</strong>
                  </article>
                )
              })}
            </div>
          </section>
        </>
      )}
    </div>
  )
}

export default Home
