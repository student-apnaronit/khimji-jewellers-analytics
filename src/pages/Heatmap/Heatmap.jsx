import { useState } from 'react'
import './Heatmap.css'

const DWELL_ROWS = [
  { name: 'Diamond counter', dwell: '8m 24s', change: '+12%', tone: 'high' },
  { name: 'Gold counter', dwell: '6m 42s', change: '+8%', tone: 'medium' },
  { name: 'Bridal counter', dwell: '5m 18s', change: '+4%', tone: 'medium' },
  { name: 'Entrance', dwell: '3m 36s', change: '-2%', tone: 'low' },
]

const COUNTERS = [
  { x: 55, y: 90, w: 155, h: 58, label: 'Diamond' },
  { x: 268, y: 90, w: 155, h: 58, label: 'Gold' },
  { x: 480, y: 90, w: 155, h: 58, label: 'Bridal' },
  { x: 55, y: 240, w: 155, h: 58, label: 'Gemstone' },
  { x: 268, y: 240, w: 155, h: 58, label: 'Antique' },
  { x: 480, y: 240, w: 155, h: 58, label: 'Silver' },
]

export default function Heatmap() {
  const [dateRange, setDateRange] = useState('23 Dec 2026')
  const [hour, setHour] = useState(18)
  const [compare, setCompare] = useState(true)

  const startHour = hour
  const endHour = hour + 1
  const formatHour = (value) => {
    const suffix = value >= 12 ? 'PM' : 'AM'
    const normalized = value > 12 ? value - 12 : value
    return `${normalized}:00 ${suffix}`
  }

  return (
    <main className="heatmap-page">
      <section className="heatmap-controls card">
        <div className="heatmap-control-group">
          <label>
            <span>Date range</span>
            <select value={dateRange} onChange={(event) => setDateRange(event.target.value)}>
              <option>23 Dec 2026</option>
              <option>22 Dec 2026</option>
              <option>16 - 22 Dec 2026</option>
              <option>17 - 23 Nov 2026</option>
            </select>
          </label>
          <label className="hour-control">
            <span>Hour</span>
            <input
              type="range"
              min="10"
              max="21"
              value={hour}
              onChange={(event) => setHour(Number(event.target.value))}
              aria-label="Hour"
            />
            <strong>{formatHour(startHour)} - {formatHour(endHour)}</strong>
          </label>
        </div>
        <label className="compare-control">
          <input
            type="checkbox"
            checked={compare}
            onChange={(event) => setCompare(event.target.checked)}
          />
          <span>Compare with last week</span>
        </label>
      </section>

      <section className="heatmap-grid">
        <article className="card floor-plan-card">
          <header className="heatmap-card-header">
            <div>
              <h2>Showroom floor plan</h2>
              <p>Top view · Customer dwell intensity</p>
            </div>
            <div className="heat-legend" aria-label="Heat intensity legend">
              <span>Low</span>
              <i className="legend-gradient" />
              <span>High</span>
            </div>
          </header>

          <div className="floor-plan-wrap">
            <svg viewBox="0 0 690 380" role="img" aria-label="Showroom floor plan heatmap">
              <defs>
                <radialGradient id="heatHigh">
                  <stop offset="0%" stopColor="#7A1F4B" stopOpacity="0.95" />
                  <stop offset="55%" stopColor="#C4902F" stopOpacity="0.72" />
                  <stop offset="100%" stopColor="#C4902F" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="heatMedium">
                  <stop offset="0%" stopColor="#C4902F" stopOpacity="0.82" />
                  <stop offset="60%" stopColor="#E0C37D" stopOpacity="0.42" />
                  <stop offset="100%" stopColor="#E0C37D" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="heatLow">
                  <stop offset="0%" stopColor="#E6B95C" stopOpacity="0.72" />
                  <stop offset="100%" stopColor="#F1E8CE" stopOpacity="0" />
                </radialGradient>
              </defs>

              <rect x="20" y="20" width="650" height="340" rx="8" fill="#fff" stroke="#3B2430" strokeWidth="2" />
              <rect x="270" y="14" width="150" height="12" fill="#fff" />
              <line x1="270" y1="20" x2="310" y2="20" stroke="#7A1F4B" strokeWidth="3" />
              <line x1="380" y1="20" x2="420" y2="20" stroke="#7A1F4B" strokeWidth="3" />
              <text x="345" y="50" textAnchor="middle" className="floor-plan-label">Entrance</text>

              <circle cx="133" cy="119" r="75" fill="url(#heatHigh)" />
              <circle cx="345" cy="119" r="68" fill="url(#heatMedium)" />
              <circle cx="557" cy="119" r="62" fill="url(#heatMedium)" />
              <circle cx="133" cy="269" r="52" fill="url(#heatLow)" />
              <circle cx="345" cy="269" r="58" fill="url(#heatMedium)" />
              <circle cx="557" cy="269" r="48" fill="url(#heatLow)" />

              {COUNTERS.map((counter) => (
                <g key={counter.label}>
                  <rect
                    x={counter.x}
                    y={counter.y}
                    width={counter.w}
                    height={counter.h}
                    rx="6"
                    fill="rgba(255,255,255,0.82)"
                    stroke="#4A1230"
                    strokeWidth="2"
                  />
                  <text
                    x={counter.x + counter.w / 2}
                    y={counter.y + counter.h / 2 + 5}
                    textAnchor="middle"
                    className="floor-plan-counter"
                  >
                    {counter.label}
                  </text>
                </g>
              ))}

              <rect x="270" y="330" width="150" height="30" rx="6" fill="#F8F6F7" stroke="#3B2430" strokeWidth="2" />
              <text x="345" y="350" textAnchor="middle" className="floor-plan-label">Till</text>
            </svg>
          </div>
        </article>

        <aside className="card dwell-panel">
          <header className="heatmap-card-header">
            <div>
              <h2>Average dwell time</h2>
              <p>{compare ? 'Compared with last week' : 'Selected time period'}</p>
            </div>
          </header>
          <div className="dwell-list">
            {DWELL_ROWS.map((row) => (
              <div className="dwell-row" key={row.name}>
                <div className="dwell-row-title">
                  <span className={`dwell-dot ${row.tone}`} />
                  <span>{row.name}</span>
                </div>
                <strong>{row.dwell}</strong>
                <span className={row.change.startsWith('+') ? 'positive-change' : 'negative-change'}>
                  {row.change}
                </span>
              </div>
            ))}
          </div>
          <div className="dwell-summary">
            <span>Average across showroom</span>
            <strong>5m 59s</strong>
          </div>
        </aside>
      </section>
    </main>
  )
}
