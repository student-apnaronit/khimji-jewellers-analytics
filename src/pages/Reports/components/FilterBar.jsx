import { DownloadIcon } from './Icons';
import { PERIOD_OPTIONS } from '../data/reportsData';

export default function FilterBar({ period, onChangePeriod, onExport }) {
  return (
    <section className="card filter-card" aria-label="Report filters">
      <div className="segmented-control" role="tablist" aria-label="Time period">
        {PERIOD_OPTIONS.map((option) => (
          <button
            key={option}
            type="button"
            role="tab"
            aria-selected={period === option}
            className={`segment-btn${period === option ? ' active' : ''}`}
            onClick={() => onChangePeriod(option)}
          >
            {option}
          </button>
        ))}
      </div>

      <button type="button" className="export-btn" onClick={onExport}>
        <DownloadIcon size={15} />
        <span>Export to Excel</span>
      </button>
    </section>
  );
}
