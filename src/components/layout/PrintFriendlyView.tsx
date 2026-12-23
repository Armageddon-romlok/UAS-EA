import { ArrowLeft, Printer } from 'lucide-react';
import { OverviewSection } from '../sections/OverviewSection';
import { BusinessSection } from '../sections/BusinessSection';
import { DataSection } from '../sections/DataSection';
import { ApplicationSection } from '../sections/ApplicationSection';
import { TechnologySection } from '../sections/TechnologySection';
import { GapRoadmapSection } from '../sections/GapRoadmapSection';
import { ReferencesSection } from '../sections/ReferencesSection';
import type { DetailDrawerPayload, SectionId } from '../../types/ea';

interface PrintFriendlyViewProps {
  onExit: () => void;
  onNavigateAndExit: (section: SectionId) => void;
  onOpenDetail: (payload: DetailDrawerPayload) => void;
}

export function PrintFriendlyView({
  onExit,
  onNavigateAndExit,
  onOpenDetail,
}: PrintFriendlyViewProps) {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Floating Print Action Bar (Hidden when actually printing) */}
      <div className="no-print sticky top-0 z-40 border-b border-slate-200 bg-white/95 px-4 py-3 shadow-xs backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onExit}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              <ArrowLeft className="h-4 w-4" />
              Kembali ke Dashboard
            </button>
            <div className="hidden text-xs text-slate-500 sm:block">
              <strong className="text-slate-800">Mode Laporan Lengkap (7 Bagian)</strong> — Siap cetak atau simpan ke PDF melalui dialog print browser.
            </div>
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-4 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-blue-800"
          >
            <Printer className="h-4 w-4" />
            Cetak / Simpan PDF
          </button>
        </div>
      </div>

      {/* Full Sequential Document */}
      <div className="mx-auto max-w-6xl space-y-14 px-4 py-8 sm:px-6 lg:px-8">
        <div>
          <OverviewSection onNavigate={onNavigateAndExit} />
        </div>

        <div className="print-break-before border-t border-slate-200 pt-10">
          <BusinessSection onOpenDetail={onOpenDetail} />
        </div>

        <div className="print-break-before border-t border-slate-200 pt-10">
          <DataSection onOpenDetail={onOpenDetail} />
        </div>

        <div className="print-break-before border-t border-slate-200 pt-10">
          <ApplicationSection onOpenDetail={onOpenDetail} />
        </div>

        <div className="print-break-before border-t border-slate-200 pt-10">
          <TechnologySection onOpenDetail={onOpenDetail} />
        </div>

        <div className="print-break-before border-t border-slate-200 pt-10">
          <GapRoadmapSection onOpenDetail={onOpenDetail} />
        </div>

        <div className="print-break-before border-t border-slate-200 pt-10">
          <ReferencesSection />
        </div>
      </div>
    </div>
  );
}
