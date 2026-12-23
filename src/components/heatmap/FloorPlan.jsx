import { COUNTERS, HEAT_GRADIENTS, HEAT_SPOTS } from '../../data/floorPlan.js';

export default function FloorPlan() {
  return (
    <svg
      viewBox="0 0 760 440"
      className="w-full h-auto"
      role="img"
      aria-label="Showroom top-view floor plan with customer dwell heatmap"
    >
      <defs>
        {Object.entries(HEAT_GRADIENTS).map(([level, stops]) => (
          <radialGradient key={level} id={`heat-${level}`} cx="50%" cy="50%" r="50%">
            {stops.map(([offset, color, opacity]) => (
              <stop key={offset} offset={offset} stopColor={color} stopOpacity={opacity} />
            ))}
          </radialGradient>
        ))}
      </defs>

      {/* Outer walls */}
      <rect x="20" y="20" width="720" height="400" rx="8" fill="#FFFFFF" stroke="#2B1722" strokeWidth="2" />

      {/* Entrance */}
      <rect x="300" y="14" width="160" height="12" fill="#FFFFFF" />
      <line x1="300" y1="20" x2="340" y2="20" stroke="#7A1F4B" strokeWidth="3" />
      <line x1="420" y1="20" x2="460" y2="20" stroke="#7A1F4B" strokeWidth="3" />
      <text x="380" y="48" textAnchor="middle" className="fill-on-surface text-[14px] font-semibold">
        Entrance
      </text>

      {/* Heat spots sit underneath the counter outlines */}
      {HEAT_SPOTS.map(({ id, cx, cy, r, level }) => (
        <circle key={id} cx={cx} cy={cy} r={r} fill={`url(#heat-${level})`} />
      ))}

      {COUNTERS.map(({ label, x, y, width, height, rx = 6, textX, textY, small }) => (
        <g key={label}>
          <rect x={x} y={y} width={width} height={height} rx={rx} fill="none" stroke="#4A1230" strokeWidth="2" />
          <text
            x={textX}
            y={textY}
            textAnchor="middle"
            className={`fill-on-surface font-semibold ${small ? 'text-[14px]' : 'text-[15px]'}`}
          >
            {label}
          </text>
        </g>
      ))}

      {/* Till */}
      <rect x="300" y="330" width="160" height="65" rx="6" fill="#F8F6F7" stroke="#2B1722" strokeWidth="2" />
      <text x="380" y="368" textAnchor="middle" className="fill-on-surface text-[14px] font-semibold">
        Till
      </text>
    </svg>
  );
}
