import { formatDuration } from '../../utils/format.js';

function describeDelta(delta) {
  if (delta > 0) return { text: `+${delta} s vs last week`, color: 'text-normal' };
  if (delta < 0) return { text: `${delta} s vs last week`, color: 'text-warning' };
  return { text: 'Same as last week', color: 'text-on-surface-muted' };
}

export default function DwellRow({ name, seconds, delta, highlight, compare }) {
  const change = describeDelta(delta);

  return (
    <div className="py-md flex items-center justify-between gap-md">
      <div>
        <p className="text-body-lg font-semibold">{name}</p>
        {compare && <p className={`text-caption tabular-nums ${change.color}`}>{change.text}</p>}
      </div>
      <span className={`text-metric-md tabular-nums ${highlight ? 'text-sidebar' : 'text-on-surface'}`}>
        {formatDuration(seconds)}
      </span>
    </div>
  );
}
