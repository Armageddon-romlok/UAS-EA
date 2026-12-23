import { useEffect } from 'react';
import { X, CheckCircle2, AlertTriangle, Info, ArrowUpRight } from 'lucide-react';
import type { DetailDrawerPayload } from '../../types/ea';
import { Badge } from '../ui/Badge';

interface DetailDrawerProps {
  detail: DetailDrawerPayload | null;
  onClose: () => void;
}

export function DetailDrawer({ detail, onClose }: DetailDrawerProps) {
  useEffect(() => {
    if (!detail) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [detail, onClose]);

  if (!detail) return null;

  return (
    <div
      className="no-print fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label={detail.title}
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-950/45 backdrop-blur-[2px] transition-opacity"
        onClick={onClose}
      />

      {/* Slide-over panel */}
      <div className="relative z-10 flex h-full w-full max-w-lg flex-col border-l border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-950">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-200/80 px-6 py-5 dark:border-slate-800">
          <div className="space-y-1.5">
            <Badge tone={detail.badgeColor ?? 'blue'}>{detail.badge}</Badge>
            <h3 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
              {detail.title}
            </h3>
            {detail.subtitle && (
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {detail.subtitle}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-800 dark:hover:bg-slate-800 dark:hover:text-slate-100"
            aria-label="Tutup panel detail"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 space-y-6 overflow-y-auto px-6 py-5">
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {detail.description}
          </p>

          {detail.meta && detail.meta.length > 0 && (
            <div className="grid grid-cols-1 gap-3 rounded-xl border border-slate-200/80 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-900/60 sm:grid-cols-2">
              {detail.meta.map((item) => (
                <div key={item.label} className="space-y-0.5">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                    {item.label}
                  </div>
                  <div className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
          )}

          {detail.sections &&
            detail.sections.map((section) => {
              const toneBox =
                section.tone === 'emerald'
                  ? 'border-emerald-200/80 bg-emerald-50/50 dark:border-emerald-500/20 dark:bg-emerald-500/5'
                  : section.tone === 'amber'
                  ? 'border-amber-200/80 bg-amber-50/50 dark:border-amber-500/20 dark:bg-amber-500/5'
                  : section.tone === 'blue'
                  ? 'border-blue-200/80 bg-blue-50/50 dark:border-blue-500/20 dark:bg-blue-500/5'
                  : 'border-slate-200/80 bg-white dark:border-slate-800 dark:bg-slate-900/40';

              const BulletIcon =
                section.tone === 'emerald'
                  ? CheckCircle2
                  : section.tone === 'amber'
                  ? AlertTriangle
                  : section.tone === 'blue'
                  ? ArrowUpRight
                  : Info;

              const iconColor =
                section.tone === 'emerald'
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : section.tone === 'amber'
                  ? 'text-amber-600 dark:text-amber-400'
                  : section.tone === 'blue'
                  ? 'text-blue-600 dark:text-blue-400'
                  : 'text-slate-400 dark:text-slate-500';

              return (
                <div key={section.title} className={`rounded-xl border p-4 ${toneBox}`}>
                  <h4 className="mb-2.5 text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                    {section.title}
                  </h4>
                  <ul className="space-y-2">
                    {section.items.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300"
                      >
                        <BulletIcon className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${iconColor}`} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}

          {detail.tags && detail.tags.length > 0 && (
            <div className="space-y-2">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                Standar / Keterkaitan
              </div>
              <div className="flex flex-wrap gap-1.5">
                {detail.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-slate-200 bg-slate-100/80 px-2.5 py-1 font-mono text-[11px] text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-slate-200/80 px-6 py-3.5 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
          <span>Tekan ESC untuk menutup</span>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-slate-900 px-3.5 py-1.5 font-semibold text-white transition hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
}
