import Card from '../Card.jsx';
import FloorPlan from './FloorPlan.jsx';
import HeatLegend from './HeatLegend.jsx';

export default function FloorPlanCard() {
  return (
    <Card className="col-span-8 p-xl flex flex-col justify-between gap-lg">
      <header className="flex items-center justify-between gap-md">
        <div>
          <h2 className="text-section-title">Showroom floor plan</h2>
          <p className="text-body-md text-on-surface-muted">Top view · Customer dwell intensity</p>
        </div>
        <HeatLegend />
      </header>
      <div className="w-full rounded-lg border border-border bg-surface-subtle p-lg">
        <FloorPlan />
      </div>
    </Card>
  );
}
