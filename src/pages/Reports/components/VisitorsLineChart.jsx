import { useState } from 'react';

export default function VisitorsLineChart({ data, yMax, yTicks, subtitleDate }) {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const width = 640;
  const height = 236;
  const plotLeft = 44;
  const plotRight = 622;
  const plotTop = 18;
  const plotBottom = 204;
  const plotHeight = plotBottom - plotTop;

  const pointStart = 78;
  const pointEnd = 582;
  const stepX = data.length > 1 ? (pointEnd - pointStart) / (data.length - 1) : 0;

  const getX = (idx) => (data.length === 1 ? (pointStart + pointEnd) / 2 : pointStart + idx * stepX);
  const getY = (val) => plotBottom - (val / yMax) * plotHeight;

  const visitorsPath = data
    .map((d, i) => `${i === 0 ? 'M' : 'L'} ${getX(i).toFixed(1)} ${getY(d.visitors).toFixed(1)}`)
    .join(' ');
  const groupsPath = data
    .map((d, i) => `${i === 0 ? 'M' : 'L'} ${getX(i).toFixed(1)} ${getY(d.buyingGroups).toFixed(1)}`)
    .join(' ');

  return (
    <section className="card chart-card" aria-labelledby="visitors-chart-title">
      <div className="chart-header">
        <div>
          <h2 id="visitors-chart-title" className="card-title">
            Visitors and buying groups per day
          </h2>
          <p className="card-subtitle">{subtitleDate}</p>
        </div>

        <div className="chart-legend" aria-label="Chart legend">
          <span className="legend-item">
            <span className="legend-dot" style={{ backgroundColor: '#7a1f4b' }} />
            <span>Visitors</span>
          </span>
          <span className="legend-item">
            <span className="legend-dot" style={{ backgroundColor: '#c4902f' }} />
            <span>Buying groups</span>
          </span>
        </div>
      </div>

      <div className="chart-svg-wrap">
        <svg
          className="chart-svg"
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label="Line chart of visitors and buying groups per day"
        >
          {yTicks.map((tick) => {
            const y = getY(tick);
            return (
              <g key={tick}>
                <line
                  x1={plotLeft}
                  y1={y}
                  x2={plotRight}
                  y2={y}
                  stroke="#e6dde1"
                  strokeWidth="1"
                />
                <text
                  x={plotLeft - 10}
                  y={y + 4}
                  textAnchor="end"
                  fill="#6e6368"
                  fontSize="12"
                >
                  {tick}
                </text>
              </g>
            );
          })}

          <path
            d={visitorsPath}
            fill="none"
            stroke="#7a1f4b"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={groupsPath}
            fill="none"
            stroke="#c4902f"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {data.map((d, i) => {
            const cx = getX(i);
            const vy = getY(d.visitors);
            const gy = getY(d.buyingGroups);
            const isHovered = hoveredIdx === i;

            return (
              <g
                key={d.label}
                onMouseEnter={() => setHoveredIdx(i)}
                onMouseLeave={() => setHoveredIdx(null)}
                style={{ cursor: 'pointer' }}
              >
                <rect
                  x={cx - 26}
                  y={plotTop}
                  width="52"
                  height={plotHeight + 26}
                  fill="transparent"
                />
                {isHovered && (
                  <line
                    x1={cx}
                    y1={plotTop}
                    x2={cx}
                    y2={plotBottom}
                    stroke="#e6dce1"
                    strokeDasharray="3 3"
                    strokeWidth="1"
                  />
                )}
                <circle
                  cx={cx}
                  cy={vy}
                  r={isHovered ? 5.2 : 4}
                  fill="#7a1f4b"
                />
                <circle
                  cx={cx}
                  cy={gy}
                  r={isHovered ? 5.2 : 4}
                  fill="#c4902f"
                />
                <text
                  x={cx}
                  y={plotBottom + 22}
                  textAnchor="middle"
                  fill="#5e5459"
                  fontSize="12"
                >
                  {d.label}
                </text>
              </g>
            );
          })}
        </svg>

        {hoveredIdx !== null && data[hoveredIdx] && (
          <div
            className="chart-tooltip"
            style={{
              left: `${(getX(hoveredIdx) / width) * 100}%`,
              top: `${Math.max(12, (getY(data[hoveredIdx].visitors) / height) * 100 - 4)}%`,
            }}
          >
            <div>
              <strong>{data[hoveredIdx].label}</strong>
            </div>
            <div>Visitors: {data[hoveredIdx].visitors}</div>
            <div>Buying groups: {data[hoveredIdx].buyingGroups}</div>
          </div>
        )}
      </div>
    </section>
  );
}
