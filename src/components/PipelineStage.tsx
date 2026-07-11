import {
  CheckCircle2,
  XCircle,
  Loader2,
  Clock,
  SkipForward,
  ChevronDown,
  ChevronRight,
  Terminal,
} from 'lucide-react';
import type { Stage, Status } from '../types/pipeline';
import { formatDuration } from '../utils/format';
import { useState } from 'react';

interface PipelineStageProps {
  stage: Stage;
  index: number;
  isLast?: boolean;
}

const STATUS_ICONS: Record<Status, React.ReactNode> = {
  success: <CheckCircle2 className="w-5 h-5 text-green-400" />,
  failure: <XCircle className="w-5 h-5 text-red-400" />,
  running: <Loader2 className="w-5 h-5 text-blue-400 animate-spin" />,
  pending: <Clock className="w-5 h-5 text-gray-500" />,
  skipped: <SkipForward className="w-5 h-5 text-slate-500" />,
  cancelled: <XCircle className="w-5 h-5 text-orange-400" />,
};

const STATUS_BORDER: Record<Status, string> = {
  success: 'border-green-500/20 hover:border-green-500/40',
  failure: 'border-red-500/20 hover:border-red-500/40',
  running: 'border-blue-500/30 hover:border-blue-500/50',
  pending: 'border-surface-600 hover:border-surface-500',
  skipped: 'border-surface-600 hover:border-surface-500',
  cancelled: 'border-orange-500/20 hover:border-orange-500/40',
};

const STATUS_STEP_DOT: Record<Status, string> = {
  success: 'bg-green-400',
  failure: 'bg-red-400',
  running: 'bg-blue-400 animate-pulse',
  pending: 'bg-gray-600',
  skipped: 'bg-slate-600',
  cancelled: 'bg-orange-400',
};

export function PipelineStage({ stage, index, isLast = false }: PipelineStageProps) {
  const [expanded, setExpanded] = useState(false);
  const hasSteps = stage.steps && stage.steps.length > 0;

  return (
    <div className="flex gap-4">
      <div className="flex flex-col items-center">
        <div className="w-9 h-9 rounded-full bg-surface-800 border border-surface-600 flex items-center justify-center flex-shrink-0 z-10">
          <span className="text-xs font-mono text-gray-500">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>
        {!isLast && <div className="w-px flex-1 mt-1 bg-surface-600 min-h-[1rem]" />}
      </div>

      <div className="flex-1 pb-4">
        <div
          className={`rounded-lg border bg-surface-800/50 transition-all duration-200 ${STATUS_BORDER[stage.status]} ${hasSteps ? 'cursor-pointer' : ''}`}
          onClick={() => hasSteps && setExpanded((v) => !v)}
        >
          <div className="flex items-center justify-between px-4 py-3">
            <div className="flex items-center gap-3">
              {STATUS_ICONS[stage.status]}
              <span className="text-sm font-medium text-gray-200">{stage.name}</span>
              {hasSteps && (
                <span className="text-xs text-gray-500 font-mono">
                  {stage.steps!.length} step{stage.steps!.length !== 1 ? 's' : ''}
                </span>
              )}
            </div>
            <div className="flex items-center gap-3">
              {stage.duration !== undefined && (
                <span className="text-xs font-mono text-gray-500">
                  {formatDuration(stage.duration)}
                </span>
              )}
              {hasSteps &&
                (expanded ? (
                  <ChevronDown className="w-4 h-4 text-gray-500" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-gray-500" />
                ))}
            </div>
          </div>

          {expanded && hasSteps && (
            <div className="border-t border-surface-600 px-4 py-3 space-y-2">
              {stage.steps!.map((step) => (
                <div key={step.id} className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${STATUS_STEP_DOT[step.status]}`}
                    />
                    {step.command ? (
                      <div className="flex items-center gap-1.5">
                        <Terminal className="w-3 h-3 text-gray-600" />
                        <code className="text-xs font-mono text-gray-400">{step.command}</code>
                      </div>
                    ) : (
                      <span className="text-xs text-gray-400">{step.name}</span>
                    )}
                  </div>
                  {step.duration !== undefined && (
                    <span className="text-xs font-mono text-gray-600">
                      {formatDuration(step.duration)}
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
