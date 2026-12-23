export default function HeatLegend() {
  return (
    <div className="flex items-center gap-sm text-caption text-on-surface-muted">
      <span>Short stay</span>
      <div
        className="w-36 h-3 rounded-full border border-border"
        style={{
          background:
            'linear-gradient(90deg, #FEF9C3 0%, #FDE047 35%, #F97316 70%, #D92D20 100%)',
        }}
      />
      <span>Long stay</span>
    </div>
  );
}
