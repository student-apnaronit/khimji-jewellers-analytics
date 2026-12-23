const summaries = [
  { title: 'High value', description: '₹10 lakh or more', number: '42', share: '58% share of sales' },
  { title: 'Medium value', description: '₹3 lakh to under ₹10 lakh', number: '118', share: '29% share of sales' },
  { title: 'Regular', description: 'Under ₹3 lakh', number: '364', share: '13% share of sales' },
];

export default function SummaryCards() {
  return (
    <section className="summary-grid" aria-label="Customer value summaries">
      {summaries.map((summary) => (
        <article className="summary-card" key={summary.title}>
          <div className="summary-heading">
            <h2>{summary.title}</h2>
            <span>{summary.description}</span>
          </div>
          <div className="summary-bottom">
            <strong>{summary.number}</strong>
            <span>{summary.share}</span>
          </div>
        </article>
      ))}
    </section>
  );
}
