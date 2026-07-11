import {
  Shield,
  Key,
  Search,
  Package,
  CheckCircle2,
  XCircle,
  SkipForward,
  AlertTriangle,
} from 'lucide-react';
import type { SecurityResult, Status } from '../types/pipeline';

interface SecurityPanelProps {
  results: SecurityResult[];
}

const ICON_MAP: Record<string, React.ReactNode> = {
  shield: <Shield className="w-4 h-4" />,
  key: <Key className="w-4 h-4" />,
  search: <Search className="w-4 h-4" />,
  package: <Package className="w-4 h-4" />,
};

const STATUS_CONFIG: Record<Status, { icon: React.ReactNode; color: string; bg: string }> = {
  success: {
    icon: <CheckCircle2 className="w-4 h-4" />,
    color: 'text-green-400',
    bg: 'bg-green-500/10',
  },
  failure: {
    icon: <XCircle className="w-4 h-4" />,
    color: 'text-red-400',
    bg: 'bg-red-500/10',
  },
  running: {
    icon: <AlertTriangle className="w-4 h-4" />,
    color: 'text-blue-400',
    bg: 'bg-blue-500/10',
  },
  pending: {
    icon: <AlertTriangle className="w-4 h-4" />,
    color: 'text-gray-400',
    bg: 'bg-gray-500/10',
  },
  skipped: {
    icon: <SkipForward className="w-4 h-4" />,
    color: 'text-slate-400',
    bg: 'bg-slate-500/10',
  },
  cancelled: {
    icon: <XCircle className="w-4 h-4" />,
    color: 'text-orange-400',
    bg: 'bg-orange-500/10',
  },
};

export function SecurityPanel({ results }: SecurityPanelProps) {
  const allClear = results.every((r) => r.status === 'success' || r.status === 'skipped');

  return (
    <div className="rounded-xl border border-surface-600 bg-surface-800/50">
      <div className="flex items-center justify-between px-5 py-4 border-b border-surface-600">
        <div className="flex items-center gap-2.5">
          <Shield className="w-5 h-5 text-blue-400" />
          <h2 className="text-sm font-semibold text-gray-200">Security Scanning</h2>
        </div>
        {allClear && (
          <span className="text-xs font-medium text-green-400 bg-green-500/10 px-2.5 py-1 rounded-full ring-1 ring-green-500/20">
            All clear
          </span>
        )}
      </div>

      <div className="divide-y divide-surface-600">
        {results.map((result) => {
          const statusConfig = STATUS_CONFIG[result.status];
          return (
            <div key={result.tool} className="flex items-center justify-between px-5 py-3.5">
              <div className="flex items-center gap-3">
                <div className={`p-1.5 rounded-lg ${statusConfig.bg} ${statusConfig.color}`}>
                  {ICON_MAP[result.icon] ?? <Shield className="w-4 h-4" />}
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-200">{result.tool}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{result.description}</p>
                </div>
              </div>
              <div className={`flex items-center gap-1.5 ${statusConfig.color}`}>
                {statusConfig.icon}
                <span className="text-xs font-medium capitalize">{result.status}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
