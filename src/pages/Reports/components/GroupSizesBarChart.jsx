export default function GroupSizesBarChart({ groups }) {
  const width = 432;
  const height = 236;
  const plotLeft = 10;
  const plotRight = 422;
  const plotTop = 48;
  const plotBottom = 204;
  const plotHeight = plotBottom - plotTop;

  const maxVal = Math.max(...groups.map((g) => g.value), 1);
  const scaleMax = maxVal * 1.055;

  const barWidth = 56;
  const centerStart = 78;
  const stepX = 92;

  const gridYs = [plotTop, plotTop + plotHeight / 2, plotBottom];

  return (
    <section className="card chart-card" aria-labelledby="group-sizes-title">
      <div className="chart-header">
        <div>
          <h2 id="group-sizes-title" className="card-title">
            Visitor group sizes
          </h2>
          <p className="card-subtitle">Singles vs family &amp; bridal parties</p>
        </div>
      </div>

      <div className="chart-svg-wrap">
        <svg
          className="chart-svg"
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label="Bar chart of visitor group sizes"
        >
          {gridYs.map((y, idx) => (
            <line
              key={idx}
              x1={plotLeft}
              y1={y}
              x2={plotRight}
              y2={y}
              stroke="#e6dde1"
              strokeWidth="1"
            />
          ))}

          {groups.map((group, idx) => {
            const cx = centerStart + idx * stepX;
            const x = cx - barWidth / 2;
            const barHeight = Math.max(4, (group.value / scaleMax) * plotHeight);
            const y = plotBottom - barHeight;
            const r = Math.min(6, barHeight / 2);

            // Top-rounded, flat-bottom bar path
            const d = [
              `M ${x} ${plotBottom}`,
              `L ${x} ${y + r}`,
              `Q ${x} ${y} ${x + r} ${y}`,
              `L ${x + barWidth - r} ${y}`,
              `Q ${x + barWidth} ${y} ${x + barWidth} ${y + r}`,
              `L ${x + barWidth} ${plotBottom}`,
              'Z',
            ].join(' ');

            return (
              <g key={group.label}>
                <path d={d} fill={group.color} />
                <text
                  x={cx}
                  y={y - 11}
                  textAnchor="middle"
                  fill="#1f171a"
                  fontSize="12.5"
                  fontWeight="600"
                >
                  {group.value}
                </text>
                <text
                  x={cx}
                  y={plotBottom + 22}
                  textAnchor="middle"
                  fill="#5e5459"
                  fontSize="12"
                >
                  {group.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </section>
  );
}
