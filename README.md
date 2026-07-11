# CI Demo — Production-Ready GitHub Actions Pipeline

[![CI Pipeline](https://github.com/your-username/ci-demo/actions/workflows/ci.yml/badge.svg)](https://github.com/your-username/ci-demo/actions/workflows/ci.yml)
[![CodeQL](https://github.com/your-username/ci-demo/actions/workflows/codeql.yml/badge.svg)](https://github.com/your-username/ci-demo/actions/workflows/codeql.yml)
[![OpenSSF Scorecard](https://api.securityscorecards.dev/projects/github.com/your-username/ci-demo/badge)](https://securityscorecards.dev/viewer/?uri=github.com/your-username/ci-demo)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

A fully-featured, production-ready **Continuous Integration pipeline** built with **GitHub Actions**. Every push and pull request automatically runs linting, formatting checks, unit tests with coverage, a production build, and multiple layers of security scanning — across both Node.js 20 and 22.

---

## Project Overview

Continuous Integration (CI) is the practice of automatically validating every code change before it lands in the main branch. This repository demonstrates a complete, real-world CI setup that enforces code quality and security standards without any manual steps.

When a developer pushes code or opens a pull request, GitHub Actions immediately:

1. Checks out the code on a fresh Ubuntu runner
2. Installs all dependencies from a lockfile (`npm ci`)
3. Runs the linter to catch code style issues
4. Checks formatting to ensure consistent style
5. Runs the full unit test suite and generates a coverage report
6. Builds the production bundle to confirm nothing is broken
7. Scans for known vulnerabilities in dependencies
8. Scans the entire git history for accidentally committed secrets
9. Performs a static security analysis with CodeQL
10. Uploads the coverage report and compiled `dist/` as downloadable artifacts

---

## Features

| Feature             | Tool                             | Details                                    |
| ------------------- | -------------------------------- | ------------------------------------------ |
| Automated Build     | Vite                             | TypeScript compilation + asset bundling    |
| Unit Testing        | Vitest                           | Fast, native ESM test runner               |
| Code Coverage       | `@vitest/coverage-v8`            | HTML + LCOV + JSON reports                 |
| Linting             | ESLint 9                         | Flat config, zero warnings policy          |
| Formatting          | Prettier 3                       | Enforced on every push                     |
| Secret Scanning     | Gitleaks                         | Scans full git history                     |
| Vulnerability Audit | npm audit                        | Fails on high-severity CVEs                |
| Static Analysis     | CodeQL                           | GitHub-native SAST for JS/TS               |
| Dependency Review   | actions/dependency-review-action | Blocks PRs with vulnerable new deps        |
| License Check       | license-checker                  | Allowlist of approved SPDX licenses        |
| Matrix Builds       | Node 20 & 22                     | Runs all checks on both LTS versions       |
| Build Artifacts     | actions/upload-artifact          | `dist/` stored for 14 days                 |
| Coverage Artifacts  | actions/upload-artifact          | HTML coverage report stored for 14 days    |
| Dependency Updates  | Dependabot                       | Weekly automated PRs                       |
| OpenSSF Scorecard   | ossf/scorecard-action            | Supply-chain security posture score        |
| PR Title Validation | action-semantic-pull-request     | Enforces Conventional Commits format       |
| Commit Lint         | @commitlint/config-conventional  | Validates all commits in a PR              |
| Markdown Lint       | markdownlint-cli                 | Keeps docs consistently formatted          |
| Branch Protection   | `ci-success` gate job            | Single required status for GitHub settings |
| Concurrency Control | `cancel-in-progress`             | Cancels stale runs on new pushes           |

---

## Workflow Diagram

```
Push / Pull Request
        │
        ▼
Checkout Code
        │
        ▼
Install Dependencies (npm ci)
        │
        ├──────────────────────────────┐
        ▼                              ▼
Node.js 20                         Node.js 22
        │                              │
        ├── ESLint                     ├── ESLint
        ├── Prettier Check             ├── Prettier Check
        ├── Unit Tests + Coverage      ├── Unit Tests + Coverage
        └── Build                      ├── Build
                                       ├── Upload Coverage Artifact
                                       └── Upload Build Artifact (dist/)
        │
        ├── npm audit (high CVEs)
        ├── Gitleaks (secret scan)
        ├── License Check
        ├── Markdown Lint
        │
        ├── [PR only] Dependency Review
        ├── [PR only] Commit Lint
        ├── [PR only] PR Title Validation
        │
        ▼
CI Success Gate (branch protection target)
        │
        ▼
Workflow Complete
```

Separate scheduled workflows run:

- **CodeQL Analysis** — on push to `main` and weekly
- **OpenSSF Scorecard** — on push to `main` and weekly

---

## Triggers

### `push`

Fires whenever code is pushed to `main`, `develop`, or any branch matching `feature/**`, `fix/**`, or `ci/**`. Runs the full validation matrix.

### `pull_request`

Fires when a PR is opened, synchronized, or reopened against `main` or `develop`. In addition to the full matrix, also runs:

- **Dependency Review** — blocks merging if new dependencies introduce high/critical vulnerabilities
- **Commit Lint** — validates every commit message in the PR against the Conventional Commits spec
- **PR Title Validation** — enforces that PR titles follow Conventional Commits format

---

## Repository Structure

```
ci-demo/
├── .github/
│   ├── workflows/
│   │   ├── ci.yml              # Main CI pipeline (validate + security + gates)
│   │   ├── codeql.yml          # CodeQL static analysis
│   │   ├── scorecard.yml       # OpenSSF supply-chain scorecard
│   │   └── pr-title.yml        # PR title conventional commits check
│   └── dependabot.yml          # Automated dependency update PRs
│
├── src/
│   ├── components/             # React UI components
│   ├── data/                   # Mock pipeline data
│   ├── types/                  # TypeScript type definitions
│   ├── utils/                  # Pure utility functions
│   ├── App.tsx                 # Root application component
│   ├── main.tsx                # Application entry point
│   └── index.css               # Global styles (Tailwind)
│
├── tests/
│   ├── components/             # Component unit tests
│   ├── utils/                  # Utility function unit tests
│   └── setup.ts                # Vitest global setup (jest-dom)
│
├── .gitleaks.toml              # Gitleaks scanner configuration
├── .markdownlint.json          # Markdown lint rules
├── commitlint.config.json      # Conventional Commits validation
├── eslint.config.js            # ESLint flat config
├── prettier.config.js          # Prettier formatting rules
├── tailwind.config.js          # Tailwind CSS configuration
├── tsconfig.json               # TypeScript project references
├── tsconfig.app.json           # App TypeScript config (strict)
├── tsconfig.node.json          # Node/Vite TypeScript config
├── vite.config.ts              # Vite + Vitest configuration
└── package.json                # Scripts and dependencies
```

---

## Setup

```bash
# Clone the repository
git clone https://github.com/your-username/ci-demo.git
cd ci-demo

# Install dependencies
npm install

# Start development server
npm run dev
```

---

## Running Locally

```bash
# Run unit tests (with coverage)
npm test

# Run linter
npm run lint

# Build for production
npm run build

# Check formatting
npm run format:check

# Fix formatting
npm run format

# Check for vulnerable dependencies
npm run audit:check

# Lint Markdown files
npm run lint:md
```

---

## Configuring Branch Protection

To require this CI pipeline before merging any pull request:

1. Go to **Settings → Branches** in your GitHub repository
2. Add a branch protection rule for `main`
3. Enable **"Require status checks to pass before merging"**
4. Search for and add the **`CI Success`** status check
5. Enable **"Require branches to be up to date before merging"**

The `CI Success` gate job depends on all required jobs and provides a single status check to configure in branch protection settings.

---

## Workflow Badges

Replace `your-username` with your GitHub username in the badge URLs at the top of this README. Badges are served live from GitHub Actions and reflect the current status of the `main` branch.

---

## Security

This project employs a defence-in-depth security strategy:

| Layer                      | Tool              | What it catches                            |
| -------------------------- | ----------------- | ------------------------------------------ |
| Dependency vulnerabilities | `npm audit`       | Known CVEs in npm packages                 |
| Secret leakage             | Gitleaks          | API keys, tokens, passwords in git history |
| Code vulnerabilities       | CodeQL            | SQL injection, XSS, path traversal, etc.   |
| New vulnerable deps in PRs | Dependency Review | High/critical CVEs in newly added packages |
| Supply-chain posture       | OpenSSF Scorecard | Branch protection, signed releases, etc.   |

---

## Technologies

| Technology        | Version | Purpose                             |
| ----------------- | ------- | ----------------------------------- |
| React             | 18      | UI framework                        |
| TypeScript        | 5.5     | Static typing                       |
| Vite              | 5.4     | Build tool and dev server           |
| Vitest            | 2.1     | Unit testing framework              |
| ESLint            | 9       | Code linting (flat config)          |
| Prettier          | 3.3     | Code formatting                     |
| Tailwind CSS      | 3.4     | Utility-first styling               |
| GitHub Actions    | —       | CI/CD orchestration                 |
| CodeQL            | v3      | Static application security testing |
| Gitleaks          | v2      | Secret scanning                     |
| npm audit         | —       | Dependency vulnerability scanning   |
| Dependabot        | —       | Automated dependency updates        |
| OpenSSF Scorecard | v2      | Supply-chain security scoring       |

---

## Demo Video

The recommended demo flow:

1. Create a feature branch and push a commit
2. Open a pull request against `main`
3. Watch GitHub Actions start automatically
4. See the matrix strategy run on Node 20 and 22 in parallel
5. Observe each step (lint → format → test → build) executing
6. Review the security scan results (npm audit, Gitleaks)
7. Download the coverage artifact from the Actions summary page
8. Confirm all checks pass and the `CI Success` gate turns green
9. Merge the pull request

---

## License

MIT
