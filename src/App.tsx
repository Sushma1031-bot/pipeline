import {
  GitBranch,
  GitCommit,
  Clock,
  Activity,
  CheckCircle2,
  RefreshCw,
  ExternalLink,
  Zap,
  BarChart3,
  Award,
  Layers,
} from 'lucide-react';
import { StatusBadge } from './components/StatusBadge';
import { PipelineStage } from './components/PipelineStage';
import { SecurityPanel } from './components/SecurityPanel';
import { MetricsCard } from './components/MetricsCard';
import { TechStack } from './components/TechStack';
import { RunHistoryBar } from './components/RunHistoryBar';
import { MOCK_PIPELINE, MOCK_SECURITY_RESULTS, MOCK_HISTORY } from './data/mockData';
import { formatDuration, formatRelativeTime, truncateCommit } from './utils/format';
import { getSuccessRate, getTotalDuration } from './utils/pipeline';

const successRate = getSuccessRate(
  MOCK_HISTORY.map((h) => ({ ...MOCK_PIPELINE, id: h.id, status: h.status }))
);
const avgDuration = Math.round(
  MOCK_HISTORY.reduce((s, h) => s + h.duration, 0) / MOCK_HISTORY.length
);

export default function App() {
  const pipeline = MOCK_PIPELINE;
  const totalDuration = getTotalDuration(pipeline.stages);

  return (
    <div
      className="min-h-screen bg-surface-950 text-gray-100"
      style={{ fontFamily: 'Inter, sans-serif' }}
    >
      {/* Top bar */}
      <header className="border-b border-surface-600 bg-surface-900/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 bg-surface-800 border border-surface-600 rounded-lg px-3 py-1.5">
              <Activity className="w-4 h-4 text-blue-400" />
              <span className="text-sm font-semibold text-gray-100">ci-demo</span>
            </div>
            <span className="hidden sm:flex items-center gap-1.5 text-xs text-gray-500">
              <GitBranch className="w-3.5 h-3.5" />
              {pipeline.branch}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden md:flex items-center gap-1.5 text-xs font-mono text-gray-500 bg-surface-800 border border-surface-600 rounded-md px-2 py-1">
              <GitCommit className="w-3 h-3" />
              {truncateCommit(pipeline.commit)}
            </span>
            <StatusBadge status={pipeline.status} animated={pipeline.status === 'running'} />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Hero section */}
        <div className="mb-8 animate-fade-in">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-mono text-gray-600">#{pipeline.runNumber}</span>
                <span className="text-xs text-gray-600">&middot;</span>
                <span className="text-xs text-gray-600 capitalize">{pipeline.trigger}</span>
                <span className="text-xs text-gray-600">&middot;</span>
                <span className="text-xs text-gray-600">
                  {formatRelativeTime(pipeline.startedAt)}
                </span>
              </div>
              <h1 className="text-xl font-semibold text-gray-100 leading-snug max-w-2xl">
                {pipeline.commitMessage}
              </h1>
              <p className="text-sm text-gray-500 mt-1.5 flex items-center gap-1.5">
                <span className="text-blue-400 font-medium">@{pipeline.author}</span>
                <span>pushed to</span>
                <span className="font-mono text-gray-400 bg-surface-800 border border-surface-600 px-1.5 py-0.5 rounded text-xs">
                  {pipeline.branch}
                </span>
              </p>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              <button className="flex items-center gap-1.5 text-xs text-gray-400 bg-surface-800 border border-surface-600 hover:border-surface-500 rounded-lg px-3 py-2 transition-colors">
                <RefreshCw className="w-3.5 h-3.5" />
                Re-run
              </button>
              <button className="flex items-center gap-1.5 text-xs text-gray-400 bg-surface-800 border border-surface-600 hover:border-surface-500 rounded-lg px-3 py-2 transition-colors">
                <ExternalLink className="w-3.5 h-3.5" />
                View on GitHub
              </button>
            </div>
          </div>
        </div>

        {/* Metrics row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8 animate-slide-up">
          <MetricsCard
            label="Total Duration"
            value={formatDuration(totalDuration)}
            subtext="wall-clock time"
            icon={<Clock className="w-4 h-4" />}
            accent="text-blue-400"
          />
          <MetricsCard
            label="Success Rate"
            value={`${successRate}%`}
            subtext="last 10 runs"
            icon={<BarChart3 className="w-4 h-4" />}
            accent="text-green-400"
          />
          <MetricsCard
            label="Avg Duration"
            value={formatDuration(avgDuration)}
            subtext="last 10 runs"
            icon={<Zap className="w-4 h-4" />}
            accent="text-amber-400"
          />
          <MetricsCard
            label="Stages Passed"
            value={`${pipeline.stages.filter((s) => s.status === 'success').length}/${pipeline.stages.length}`}
            subtext="all checks green"
            icon={<CheckCircle2 className="w-4 h-4" />}
            accent="text-emerald-400"
          />
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Pipeline stages — main column */}
          <div className="lg:col-span-2 space-y-6">
            <div className="rounded-xl border border-surface-600 bg-surface-800/50">
              <div className="flex items-center justify-between px-5 py-4 border-b border-surface-600">
                <div className="flex items-center gap-2.5">
                  <Layers className="w-5 h-5 text-blue-400" />
                  <h2 className="text-sm font-semibold text-gray-200">Pipeline Stages</h2>
                  <span className="text-xs text-gray-600 font-mono">Node 20 &amp; 22</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-gray-500">
                  <Clock className="w-3.5 h-3.5" />
                  {formatDuration(totalDuration)}
                </div>
              </div>
              <div className="px-5 pt-5">
                {pipeline.stages.map((stage, i) => (
                  <PipelineStage
                    key={stage.id}
                    stage={stage}
                    index={i}
                    isLast={i === pipeline.stages.length - 1}
                  />
                ))}
              </div>
            </div>

            {/* Node matrix badge */}
            <div className="rounded-xl border border-surface-600 bg-surface-800/50 px-5 py-4">
              <div className="flex items-center gap-2.5 mb-3">
                <Award className="w-5 h-5 text-blue-400" />
                <h2 className="text-sm font-semibold text-gray-200">Matrix Strategy</h2>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {(['20', '22'] as const).map((version) => (
                  <div
                    key={version}
                    className="flex items-center justify-between bg-surface-900 border border-surface-600 rounded-lg px-4 py-3"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-2 h-2 rounded-full bg-green-400" />
                      <span className="text-sm text-gray-300 font-mono">Node.js {version} LTS</span>
                    </div>
                    <StatusBadge status="success" size="sm" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            <SecurityPanel results={MOCK_SECURITY_RESULTS} />
            <RunHistoryBar runs={MOCK_HISTORY} />
            <TechStack />
          </div>
        </div>

        {/* Workflow diagram */}
        <div className="mt-6 rounded-xl border border-surface-600 bg-surface-800/50 px-5 py-5">
          <h2 className="text-sm font-semibold text-gray-200 mb-4">Workflow</h2>
          <div className="flex flex-wrap items-center gap-2">
            {[
              { label: 'Push / PR', color: 'bg-blue-500/20 text-blue-300 border-blue-500/30' },
              { label: 'Checkout', color: 'bg-surface-700 text-gray-300 border-surface-500' },
              { label: 'Install', color: 'bg-surface-700 text-gray-300 border-surface-500' },
              { label: 'Lint', color: 'bg-surface-700 text-gray-300 border-surface-500' },
              { label: 'Format', color: 'bg-surface-700 text-gray-300 border-surface-500' },
              { label: 'Test', color: 'bg-surface-700 text-gray-300 border-surface-500' },
              { label: 'Build', color: 'bg-surface-700 text-gray-300 border-surface-500' },
              { label: 'npm audit', color: 'bg-surface-700 text-gray-300 border-surface-500' },
              { label: 'Gitleaks', color: 'bg-surface-700 text-gray-300 border-surface-500' },
              { label: 'CodeQL', color: 'bg-surface-700 text-gray-300 border-surface-500' },
              { label: 'Artifacts', color: 'bg-surface-700 text-gray-300 border-surface-500' },
              { label: 'Success', color: 'bg-green-500/20 text-green-300 border-green-500/30' },
            ].map((step, i, arr) => (
              <div key={step.label} className="flex items-center gap-2">
                <span className={`px-2.5 py-1 rounded border text-xs font-medium ${step.color}`}>
                  {step.label}
                </span>
                {i < arr.length - 1 && <span className="text-gray-700 text-xs font-mono">→</span>}
              </div>
            ))}
          </div>
        </div>
      </main>

      <footer className="mt-12 border-t border-surface-600 py-6 text-center">
        <p className="text-xs text-gray-600">
          CI Demo &mdash; GitHub Actions &middot; React &middot; Vite &middot; TypeScript &middot;
          Vitest
        </p>
      </footer>
    </div>
  );
}
