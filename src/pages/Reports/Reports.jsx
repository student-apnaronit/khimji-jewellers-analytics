import { useState } from 'react';
import './Reports.css';
import FilterBar from './components/FilterBar';
import VisitorsLineChart from './components/VisitorsLineChart';
import GroupSizesBarChart from './components/GroupSizesBarChart';
import CounterGapsTable from './components/CounterGapsTable';
import SecurityEventsTable from './components/SecurityEventsTable';
import { REPORTS_DATA, SHOWROOMS } from './data/reportsData';

export default function Reports({ selectedShowroom = SHOWROOMS[0] }) {
  const [period, setPeriod] = useState('Week');
  const activeReport = REPORTS_DATA[period];
  const showroomName = selectedShowroom?.name ?? SHOWROOMS[0].name;

  function handleExportCsv() {
    const lines = [
      `Khimji Jewellers Analytics - Reports (${showroomName})`,
      `Period: ${period} (${activeReport.subtitleDate})`,
      '',
      'Date/Slot,Visitors,Buying Groups',
      ...activeReport.dailySeries.map((d) => `${d.label},${d.visitors},${d.buyingGroups}`),
      '',
      'Group Size,Count',
      ...activeReport.groupSizes.map((g) => `${g.label},${g.value}`),
      '',
      'Counter,Gaps,Longest Gap,Total Time Empty',
      ...activeReport.counterGaps.map(
        (c) => `${c.counter},${c.gaps},${c.longestGap},${c.totalEmpty}`
      ),
      '',
      'Security Event,Count / Time',
      ...activeReport.securityEvents.map((s) => `${s.event},${s.value}`),
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `khimji-reports-${period.toLowerCase()}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="reports-page">
      <FilterBar
        period={period}
        onChangePeriod={setPeriod}
        onExport={handleExportCsv}
      />

      <div className="charts-grid">
        <VisitorsLineChart
          data={activeReport.dailySeries}
          yMax={activeReport.yMax}
          yTicks={activeReport.yTicks}
          subtitleDate={activeReport.subtitleDate}
        />
        <GroupSizesBarChart groups={activeReport.groupSizes} />
      </div>

      <CounterGapsTable rows={activeReport.counterGaps} />

      <SecurityEventsTable
        rows={activeReport.securityEvents}
        periodLabel={activeReport.securityPeriodLabel}
      />
    </div>
  );
}
