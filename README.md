# Khimji Jewellers Analytics — Customers Dashboard

A responsive React and Vite customer analytics dashboard built with custom CSS and Lucide React icons.

## Requirements

- Node.js 18 or newer
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (by default, <http://localhost:5173/>).

## Production build

```bash
npm run build
npm run preview
```

## Project structure

```text
khimji-customers/
├── public/
│   └── logo.png
├── index.html
├── package.json
├── package-lock.json
├── README.md
├── vite.config.js
└── src/
    ├── App.jsx
    ├── App.css
    ├── index.css
    ├── main.jsx
    ├── components/
    │   ├── Sidebar.jsx
    │   ├── Header.jsx
    │   ├── SummaryCards.jsx
    │   ├── CallCustomers.jsx
    │   ├── CustomerTable.jsx
    │   └── CustomerDetails.jsx
    └── data/
        └── customers.js
```

The customer records are sample data and do not require a backend. Search, row selection, sidebar active state, and detail-panel actions run in the browser. Call buttons intentionally do not place calls; the interface explains that telephony is not connected.
