import forms from '@tailwindcss/forms';

const size = (fontSize, lineHeight, letterSpacing, fontWeight) => [
  fontSize,
  { lineHeight, letterSpacing, fontWeight },
];

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        background: '#F8F6F7',
        surface: '#FFFFFF',
        'surface-subtle': '#F2EEF0',
        'on-surface': '#2B1722',
        'on-surface-muted': '#6B5A64',
        border: '#E6DCE1',
        sidebar: '#4A1230',
        'on-sidebar': '#FFFFFF',
        'on-sidebar-muted': '#E8D6DF',
        primary: '#7A1F4B',
        'on-primary': '#FFFFFF',
        'primary-hover': '#610738',
        gold: '#C4902F',
        'on-gold': '#2B1722',
        urgent: '#D92D20',
        'on-urgent': '#FFFFFF',
        warning: '#B54708',
        normal: '#2F7D5B',
        'normal-container': '#E6F4ED',
        'on-normal-container': '#144731',
      },
      borderRadius: { sm: '6px', md: '8px', DEFAULT: '10px', lg: '10px', full: '9999px' },
      spacing: {
        xs: '4px',
        sm: '8px',
        md: '12px',
        lg: '16px',
        xl: '24px',
        '2xl': '32px',
        section: '24px',
        'page-padding': '32px',
      },
      fontFamily: {
        title: ['"Playfair Display"', 'serif'],
        metric: ['Inter', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        label: ['Inter', 'sans-serif'],
        caption: ['Inter', 'sans-serif'],
      },
      fontSize: {
        'brand-title': size('20px', '26px', '-0.2px', '700'),
        'page-title': size('34px', '42px', '-0.3px', '700'),
        'metric-md': size('24px', '30px', '-0.3px', '700'),
        'section-title': size('18px', '24px', '-0.1px', '600'),
        'body-lg': size('16px', '24px', '0px', '400'),
        'body-md': size('14px', '20px', '0px', '400'),
        'label-lg': size('14px', '20px', '0px', '600'),
        'label-md': size('14px', '18px', '0px', '500'),
        caption: size('13px', '18px', '0px', '500'),
      },
      transitionDuration: { 'state-change': '120ms' },
    },
  },
  plugins: [forms],
};
