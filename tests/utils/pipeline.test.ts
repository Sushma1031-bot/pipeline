import { describe, it, expect } from 'vitest';
import {
  getPipelineStatus,
  getSuccessRate,
  sortStagesByDuration,
  countStagesByStatus,
  getTotalDuration,
  getPipelineDuration,
} from '../../src/utils/pipeline';
import type { Stage, Pipeline } from '../../src/types/pipeline';

function makeStage(status: Stage['status'], duration?: number): Stage {
  return { id: crypto.randomUUID(), name: 'Test Stage', status, duration };
}

function makePipeline(status: Pipeline['status'], startOffset = 0, endOffset?: number): Pipeline {
  const now = Date.now();
  return {
    id: crypto.randomUUID(),
    name: 'CI Pipeline',
    branch: 'main',
    commit: 'abc1234',
    commitMessage: 'test commit',
    author: 'octocat',
    status,
    stages: [],
    startedAt: new Date(now - startOffset),
    completedAt: endOffset !== undefined ? new Date(now - endOffset) : undefined,
    trigger: 'push',
    runNumber: 1,
  };
}

describe('getPipelineStatus', () => {
  it('returns pending for empty stages', () => {
    expect(getPipelineStatus([])).toBe('pending');
  });

  it('returns failure when any stage has failed', () => {
    const stages = [makeStage('success'), makeStage('failure'), makeStage('success')];
    expect(getPipelineStatus(stages)).toBe('failure');
  });

  it('returns running when any stage is running (no failures)', () => {
    const stages = [makeStage('success'), makeStage('running')];
    expect(getPipelineStatus(stages)).toBe('running');
  });

  it('returns success when all stages succeed or are skipped', () => {
    const stages = [makeStage('success'), makeStage('skipped'), makeStage('success')];
    expect(getPipelineStatus(stages)).toBe('success');
  });

  it('returns pending when all stages are pending', () => {
    const stages = [makeStage('pending'), makeStage('pending')];
    expect(getPipelineStatus(stages)).toBe('pending');
  });

  it('returns cancelled when a stage is cancelled', () => {
    const stages = [makeStage('success'), makeStage('cancelled')];
    expect(getPipelineStatus(stages)).toBe('cancelled');
  });

  it('failure takes priority over running', () => {
    const stages = [makeStage('running'), makeStage('failure')];
    expect(getPipelineStatus(stages)).toBe('failure');
  });
});

describe('getSuccessRate', () => {
  it('returns 0 for empty array', () => {
    expect(getSuccessRate([])).toBe(0);
  });

  it('returns 100 when all pipelines succeeded', () => {
    const pipelines = [makePipeline('success'), makePipeline('success')];
    expect(getSuccessRate(pipelines)).toBe(100);
  });

  it('returns 0 when all pipelines failed', () => {
    const pipelines = [makePipeline('failure'), makePipeline('failure')];
    expect(getSuccessRate(pipelines)).toBe(0);
  });

  it('calculates rate correctly for mixed results', () => {
    const pipelines = [
      makePipeline('success'),
      makePipeline('success'),
      makePipeline('success'),
      makePipeline('failure'),
    ];
    expect(getSuccessRate(pipelines)).toBe(75);
  });
});

describe('sortStagesByDuration', () => {
  it('sorts stages by duration descending', () => {
    const stages = [
      makeStage('success', 100),
      makeStage('success', 500),
      makeStage('success', 200),
    ];
    const sorted = sortStagesByDuration(stages);
    expect(sorted[0].duration).toBe(500);
    expect(sorted[1].duration).toBe(200);
    expect(sorted[2].duration).toBe(100);
  });

  it('handles undefined durations as 0', () => {
    const stages = [makeStage('success', undefined), makeStage('success', 300)];
    const sorted = sortStagesByDuration(stages);
    expect(sorted[0].duration).toBe(300);
  });

  it('does not mutate the original array', () => {
    const stages = [makeStage('success', 100), makeStage('success', 500)];
    const original = [...stages];
    sortStagesByDuration(stages);
    expect(stages[0].duration).toBe(original[0].duration);
  });
});

describe('countStagesByStatus', () => {
  it('counts stages grouped by status', () => {
    const stages = [
      makeStage('success'),
      makeStage('success'),
      makeStage('failure'),
      makeStage('skipped'),
    ];
    const counts = countStagesByStatus(stages);
    expect(counts.success).toBe(2);
    expect(counts.failure).toBe(1);
    expect(counts.skipped).toBe(1);
    expect(counts.running).toBe(0);
  });

  it('returns all zeroes for empty array', () => {
    const counts = countStagesByStatus([]);
    expect(Object.values(counts).every((v) => v === 0)).toBe(true);
  });
});

describe('getTotalDuration', () => {
  it('sums durations of all stages', () => {
    const stages = [
      makeStage('success', 1000),
      makeStage('success', 2000),
      makeStage('success', 500),
    ];
    expect(getTotalDuration(stages)).toBe(3500);
  });

  it('treats undefined durations as 0', () => {
    const stages = [makeStage('success', 1000), makeStage('success', undefined)];
    expect(getTotalDuration(stages)).toBe(1000);
  });

  it('returns 0 for empty array', () => {
    expect(getTotalDuration([])).toBe(0);
  });
});

describe('getPipelineDuration', () => {
  it('uses completedAt when available', () => {
    const pipeline = makePipeline('success', 60000, 0);
    expect(getPipelineDuration(pipeline)).toBeCloseTo(60000, -2);
  });

  it('falls back to current time when completedAt is missing', () => {
    const pipeline = makePipeline('running', 10000);
    const duration = getPipelineDuration(pipeline);
    expect(duration).toBeGreaterThanOrEqual(9000);
    expect(duration).toBeLessThan(12000);
  });
});
