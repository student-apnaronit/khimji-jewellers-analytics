import Card from '../Card.jsx';
import Icon from '../Icon.jsx';
import DwellRow from './DwellRow.jsx';
import { DWELL_TIMES, INSIGHT } from '../../data/heatmap.js';

export default function DwellTimePanel({ compare }) {
  return (
    <Card as="aside" className="col-span-4 p-xl flex flex-col justify-between gap-lg">
      <div className="flex flex-col gap-lg">
        <header>
          <h2 className="text-section-title">Average time spent</h2>
          <p className="text-body-md text-on-surface-muted">Per visitor group by counter</p>
        </header>
        <div className="flex flex-col divide-y divide-border">
          {DWELL_TIMES.map(({ id, ...counter }) => (
            <DwellRow key={id} {...counter} compare={compare} />
          ))}
        </div>
      </div>

      <div className="rounded-lg bg-surface-subtle p-lg flex items-start gap-sm">
        <Icon name="lightbulb" className="text-lg text-on-surface-muted shrink-0" />
        <p className="text-body-md text-on-surface-muted">{INSIGHT}</p>
      </div>
    </Card>
  );
}
