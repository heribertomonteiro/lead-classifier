export function LeadBadge({ status }) {
  const colors = {
    quente: 'bg-red-500/90 text-white',
    morno: 'bg-amber-400/90 text-slate-900',
    frio: 'bg-emerald-500/90 text-white',
  };

  const label = {
    quente: 'Lead quente',
    morno: 'Lead morno',
    frio: 'Lead frio',
  }[status] ?? status;

  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium shadow-sm ${colors[status]}`}
    >
      <span className="block h-1.5 w-1.5 rounded-full bg-current" />
      {label}
    </span>
  );
}
