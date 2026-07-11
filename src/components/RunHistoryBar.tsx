interface RunHistoryBarProps {
  runs: Array<{ id: string; status: 'success' | 'failure'; branch: string; duration: number }>;
}

export function RunHistoryBar({ runs }: RunHistoryBarProps) {
  return (
    <div className="rounded-xl border border-surface-600 bg-surface-800/50 px-5 py-4">
      <h2 className="text-sm font-semibold text-gray-200 mb-3">Run History</h2>
      <div className="flex items-end gap-1.5 h-12">
        {runs.map((run, i) => (
          <div
            key={run.id}
            title={`${run.id} — ${run.branch} (${run.status})`}
            className={`flex-1 rounded-sm transition-all duration-200 hover:opacity-80 ${
              run.status === 'success' ? 'bg-green-500' : 'bg-red-500'
            }`}
            style={{
              height: `${Math.max(20, Math.min(100, (run.duration / 340000) * 100))}%`,
              opacity: 0.4 + (i / runs.length) * 0.6,
            }}
          />
        ))}
      </div>
      <div className="flex justify-between mt-2">
        <span className="text-xs text-gray-600 font-mono">
          run-{parseInt(runs[runs.length - 1]?.id.split('-')[1] ?? '0')}{' '}
        </span>
        <span className="text-xs text-gray-600 font-mono">{runs[0]?.id}</span>
      </div>
    </div>
  );
}
