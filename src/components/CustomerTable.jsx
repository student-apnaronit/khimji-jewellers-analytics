import { Search } from 'lucide-react';

export default function CustomerTable({ customers, selectedId, search, onSearch, onSelect }) {
  return (
    <section className="customer-list" aria-label="Customers">
      <label className="search-field">
        <Search size={16} aria-hidden="true" />
        <input
          type="search"
          value={search}
          onChange={(event) => onSearch(event.target.value)}
          placeholder="Search by customer name or masked mobile..."
          aria-label="Search by customer name or masked mobile"
        />
      </label>

      <div className="table-scroll">
        <table className="customer-table">
          <thead>
            <tr>
              <th scope="col">Customer</th>
              <th scope="col">Masked mobile</th>
              <th scope="col">Purchases (24 mo)</th>
              <th scope="col">Bills</th>
              <th scope="col">Last bill</th>
              <th scope="col">Value level</th>
              <th scope="col">Suggested action</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((customer) => (
              <tr
                className={selectedId === customer.id ? 'selected-row' : ''}
                key={customer.id}
                onClick={() => onSelect(customer)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    onSelect(customer);
                  }
                }}
                tabIndex={0}
                aria-selected={selectedId === customer.id}
              >
                <td className="customer-name">{customer.name}</td>
                <td>{customer.mobile}</td>
                <td className="purchase-value">{customer.purchases}</td>
                <td>{customer.bills}</td>
                <td>{customer.lastBill}</td>
                <td><span className={`value-pill ${customer.level.toLowerCase()}`}>{customer.level}</span></td>
                <td className={`suggestion ${customer.level === 'High' && customer.action.startsWith('Call') ? 'call-suggestion' : ''}`}>
                  {customer.action}
                </td>
              </tr>
            ))}
            {customers.length === 0 && (
              <tr>
                <td className="empty-results" colSpan="7">No customers match your search.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
