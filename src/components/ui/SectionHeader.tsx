import type { ReactNode } from 'react';
import { Badge } from './Badge';

interface SectionHeaderProps {
  togafPhase: string;
  spbeTag: string;
  title: string;
  description: string;
  action?: ReactNode;
}

export function SectionHeader({
  togafPhase,
  spbeTag,
  title,
  description,
  action,
}: SectionHeaderProps) {
  return (
    <div className="mb-8 flex flex-col gap-4 border-b border-slate-200/80 pb-6 dark:border-slate-800 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-3xl space-y-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="blue">{togafPhase}</Badge>
          <Badge tone="slate">{spbeTag}</Badge>
        </div>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
          {title}
        </h2>
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
          {description}
        </p>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
