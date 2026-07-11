export type Status = 'success' | 'failure' | 'running' | 'pending' | 'skipped' | 'cancelled';

export interface Step {
  id: string;
  name: string;
  status: Status;
  duration?: number;
  command?: string;
}

export interface Stage {
  id: string;
  name: string;
  status: Status;
  duration?: number;
  steps?: Step[];
  nodeVersion?: string;
}

export interface Pipeline {
  id: string;
  name: string;
  branch: string;
  commit: string;
  commitMessage: string;
  author: string;
  status: Status;
  stages: Stage[];
  startedAt: Date;
  completedAt?: Date;
  trigger: 'push' | 'pull_request' | 'manual' | 'schedule';
  runNumber: number;
}

export interface SecurityResult {
  tool: string;
  status: Status;
  findings: number;
  severity?: 'critical' | 'high' | 'medium' | 'low';
  description: string;
  icon: string;
}

export interface MetricSummary {
  label: string;
  value: string;
  subtext?: string;
  trend?: 'up' | 'down' | 'neutral';
}
