export default function SecurityEventsTable({ rows, periodLabel }) {
  return (
    <section className="card table-card" aria-labelledby="security-events-heading">
      <div className="table-card-header">
        <h2 id="security-events-heading" className="card-title">
          Security events
        </h2>
        <span className="table-card-note">{periodLabel}</span>
      </div>

      <table className="data-table">
        <colgroup>
          <col style={{ width: '62.5%' }} />
          <col style={{ width: '37.5%' }} />
        </colgroup>
        <thead>
          <tr>
            <th>Event</th>
            <th>Count / Time</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.event}>
              <td className="cell-bold">{row.event}</td>
              <td className={row.status === 'success' ? 'cell-success' : ''}>
                {row.value}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
