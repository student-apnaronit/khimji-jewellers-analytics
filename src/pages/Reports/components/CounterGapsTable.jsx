export default function CounterGapsTable({ rows }) {
  return (
    <section className="card table-card" aria-labelledby="counter-gaps-heading">
      <div className="table-card-header">
        <h2 id="counter-gaps-heading" className="card-title">
          Counter gaps
        </h2>
        <span className="table-card-note">Unstaffed for 2+ min during open hours</span>
      </div>

      <table className="data-table">
        <colgroup>
          <col style={{ width: '22%' }} />
          <col style={{ width: '16%' }} />
          <col style={{ width: '27%' }} />
          <col style={{ width: '35%' }} />
        </colgroup>
        <thead>
          <tr>
            <th>Counter</th>
            <th>Gaps</th>
            <th>Longest gap</th>
            <th>Total time empty</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.counter}>
              <td className="cell-bold">{row.counter}</td>
              <td className={row.highlight ? 'cell-danger' : ''}>{row.gaps}</td>
              <td>{row.longestGap}</td>
              <td>{row.totalEmpty}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
