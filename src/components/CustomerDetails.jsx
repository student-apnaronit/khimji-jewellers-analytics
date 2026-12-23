import { CheckCircle2, Phone, ShieldCheck, X } from 'lucide-react';

export default function CustomerDetails({ customer, onClose, onLogCall, notice }) {
  if (!customer) return null;

  return (
    <aside className="details-panel" aria-label={`${customer.name} details`}>
      <div className="details-heading">
        <div>
          <h2>{customer.name}</h2>
          <p>{customer.mobile} <span className="detail-separator">·</span> {customer.category}</p>
        </div>
        <button className="close-details" type="button" onClick={onClose} aria-label="Close customer details">
          <X size={18} />
        </button>
      </div>

      <div className="spend-summary">
        <span>Total spend (24 months)</span>
        <strong>{customer.purchases}</strong>
        <p>Across {customer.bills} bills</p>
      </div>

      <section className="purchase-timeline">
        <h3>Purchase timeline</h3>
        <ul>
          {customer.timeline.map((purchase) => (
            <li key={`${purchase.date}-${purchase.item}`}>
              <span>{purchase.date} · {purchase.item}</span>
              <strong>{purchase.amount}</strong>
            </li>
          ))}
        </ul>
      </section>

      <div className="consent-status">
        <ShieldCheck size={16} />
        <span>Call and WhatsApp consent active.</span>
      </div>

      {notice && (
        <p className="details-notice" role="status">
          <CheckCircle2 size={15} />{notice}
        </p>
      )}
      <button className="log-call-button" type="button" onClick={() => onLogCall(customer.name)}>
        <Phone size={15} />Log a call
      </button>
    </aside>
  );
}
