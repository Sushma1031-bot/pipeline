import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { StatusBadge } from '../../src/components/StatusBadge';
import type { Status } from '../../src/types/pipeline';

const ALL_STATUSES: Status[] = ['success', 'failure', 'running', 'pending', 'skipped', 'cancelled'];

describe('StatusBadge', () => {
  it('renders without crashing for every status', () => {
    for (const status of ALL_STATUSES) {
      const { unmount } = render(<StatusBadge status={status} />);
      expect(screen.getByTestId('status-badge')).toBeTruthy();
      unmount();
    }
  });

  it('shows the correct label for success', () => {
    render(<StatusBadge status="success" />);
    expect(screen.getByText('Success')).toBeTruthy();
  });

  it('shows the correct label for failure', () => {
    render(<StatusBadge status="failure" />);
    expect(screen.getByText('Failed')).toBeTruthy();
  });

  it('shows the correct label for running', () => {
    render(<StatusBadge status="running" />);
    expect(screen.getByText('Running')).toBeTruthy();
  });

  it('shows the correct label for pending', () => {
    render(<StatusBadge status="pending" />);
    expect(screen.getByText('Pending')).toBeTruthy();
  });

  it('shows the correct label for skipped', () => {
    render(<StatusBadge status="skipped" />);
    expect(screen.getByText('Skipped')).toBeTruthy();
  });

  it('shows the correct label for cancelled', () => {
    render(<StatusBadge status="cancelled" />);
    expect(screen.getByText('Cancelled')).toBeTruthy();
  });

  it('hides label when showLabel is false', () => {
    render(<StatusBadge status="success" showLabel={false} />);
    expect(screen.queryByText('Success')).toBeNull();
  });

  it('applies correct data-status attribute', () => {
    render(<StatusBadge status="failure" />);
    const badge = screen.getByTestId('status-badge');
    expect(badge.getAttribute('data-status')).toBe('failure');
  });

  it('renders with sm size class', () => {
    render(<StatusBadge status="success" size="sm" />);
    const badge = screen.getByTestId('status-badge');
    expect(badge.className).toContain('text-xs');
  });

  it('renders with lg size class', () => {
    render(<StatusBadge status="success" size="lg" />);
    const badge = screen.getByTestId('status-badge');
    expect(badge.className).toContain('text-base');
  });

  it('renders with default md size', () => {
    render(<StatusBadge status="success" />);
    const badge = screen.getByTestId('status-badge');
    expect(badge.className).toContain('text-sm');
  });

  it('applies green styling for success status', () => {
    render(<StatusBadge status="success" />);
    const badge = screen.getByTestId('status-badge');
    expect(badge.className).toContain('text-green-400');
  });

  it('applies red styling for failure status', () => {
    render(<StatusBadge status="failure" />);
    const badge = screen.getByTestId('status-badge');
    expect(badge.className).toContain('text-red-400');
  });

  it('applies blue styling for running status', () => {
    render(<StatusBadge status="running" />);
    const badge = screen.getByTestId('status-badge');
    expect(badge.className).toContain('text-blue-400');
  });
});
