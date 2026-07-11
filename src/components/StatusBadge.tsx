import type { Status } from '../types/pipeline';

interface StatusBadgeProps {
  status: Status;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  animated?: boolean;
}

const STATUS_CONFIG: Record<
  Status,
  { label: string; bg: string; text: string; dot: string; ring: string }
> = {
  success: {
    label: 'Success',
    bg: 'bg-green-500/10',
    text: 'text-green-400',
    dot: 'bg-green-400',
    ring: 'ring-green-500/30',
  },
  failure: {
    label: 'Failed',
    bg: 'bg-red-500/10',
    text: 'text-red-400',
    dot: 'bg-red-400',
    ring: 'ring-red-500/30',
  },
  running: {
    label: 'Running',
    bg: 'bg-blue-500/10',
    text: 'text-blue-400',
    dot: 'bg-blue-400',
    ring: 'ring-blue-500/30',
  },
  pending: {
    label: 'Pending',
    bg: 'bg-gray-500/10',
    text: 'text-gray-400',
    dot: 'bg-gray-500',
    ring: 'ring-gray-500/30',
  },
  skipped: {
    label: 'Skipped',
    bg: 'bg-slate-500/10',
    text: 'text-slate-400',
    dot: 'bg-slate-500',
    ring: 'ring-slate-500/30',
  },
  cancelled: {
    label: 'Cancelled',
    bg: 'bg-orange-500/10',
    text: 'text-orange-400',
    dot: 'bg-orange-400',
    ring: 'ring-orange-500/30',
  },
};

const SIZE_CLASSES = {
  sm: { badge: 'px-2 py-0.5 text-xs gap-1.5', dot: 'w-1.5 h-1.5' },
  md: { badge: 'px-2.5 py-1 text-sm gap-2', dot: 'w-2 h-2' },
  lg: { badge: 'px-3 py-1.5 text-base gap-2', dot: 'w-2.5 h-2.5' },
};

export function StatusBadge({
  status,
  size = 'md',
  showLabel = true,
  animated = false,
}: StatusBadgeProps) {
  const config = STATUS_CONFIG[status];
  const sizes = SIZE_CLASSES[size];

  return (
    <span
      data-testid="status-badge"
      data-status={status}
      className={`inline-flex items-center rounded-full font-medium ring-1 ${config.bg} ${config.text} ${config.ring} ${sizes.badge}`}
    >
      <span
        className={`rounded-full flex-shrink-0 ${config.dot} ${sizes.dot} ${animated && status === 'running' ? 'animate-pulse' : ''}`}
      />
      {showLabel && config.label}
    </span>
  );
}
