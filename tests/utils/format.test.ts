import { describe, it, expect } from 'vitest';
import {
  formatDuration,
  formatFileSize,
  formatRelativeTime,
  truncateCommit,
  formatPercent,
} from '../../src/utils/format';

describe('formatDuration', () => {
  it('returns 0s for negative values', () => {
    expect(formatDuration(-100)).toBe('0s');
  });

  it('formats milliseconds under 1 second', () => {
    expect(formatDuration(500)).toBe('500ms');
    expect(formatDuration(0)).toBe('0ms');
    expect(formatDuration(999)).toBe('999ms');
  });

  it('formats seconds under 1 minute', () => {
    expect(formatDuration(1000)).toBe('1s');
    expect(formatDuration(45000)).toBe('45s');
    expect(formatDuration(59000)).toBe('59s');
  });

  it('formats minutes with remaining seconds', () => {
    expect(formatDuration(90000)).toBe('1m 30s');
    expect(formatDuration(150000)).toBe('2m 30s');
  });

  it('formats exact minutes without seconds', () => {
    expect(formatDuration(60000)).toBe('1m');
    expect(formatDuration(120000)).toBe('2m');
  });

  it('formats hours with remaining minutes', () => {
    expect(formatDuration(3600000)).toBe('1h');
    expect(formatDuration(5400000)).toBe('1h 30m');
  });

  it('formats large durations correctly', () => {
    expect(formatDuration(7260000)).toBe('2h 1m');
  });
});

describe('formatFileSize', () => {
  it('returns 0 B for negative values', () => {
    expect(formatFileSize(-1)).toBe('0 B');
  });

  it('formats bytes', () => {
    expect(formatFileSize(0)).toBe('0 B');
    expect(formatFileSize(512)).toBe('512 B');
    expect(formatFileSize(1023)).toBe('1023 B');
  });

  it('formats kilobytes', () => {
    expect(formatFileSize(1024)).toBe('1.0 KB');
    expect(formatFileSize(2048)).toBe('2.0 KB');
    expect(formatFileSize(1536)).toBe('1.5 KB');
  });

  it('formats megabytes', () => {
    expect(formatFileSize(1048576)).toBe('1.0 MB');
    expect(formatFileSize(1572864)).toBe('1.5 MB');
  });

  it('formats gigabytes', () => {
    expect(formatFileSize(1073741824)).toBe('1.0 GB');
  });
});

describe('formatRelativeTime', () => {
  it('returns "just now" for very recent dates', () => {
    const date = new Date(Date.now() - 30 * 1000);
    expect(formatRelativeTime(date)).toBe('just now');
  });

  it('returns minutes ago for dates within an hour', () => {
    const date = new Date(Date.now() - 15 * 60 * 1000);
    expect(formatRelativeTime(date)).toBe('15m ago');
  });

  it('returns hours ago for dates within a day', () => {
    const date = new Date(Date.now() - 3 * 60 * 60 * 1000);
    expect(formatRelativeTime(date)).toBe('3h ago');
  });

  it('returns days ago for older dates', () => {
    const date = new Date(Date.now() - 2 * 24 * 60 * 60 * 1000);
    expect(formatRelativeTime(date)).toBe('2d ago');
  });
});

describe('truncateCommit', () => {
  it('truncates to 7 chars by default', () => {
    expect(truncateCommit('a3f8b2c9d1e4f5a6')).toBe('a3f8b2c');
  });

  it('truncates to specified length', () => {
    expect(truncateCommit('a3f8b2c9d1e4f5a6', 12)).toBe('a3f8b2c9d1e4');
  });

  it('handles strings shorter than the length', () => {
    expect(truncateCommit('abc', 7)).toBe('abc');
  });

  it('handles empty strings', () => {
    expect(truncateCommit('')).toBe('');
  });
});

describe('formatPercent', () => {
  it('returns 0% when total is 0', () => {
    expect(formatPercent(5, 0)).toBe('0%');
  });

  it('calculates percentage correctly', () => {
    expect(formatPercent(1, 2)).toBe('50%');
    expect(formatPercent(3, 4)).toBe('75%');
    expect(formatPercent(10, 10)).toBe('100%');
  });

  it('rounds to nearest integer', () => {
    expect(formatPercent(1, 3)).toBe('33%');
    expect(formatPercent(2, 3)).toBe('67%');
  });
});
