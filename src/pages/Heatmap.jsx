import { useState } from 'react';
import ControlsBar from '../components/heatmap/ControlsBar.jsx';
import FloorPlanCard from '../components/heatmap/FloorPlanCard.jsx';
import DwellTimePanel from '../components/heatmap/DwellTimePanel.jsx';
import { DATE_RANGES } from '../data/heatmap.js';

export default function Heatmap() {
  const [dateRange, setDateRange] = useState(DATE_RANGES[0]);
  const [hour, setHour] = useState(18);
  const [compare, setCompare] = useState(true);

  return (
    <>
      <ControlsBar
        dateRange={dateRange}
        onDateRangeChange={setDateRange}
        hour={hour}
        onHourChange={setHour}
        compare={compare}
        onCompareChange={setCompare}
      />
      <section className="grid grid-cols-12 gap-xl items-stretch">
        <FloorPlanCard />
        <DwellTimePanel compare={compare} />
      </section>
    </>
  );
}
