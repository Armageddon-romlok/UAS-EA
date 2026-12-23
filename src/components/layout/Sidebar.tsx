import {
  LayoutDashboard,
  Building2,
  Database,
  AppWindow,
  Server,
  GitCompareArrows,
  BookOpenCheck,
  Sun,
  Moon,
  Printer,
  X,
  ChevronRight,
} from 'lucide-react';
import type { SectionId } from '../../types/ea';

export interface NavItem {
  id: SectionId;
  label: string;
  shortLabel: string;
  phase: string;
  icon: typeof LayoutDashboard;
}

export const NAV_ITEMS: NavItem[] = [
  {
    id: 'overview',
    label: 'Ringkasan Eksekutif',
    shortLabel: 'Overview',
    phase: 'Phase A',
    icon: LayoutDashboard,
  },
  {
    id: 'business',
    label: 'Arsitektur Bisnis',
    shortLabel: 'Bisnis',
    phase: 'Phase B',
    icon: Building2,
  },
  {
    id: 'data',
    label: 'Arsitektur Data',
    shortLabel: 'Data',
    phase: 'Phase C • Data',
    icon: Database,
  },
  {
    id: 'application',
    label: 'Arsitektur Aplikasi',
    shortLabel: 'Aplikasi',
    phase: 'Phase C • App',
    icon: AppWindow,
  },
  {
    id: 'technology',
    label: 'Arsitektur Teknologi',
    shortLabel: 'Teknologi',
    phase: 'Phase D',
    icon: Server,
  },
  {
    id: 'gap-roadmap',
    label: 'Gap & Roadmap',
    shortLabel: 'Gap & Roadmap',
    phase: 'Phase E–F',
    icon: GitCompareArrows,
  },
  {
    id: 'references',
    label: 'Referensi & Sumber',
    shortLabel: 'Referensi',
    phase: 'Kepatuhan',
    icon: BookOpenCheck,
  },
];

interface SidebarProps {
  activeSection: SectionId;
  onSelectSection: (id: SectionId) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenPrintView: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

function SamarindaCrest() {
  return (
    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-800 via-blue-700 to-indigo-700 text-white shadow-sm ring-1 ring-blue-900/15 dark:from-blue-600 dark:to-indigo-600">
      <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none" aria-hidden="true">
        <path
          d="M16 3L27 7.5V15.5C27 22.1 22.2 27.6 16 29.5C9.8 27.6 5 22.1 5 15.5V7.5L16 3Z"
          stroke="currentColor"
          strokeWidth="1.8"
          fill="currentColor"
          fillOpacity="0.14"
        />
        <path
          d="M10.5 14.5H21.5M10.5 18.5C12.2 17.4 13.8 17.4 15.5 18.5C17.2 19.6 18.8 19.6 21.5 18.2"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <circle cx="16" cy="10.5" r="1.8" fill="currentColor" />
      </svg>
    </div>
  );
}

export function Sidebar({
  activeSection,
  onSelectSection,
  isDark,
  onToggleTheme,
  onOpenPrintView,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const handleSelect = (id: SectionId) => {
    onSelectSection(id);
    onCloseMobile();
  };

  const sidebarContent = (
    <div className="flex h-full flex-col bg-white dark:bg-slate-950">
      {/* Brand header */}
      <div className="flex items-center justify-between border-b border-slate-200/80 px-5 py-4 dark:border-slate-800/80">
        <div className="flex items-center gap-3 min-w-0">
          <SamarindaCrest />
          <div className="min-w-0">
            <div className="truncate font-display text-sm font-bold tracking-tight text-slate-900 dark:text-white">
              EA Kota Samarinda
            </div>
            <div className="truncate text-[11px] font-medium text-slate-500 dark:text-slate-400">
              TOGAF ADM • SPBE
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={onCloseMobile}
          className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white lg:hidden"
          aria-label="Tutup menu navigasi"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Navigation list */}
      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4" aria-label="Navigasi Domain Arsitektur">
        <div className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
          Arsitektur Portal
        </div>
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelect(item.id)}
              className={`group flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition-all ${
                isActive
                  ? 'bg-blue-50 text-blue-900 shadow-xs ring-1 ring-blue-200/80 dark:bg-blue-500/15 dark:text-blue-200 dark:ring-blue-500/30'
                  : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-slate-100'
              }`}
            >
              <span className="flex items-center gap-3 min-w-0">
                <Icon
                  className={`h-4 w-4 shrink-0 transition-colors ${
                    isActive
                      ? 'text-blue-700 dark:text-blue-400'
                      : 'text-slate-400 group-hover:text-slate-700 dark:text-slate-500 dark:group-hover:text-slate-300'
                  }`}
                />
                <span className="min-w-0">
                  <span className="block truncate text-sm font-semibold leading-tight">
                    {item.label}
                  </span>
                  <span
                    className={`mt-0.5 block font-mono text-[10px] ${
                      isActive
                        ? 'text-blue-700/80 dark:text-blue-300/80'
                        : 'text-slate-400 dark:text-slate-500'
                    }`}
                  >
                    {item.phase}
                  </span>
                </span>
              </span>
              {isActive && (
                <ChevronRight className="h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" />
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom controls */}
      <div className="space-y-2 border-t border-slate-200/80 p-4 dark:border-slate-800/80">
        <button
          type="button"
          onClick={onOpenPrintView}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-blue-500/40 dark:hover:bg-blue-500/10 dark:hover:text-blue-300"
        >
          <Printer className="h-3.5 w-3.5" />
          Mode Cetak / Export PDF
        </button>

        <button
          type="button"
          onClick={onToggleTheme}
          className="flex w-full items-center justify-between rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-medium text-slate-600 transition hover:bg-slate-50 hover:text-slate-900 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-900 dark:hover:text-white"
        >
          <span className="flex items-center gap-2">
            {isDark ? <Moon className="h-3.5 w-3.5 text-indigo-400" /> : <Sun className="h-3.5 w-3.5 text-amber-500" />}
            {isDark ? 'Mode Gelap Aktif' : 'Mode Terang Aktif'}
          </span>
          <span className="rounded-md bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] text-slate-500 dark:bg-slate-800 dark:text-slate-400">
            {isDark ? 'Dark' : 'Light'}
          </span>
        </button>

        <div className="pt-1 text-center text-[11px] text-slate-400 dark:text-slate-500">
          Pemkot Samarinda • Prov. Kaltim
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop persistent sidebar */}
      <aside className="no-print fixed inset-y-0 left-0 z-30 hidden w-72 border-r border-slate-200/80 dark:border-slate-800/80 lg:block">
        {sidebarContent}
      </aside>

      {/* Mobile slide-over sidebar */}
      {mobileOpen && (
        <div className="no-print fixed inset-0 z-50 flex lg:hidden" role="dialog" aria-modal="true">
          <div
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs"
            onClick={onCloseMobile}
          />
          <div className="relative z-10 w-72 max-w-[85vw] shadow-2xl">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
}
