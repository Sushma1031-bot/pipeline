import type { Stage, Status, Pipeline } from '../types/pipeline';

export function getPipelineStatus(stages: Stage[]): Status {
  if (stages.length === 0) return 'pending';
  if (stages.some((s) => s.status === 'failure')) return 'failure';
  if (stages.some((s) => s.status === 'running')) return 'running';
  if (stages.every((s) => s.status === 'success' || s.status === 'skipped')) return 'success';
  if (stages.some((s) => s.status === 'cancelled')) return 'cancelled';
  return 'pending';
}

export function getPipelineDuration(pipeline: Pipeline): number {
  if (!pipeline.completedAt) return Date.now() - pipeline.startedAt.getTime();
  return pipeline.completedAt.getTime() - pipeline.startedAt.getTime();
}

export function getSuccessRate(pipelines: Pipeline[]): number {
  if (pipelines.length === 0) return 0;
  const successful = pipelines.filter((p) => p.status === 'success').length;
  return Math.round((successful / pipelines.length) * 100);
}

export function sortStagesByDuration(stages: Stage[]): Stage[] {
  return [...stages].sort((a, b) => (b.duration ?? 0) - (a.duration ?? 0));
}

export function countStagesByStatus(stages: Stage[]): Record<Status, number> {
  const counts: Record<Status, number> = {
    success: 0,
    failure: 0,
    running: 0,
    pending: 0,
    skipped: 0,
    cancelled: 0,
  };
  for (const stage of stages) {
    counts[stage.status]++;
  }
  return counts;
}

export function getTotalDuration(stages: Stage[]): number {
  return stages.reduce((sum, s) => sum + (s.duration ?? 0), 0);
}
