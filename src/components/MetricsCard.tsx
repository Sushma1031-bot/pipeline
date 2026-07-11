interface MetricsCardProps {
  label: string;
  value: string;
  subtext?: string;
  icon: React.ReactNode;
  accent?: string;
}

export function MetricsCard({
  label,
  value,
  subtext,
  icon,
  accent = 'text-blue-400',
}: MetricsCardProps) {
  return (
    <div className="rounded-xl border border-surface-600 bg-surface-800/50 px-5 py-4">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">{label}</p>
          <p className={`text-2xl font-bold mt-1.5 font-mono ${accent}`}>{value}</p>
          {subtext && <p className="text-xs text-gray-600 mt-1">{subtext}</p>}
        </div>
        <div className={`p-2 rounded-lg bg-surface-700 ${accent}`}>{icon}</div>
      </div>
    </div>
  );
}
