import Card from '../Card.jsx';
import { DATE_RANGES } from '../../data/heatmap.js';
import { formatHourRange } from '../../utils/format.js';

export default function ControlsBar({
  dateRange,
  onDateRangeChange,
  hour,
  onHourChange,
  compare,
  onCompareChange,
}) {
  return (
    <Card as="section" className="p-lg flex flex-wrap items-center justify-between gap-xl">
      <div className="flex items-center gap-xl flex-wrap">
        <label className="flex items-center gap-sm">
          <span className="text-label-md text-on-surface-muted">Date range</span>
          <select
            value={dateRange}
            onChange={(e) => onDateRangeChange(e.target.value)}
            className="pl-md pr-10 py-sm rounded-lg border border-border bg-surface text-body-md focus:border-primary focus:ring-primary"
          >
            {DATE_RANGES.map((range) => (
              <option key={range}>{range}</option>
            ))}
          </select>
        </label>

        <div className="flex items-center gap-md">
          <label htmlFor="hour-slider" className="text-label-md text-on-surface-muted">
            Hour
          </label>
          <input
            id="hour-slider"
            type="range"
            min="10"
            max="21"
            value={hour}
            onChange={(e) => onHourChange(Number(e.target.value))}
            className="w-48 accent-primary"
          />
          <span className="text-label-md tabular-nums w-36">{formatHourRange(hour)}</span>
        </div>
      </div>

      <label className="inline-flex items-center gap-md cursor-pointer">
        <input
          type="checkbox"
          checked={compare}
          onChange={(e) => onCompareChange(e.target.checked)}
          className="w-4 h-4 rounded border-border text-primary focus:ring-primary"
        />
        <span className="text-label-md">Compare with last week</span>
      </label>
    </Card>
  );
}
