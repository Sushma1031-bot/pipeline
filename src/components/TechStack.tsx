interface TechBadgeProps {
  name: string;
  version?: string;
  color: string;
}

const TECH_STACK: TechBadgeProps[] = [
  { name: 'React', version: '18', color: 'text-cyan-400 bg-cyan-500/10 ring-cyan-500/20' },
  { name: 'TypeScript', version: '5.5', color: 'text-blue-400 bg-blue-500/10 ring-blue-500/20' },
  { name: 'Vite', version: '5.4', color: 'text-violet-400 bg-violet-500/10 ring-violet-500/20' },
  { name: 'Vitest', version: '2.1', color: 'text-green-400 bg-green-500/10 ring-green-500/20' },
  { name: 'ESLint', version: '9', color: 'text-purple-400 bg-purple-500/10 ring-purple-500/20' },
  { name: 'Prettier', version: '3.3', color: 'text-rose-400 bg-rose-500/10 ring-rose-500/20' },
  { name: 'Tailwind', version: '3.4', color: 'text-sky-400 bg-sky-500/10 ring-sky-500/20' },
  { name: 'GitHub Actions', color: 'text-gray-300 bg-gray-500/10 ring-gray-500/20' },
  { name: 'CodeQL', color: 'text-amber-400 bg-amber-500/10 ring-amber-500/20' },
  { name: 'Gitleaks', color: 'text-orange-400 bg-orange-500/10 ring-orange-500/20' },
];

export function TechStack() {
  return (
    <div className="rounded-xl border border-surface-600 bg-surface-800/50 px-5 py-4">
      <h2 className="text-sm font-semibold text-gray-200 mb-3">Tech Stack</h2>
      <div className="flex flex-wrap gap-2">
        {TECH_STACK.map((tech) => (
          <span
            key={tech.name}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ring-1 ${tech.color}`}
          >
            {tech.name}
            {tech.version && <span className="opacity-60">v{tech.version}</span>}
          </span>
        ))}
      </div>
    </div>
  );
}
