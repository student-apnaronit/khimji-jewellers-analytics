import { Phone } from 'lucide-react';
import { followUpCustomers } from '../data/customers.js';

export default function CallCustomers({ onCall }) {
  return (
    <section className="follow-up-card">
      <div className="follow-up-heading">
        <h2><Phone size={16} />Call these customers</h2>
        <p>High-value buyers with no bill in 6 months.</p>
      </div>
      <div className="follow-up-grid">
        {followUpCustomers.map((customer) => (
          <article className="follow-up-customer" key={customer.name}>
            <div>
              <h3>{customer.name}</h3>
              <p>{customer.amount} · Last bill {customer.lastBill}</p>
            </div>
            <button type="button" onClick={() => onCall(customer.name)}>Call</button>
          </article>
        ))}
      </div>
    </section>
  );
}
