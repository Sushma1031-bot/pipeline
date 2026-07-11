import type { Pipeline, SecurityResult } from '../types/pipeline';

const now = new Date();
const started = new Date(now.getTime() - 5 * 60 * 1000 - 23 * 1000);
const completed = new Date(now.getTime() - 12 * 1000);

export const MOCK_PIPELINE: Pipeline = {
  id: 'run-1247',
  name: 'CI Pipeline',
  branch: 'main',
  commit: 'a3f8b2c9d1e4f5a6b7c8',
  commitMessage: 'feat: add security scanning and matrix builds to CI pipeline',
  author: 'octocat',
  status: 'success',
  runNumber: 47,
  trigger: 'push',
  startedAt: started,
  completedAt: completed,
  stages: [
    {
      id: 'checkout',
      name: 'Checkout Repository',
      status: 'success',
      duration: 2100,
      steps: [{ id: 's1', name: 'actions/checkout@v4', status: 'success', duration: 2100 }],
    },
    {
      id: 'setup',
      name: 'Setup Node.js',
      status: 'success',
      duration: 7800,
      steps: [{ id: 's2', name: 'actions/setup-node@v4 (v22)', status: 'success', duration: 7800 }],
    },
    {
      id: 'install',
      name: 'Install Dependencies',
      status: 'success',
      duration: 44500,
      steps: [{ id: 's3', name: 'npm ci', status: 'success', duration: 44500, command: 'npm ci' }],
    },
    {
      id: 'lint',
      name: 'ESLint',
      status: 'success',
      duration: 11800,
      steps: [
        {
          id: 's4',
          name: 'npm run lint',
          status: 'success',
          duration: 11800,
          command: 'npm run lint',
        },
      ],
    },
    {
      id: 'format',
      name: 'Prettier Check',
      status: 'success',
      duration: 4900,
      steps: [
        {
          id: 's5',
          name: 'npm run format:check',
          status: 'success',
          duration: 4900,
          command: 'npm run format:check',
        },
      ],
    },
    {
      id: 'test',
      name: 'Unit Tests',
      status: 'success',
      duration: 28300,
      steps: [
        {
          id: 's6',
          name: 'npm test (coverage)',
          status: 'success',
          duration: 28300,
          command: 'npm test',
        },
      ],
    },
    {
      id: 'build',
      name: 'Build Application',
      status: 'success',
      duration: 32100,
      steps: [
        {
          id: 's7',
          name: 'npm run build',
          status: 'success',
          duration: 32100,
          command: 'npm run build',
        },
      ],
    },
    {
      id: 'artifacts',
      name: 'Upload Artifacts',
      status: 'success',
      duration: 5700,
      steps: [
        {
          id: 's8',
          name: 'Upload coverage report',
          status: 'success',
          duration: 2800,
        },
        {
          id: 's9',
          name: 'Upload build dist/',
          status: 'success',
          duration: 2900,
        },
      ],
    },
  ],
};

export const MOCK_SECURITY_RESULTS: SecurityResult[] = [
  {
    tool: 'npm audit',
    status: 'success',
    findings: 0,
    description: 'No vulnerabilities found in 847 packages',
    icon: 'shield',
  },
  {
    tool: 'Gitleaks',
    status: 'success',
    findings: 0,
    description: 'No secrets or credentials detected',
    icon: 'key',
  },
  {
    tool: 'CodeQL',
    status: 'success',
    findings: 0,
    description: 'No code vulnerabilities detected in JS/TS',
    icon: 'search',
  },
  {
    tool: 'Dependency Review',
    status: 'skipped',
    findings: 0,
    description: 'Runs on pull requests only',
    icon: 'package',
  },
];

export const MOCK_HISTORY = [
  { id: 'run-47', status: 'success' as const, branch: 'main', duration: 323000 },
  { id: 'run-46', status: 'success' as const, branch: 'feature/auth', duration: 318000 },
  { id: 'run-45', status: 'failure' as const, branch: 'fix/api-timeout', duration: 145000 },
  { id: 'run-44', status: 'success' as const, branch: 'main', duration: 301000 },
  { id: 'run-43', status: 'success' as const, branch: 'main', duration: 289000 },
  { id: 'run-42', status: 'success' as const, branch: 'feature/ci', duration: 334000 },
  { id: 'run-41', status: 'success' as const, branch: 'main', duration: 296000 },
  { id: 'run-40', status: 'success' as const, branch: 'main', duration: 311000 },
  { id: 'run-39', status: 'failure' as const, branch: 'fix/tests', duration: 89000 },
  { id: 'run-38', status: 'success' as const, branch: 'main', duration: 287000 },
];
