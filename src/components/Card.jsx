export default function Card({ as: Tag = 'div', className = '', children }) {
  return (
    <Tag className={`bg-surface border border-border rounded-lg shadow-sm ${className}`}>
      {children}
    </Tag>
  );
}
