import { useEffect, useMemo, useState } from 'react';
import Sidebar from './components/Sidebar.jsx';
import Header from './components/Header.jsx';
import SummaryCards from './components/SummaryCards.jsx';
import CallCustomers from './components/CallCustomers.jsx';
import CustomerTable from './components/CustomerTable.jsx';
import CustomerDetails from './components/CustomerDetails.jsx';
import { customers } from './data/customers.js';
import './App.css';

export default function App() {
  const [activeItem, setActiveItem] = useState('Customers');
  const [search, setSearch] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState(customers[0]);
  const [detailsOpen, setDetailsOpen] = useState(true);
  const [notice, setNotice] = useState('');

  const filteredCustomers = useMemo(() => {
    const query = search.trim().toLocaleLowerCase();
    if (!query) return customers;
    return customers.filter((customer) =>
      `${customer.name} ${customer.mobile}`.toLocaleLowerCase().includes(query),
    );
  }, [search]);

  useEffect(() => {
    if (!notice) return undefined;
    const timeout = window.setTimeout(() => setNotice(''), 4500);
    return () => window.clearTimeout(timeout);
  }, [notice]);

  function handleSelect(customer) {
    setSelectedCustomer(customer);
    setDetailsOpen(true);
    setNotice('');
  }

  function handleCall(customerName) {
    setNotice(`Calling is not connected. No call was placed to ${customerName}.`);
  }

  function handleLogCall(customerName) {
    setNotice(`Demo only: a call log for ${customerName} was not saved.`);
  }

  return (
    <div className="app-shell">
      <Sidebar activeItem={activeItem} onNavigate={setActiveItem} />
      <main className="main-area">
        <Header />
        <div className="dashboard-content">
          <SummaryCards />
          <CallCustomers onCall={handleCall} />
          {notice && !detailsOpen && <p className="global-notice" role="status">{notice}</p>}
          <div className={`customer-workspace${detailsOpen ? '' : ' details-closed'}`}>
            <CustomerTable
              customers={filteredCustomers}
              selectedId={selectedCustomer?.id}
              search={search}
              onSearch={setSearch}
              onSelect={handleSelect}
            />
            {detailsOpen && (
              <CustomerDetails
                customer={selectedCustomer}
                onClose={() => {
                  setDetailsOpen(false);
                  setNotice('');
                }}
                onLogCall={handleLogCall}
                notice={notice}
              />
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
