export const SHOWROOMS = [
  { id: 'bhubaneswar', name: 'Bhubaneswar showroom', camerasOnline: 9, camerasTotal: 10 },
  { id: 'cuttack', name: 'Cuttack showroom', camerasOnline: 8, camerasTotal: 8 },
  { id: 'rourkela', name: 'Rourkela showroom', camerasOnline: 6, camerasTotal: 7 },
];

export const PERIOD_OPTIONS = ['Day', 'Week', 'Month', 'Custom'];

export const REPORTS_DATA = {
  Day: {
    subtitleDate: '23 Dec 2026',
    securityPeriodLabel: 'Today',
    dailySeries: [
      { label: '10 AM', visitors: 22, buyingGroups: 12 },
      { label: '12 PM', visitors: 48, buyingGroups: 26 },
      { label: '2 PM', visitors: 64, buyingGroups: 34 },
      { label: '4 PM', visitors: 86, buyingGroups: 45 },
      { label: '6 PM', visitors: 118, buyingGroups: 62 },
      { label: '8 PM', visitors: 74, buyingGroups: 39 },
    ],
    yMax: 150,
    yTicks: [150, 75, 0],
    groupSizes: [
      { label: 'Singles', value: 24, color: '#7a1f4b' },
      { label: 'Groups of 2', value: 42, color: '#7a1f4b' },
      { label: 'Groups of 3', value: 19, color: '#7a1f4b' },
      { label: '4 or more', value: 11, color: '#c4902f' },
    ],
    counterGaps: [
      { counter: 'Gold', gaps: 0, longestGap: '—', totalEmpty: '0 min 00 s', highlight: false },
      { counter: 'Diamond', gaps: 1, longestGap: '2 min 05 s', totalEmpty: '2 min 05 s', highlight: false },
      { counter: 'Silver', gaps: 2, longestGap: '3 min 40 s', totalEmpty: '6 min 10 s', highlight: false },
      { counter: 'Bridal', gaps: 1, longestGap: '2 min 20 s', totalEmpty: '2 min 20 s', highlight: false },
    ],
    securityEvents: [
      { event: 'Cash drawer alerts', value: '1 alert', status: 'normal' },
      { event: 'Intrusion alerts', value: '0 alerts', status: 'normal' },
      { event: 'Average time to acknowledge', value: '1 min 20 s', status: 'success' },
    ],
  },
  Week: {
    subtitleDate: '17 Dec – 23 Dec 2026',
    securityPeriodLabel: 'This week',
    dailySeries: [
      { label: '17 Dec', visitors: 144, buyingGroups: 76 },
      { label: '18 Dec', visitors: 165, buyingGroups: 85 },
      { label: '19 Dec', visitors: 179, buyingGroups: 95 },
      { label: '20 Dec', visitors: 209, buyingGroups: 111 },
      { label: '21 Dec', visitors: 229, buyingGroups: 126 },
      { label: '22 Dec', visitors: 194, buyingGroups: 103 },
      { label: '23 Dec', visitors: 185, buyingGroups: 94 },
    ],
    yMax: 250,
    yTicks: [250, 125, 0],
    groupSizes: [
      { label: 'Singles', value: 142, color: '#7a1f4b' },
      { label: 'Groups of 2', value: 248, color: '#7a1f4b' },
      { label: 'Groups of 3', value: 116, color: '#7a1f4b' },
      { label: '4 or more', value: 74, color: '#c4902f' },
    ],
    counterGaps: [
      { counter: 'Gold', gaps: 2, longestGap: '2 min 40 s', totalEmpty: '4 min 50 s', highlight: false },
      { counter: 'Diamond', gaps: 1, longestGap: '2 min 15 s', totalEmpty: '2 min 15 s', highlight: false },
      { counter: 'Silver', gaps: 7, longestGap: '5 min 10 s', totalEmpty: '21 min 30 s', highlight: true },
      { counter: 'Bridal', gaps: 3, longestGap: '3 min 05 s', totalEmpty: '7 min 20 s', highlight: false },
    ],
    securityEvents: [
      { event: 'Cash drawer alerts', value: '4 alerts', status: 'normal' },
      { event: 'Intrusion alerts', value: '1 alert (verified)', status: 'normal' },
      { event: 'Average time to acknowledge', value: '1 min 45 s', status: 'success' },
    ],
  },
  Month: {
    subtitleDate: '24 Nov – 23 Dec 2026',
    securityPeriodLabel: 'This month',
    dailySeries: [
      { label: 'Wk 1', visitors: 1120, buyingGroups: 640 },
      { label: 'Wk 2', visitors: 1245, buyingGroups: 710 },
      { label: 'Wk 3', visitors: 1380, buyingGroups: 790 },
      { label: 'Wk 4', visitors: 1347, buyingGroups: 759 },
    ],
    yMax: 1500,
    yTicks: [1500, 750, 0],
    groupSizes: [
      { label: 'Singles', value: 580, color: '#7a1f4b' },
      { label: 'Groups of 2', value: 990, color: '#7a1f4b' },
      { label: 'Groups of 3', value: 465, color: '#7a1f4b' },
      { label: '4 or more', value: 312, color: '#c4902f' },
    ],
    counterGaps: [
      { counter: 'Gold', gaps: 8, longestGap: '3 min 15 s', totalEmpty: '19 min 40 s', highlight: false },
      { counter: 'Diamond', gaps: 5, longestGap: '2 min 45 s', totalEmpty: '11 min 10 s', highlight: false },
      { counter: 'Silver', gaps: 21, longestGap: '6 min 05 s', totalEmpty: '64 min 15 s', highlight: true },
      { counter: 'Bridal', gaps: 11, longestGap: '4 min 10 s', totalEmpty: '28 min 50 s', highlight: false },
    ],
    securityEvents: [
      { event: 'Cash drawer alerts', value: '14 alerts', status: 'normal' },
      { event: 'Intrusion alerts', value: '2 alerts (verified)', status: 'normal' },
      { event: 'Average time to acknowledge', value: '1 min 52 s', status: 'success' },
    ],
  },
  Custom: {
    subtitleDate: '10 Dec – 23 Dec 2026',
    securityPeriodLabel: 'Custom range',
    dailySeries: [
      { label: '10 Dec', visitors: 164, buyingGroups: 92 },
      { label: '12 Dec', visitors: 182, buyingGroups: 104 },
      { label: '14 Dec', visitors: 205, buyingGroups: 118 },
      { label: '16 Dec', visitors: 178, buyingGroups: 98 },
      { label: '18 Dec', visitors: 172, buyingGroups: 96 },
      { label: '20 Dec', visitors: 214, buyingGroups: 120 },
      { label: '22 Dec', visitors: 200, buyingGroups: 112 },
    ],
    yMax: 250,
    yTicks: [250, 125, 0],
    groupSizes: [
      { label: 'Singles', value: 276, color: '#7a1f4b' },
      { label: 'Groups of 2', value: 482, color: '#7a1f4b' },
      { label: 'Groups of 3', value: 224, color: '#7a1f4b' },
      { label: '4 or more', value: 146, color: '#c4902f' },
    ],
    counterGaps: [
      { counter: 'Gold', gaps: 4, longestGap: '2 min 55 s', totalEmpty: '9 min 40 s', highlight: false },
      { counter: 'Diamond', gaps: 3, longestGap: '2 min 30 s', totalEmpty: '6 min 45 s', highlight: false },
      { counter: 'Silver', gaps: 12, longestGap: '5 min 25 s', totalEmpty: '36 min 10 s', highlight: true },
      { counter: 'Bridal', gaps: 5, longestGap: '3 min 20 s', totalEmpty: '13 min 05 s', highlight: false },
    ],
    securityEvents: [
      { event: 'Cash drawer alerts', value: '7 alerts', status: 'normal' },
      { event: 'Intrusion alerts', value: '1 alert (verified)', status: 'normal' },
      { event: 'Average time to acknowledge', value: '1 min 48 s', status: 'success' },
    ],
  },
};
