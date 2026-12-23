import Icon from '../Icon.jsx';

export default function TopBar({ title }) {
  return (
    <header className="bg-surface border-b border-border px-page-padding py-lg flex items-center justify-between gap-lg">
      <h1 className="font-title text-page-title text-sidebar">{title}</h1>

      <div className="flex items-center gap-lg">
        <div className="inline-flex items-center gap-sm px-md py-sm rounded-lg border border-border">
          <Icon name="storefront" className="text-lg text-on-surface-muted" />
          <span className="text-body-md">Bhubaneswar showroom</span>
          <Icon name="expand_more" className="text-lg text-on-surface-muted" />
        </div>

        <span className="text-body-md text-on-surface-muted tabular-nums">23 Dec 2026</span>

        <span className="inline-flex items-center gap-xs px-md py-sm rounded-lg bg-normal-container text-on-normal-container">
          <Icon name="videocam" className="text-base text-normal" />
          <span className="text-caption tabular-nums">9 of 10 cameras online</span>
        </span>

        <button
          type="button"
          className="inline-flex items-center gap-sm px-md py-sm rounded-lg border border-border hover:bg-surface-subtle transition-colors duration-state-change"
        >
          <span className="w-7 h-7 rounded-full bg-primary text-on-primary inline-flex items-center justify-center text-caption">
            RK
          </span>
          <span className="text-body-md">Rajesh K.</span>
          <Icon name="expand_more" className="text-lg text-on-surface-muted" />
        </button>
      </div>
    </header>
  );
}
