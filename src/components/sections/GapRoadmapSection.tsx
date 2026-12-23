import { useMemo, useState } from 'react';
import {
  Search,
  AlertTriangle,
  CalendarRange,
  CheckCircle2,
  ChevronRight,
  Flag,
  Target,
} from 'lucide-react';
import { gapRoadmapData } from '../../data';
import type {
  DetailDrawerPayload,
  GapDomain,
  GapItem,
  PriorityLevel,
  RoadmapMilestone,
  RoadmapPhase,
} from '../../types/ea';
import { SectionHeader } from '../ui/SectionHeader';
import { Badge, type BadgeTone } from '../ui/Badge';

interface GapRoadmapSectionProps {
  onOpenDetail: (payload: DetailDrawerPayload) => void;
}

const DOMAIN_FILTERS: ('Semua' | GapDomain)[] = [
  'Semua',
  'Bisnis',
  'Data',
  'Aplikasi',
  'Teknologi',
];

const priorityTone: Record<PriorityLevel, BadgeTone> = {
  Tinggi: 'rose',
  Sedang: 'amber',
  Rendah: 'slate',
};

const domainTone: Record<GapDomain, BadgeTone> = {
  Bisnis: 'blue',
  Data: 'emerald',
  Aplikasi: 'indigo',
  Teknologi: 'cyan',
};

export function GapRoadmapSection({ onOpenDetail }: GapRoadmapSectionProps) {
  const [selectedDomain, setSelectedDomain] = useState<'Semua' | GapDomain>('Semua');
  const [selectedPriority, setSelectedPriority] = useState<'Semua' | PriorityLevel>('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [activePhaseId, setActivePhaseId] = useState<string>('all');

  const filteredGaps = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return gapRoadmapData.gaps.filter((g) => {
      const matchesDomain = selectedDomain === 'Semua' || g.domain === selectedDomain;
      const matchesPriority =
        selectedPriority === 'Semua' || g.priority === selectedPriority;
      const matchesSearch =
        !q ||
        g.component.toLowerCase().includes(q) ||
        g.asIs.toLowerCase().includes(q) ||
        g.toBe.toLowerCase().includes(q) ||
        g.gap.toLowerCase().includes(q) ||
        g.id.toLowerCase().includes(q);
      return matchesDomain && matchesPriority && matchesSearch;
    });
  }, [selectedDomain, selectedPriority, searchQuery]);

  const highCount = gapRoadmapData.gaps.filter((g) => g.priority === 'Tinggi').length;
  const mediumCount = gapRoadmapData.gaps.filter((g) => g.priority === 'Sedang').length;

  const visiblePhases =
    activePhaseId === 'all'
      ? gapRoadmapData.roadmap
      : gapRoadmapData.roadmap.filter((p) => p.id === activePhaseId);

  const openGapDetail = (gap: GapItem) => {
    onOpenDetail({
      badge: `${gap.id} • Domain ${gap.domain} • Prioritas ${gap.priority}`,
      badgeColor: gap.priority === 'Tinggi' ? 'amber' : 'blue',
      title: gap.component,
      subtitle: `Target Penanganan: ${gap.roadmapPhaseLabel}`,
      description: gap.gap,
      meta: [
        { label: 'Domain Arsitektur', value: gap.domain },
        { label: 'Prioritas', value: gap.priority },
        { label: 'Fase Migrasi', value: gap.roadmapPhaseLabel },
        { label: 'Kode Gap', value: gap.id },
      ],
      sections: [
        { title: 'Kondisi Saat Ini (As-Is)', items: [gap.asIs], tone: 'amber' },
        { title: 'Kondisi Target (To-Be)', items: [gap.toBe], tone: 'emerald' },
        { title: 'Rekomendasi Aksi Strategis', items: [gap.recommendation], tone: 'blue' },
      ],
    });
  };

  const openMilestoneDetail = (phase: RoadmapPhase, ms: RoadmapMilestone) => {
    onOpenDetail({
      badge: `${ms.id} • Fase ${phase.phaseNumber} (${ms.period})`,
      badgeColor: 'blue',
      title: ms.title,
      subtitle: `${phase.name} (${phase.years}) • Lead: ${ms.leadOpd}`,
      description: `Deliverable Utama: ${ms.deliverable}`,
      meta: [
        { label: 'Periode Target', value: ms.period },
        { label: 'OPD Koordinator', value: ms.leadOpd },
        { label: 'KPI Keberhasilan', value: ms.kpiTarget },
        { label: 'Horizon', value: phase.horizon },
      ],
      sections: [
        {
          title: 'Gap yang Diselesaikan',
          items: ms.linkedGaps.map((gid) => {
            const found = gapRoadmapData.gaps.find((g) => g.id === gid);
            return found ? `${gid}: ${found.component}` : gid;
          }),
          tone: 'emerald',
        },
      ],
      tags: ms.linkedGaps,
    });
  };

  return (
    <div className="space-y-10">
      <SectionHeader
        togafPhase="TOGAF Phase E & F — Opportunities, Solutions & Migration"
        spbeTag="Gap Analysis & Peta Rencana SPBE 2026–2030"
        title="Gap Analysis & Migration Roadmap"
        description={gapRoadmapData.sectionSummary}
      />

      {/* Interactive Gap Analysis Table */}
      <section className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900/70 sm:p-6">
        <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Matriks Gap Analysis (4 Domain Arsitektur)
              </h3>
              <Badge tone="rose">
                <AlertTriangle className="h-3 w-3" />
                {highCount} Prioritas Tinggi
              </Badge>
              <Badge tone="amber">{mediumCount} Prioritas Sedang</Badge>
            </div>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Menampilkan {filteredGaps.length} dari {gapRoadmapData.gaps.length} kesenjangan. Klik baris untuk melihat rekomendasi aksi dan keterkaitan fase roadmap.
            </p>
          </div>

          {/* Search & Priority Select */}
          <div className="no-print flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari komponen atau gap..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs text-slate-900 outline-none focus:border-blue-500 focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-white sm:w-52"
              />
            </div>

            <select
              value={selectedPriority}
              onChange={(e) =>
                setSelectedPriority(e.target.value as 'Semua' | PriorityLevel)
              }
              aria-label="Filter Prioritas Gap"
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
            >
              <option value="Semua">Semua Prioritas</option>
              <option value="Tinggi">Prioritas Tinggi</option>
              <option value="Sedang">Prioritas Sedang</option>
              <option value="Rendah">Prioritas Rendah</option>
            </select>
          </div>
        </div>

        {/* Domain Filter Tabs */}
        <div className="no-print mb-4 flex flex-wrap gap-1.5">
          {DOMAIN_FILTERS.map((dom) => {
            const count =
              dom === 'Semua'
                ? gapRoadmapData.gaps.length
                : gapRoadmapData.gaps.filter((g) => g.domain === dom).length;
            return (
              <button
                key={dom}
                type="button"
                onClick={() => setSelectedDomain(dom)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  selectedDomain === dom
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {dom} <span className="ml-0.5 opacity-70">({count})</span>
              </button>
            );
          })}
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[880px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/80 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400">
                <th className="rounded-tl-lg px-4 py-3">Komponen / Area</th>
                <th className="px-4 py-3">Kondisi As-Is</th>
                <th className="px-4 py-3">Kondisi To-Be</th>
                <th className="px-4 py-3">Kesenjangan (Gap)</th>
                <th className="rounded-tr-lg px-4 py-3 text-center">Prioritas</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
              {filteredGaps.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-4 py-10 text-center text-sm text-slate-500 dark:text-slate-400"
                  >
                    Tidak ditemukan item Gap Analysis untuk filter tersebut.
                  </td>
                </tr>
              ) : (
                filteredGaps.map((gap) => (
                  <tr
                    key={gap.id}
                    onClick={() => openGapDetail(gap)}
                    className="cursor-pointer align-top transition hover:bg-blue-50/50 dark:hover:bg-blue-500/10"
                  >
                    <td className="w-52 px-4 py-3.5">
                      <div className="mb-1 flex items-center gap-1.5">
                        <span className="font-mono text-[10px] font-bold text-slate-400">
                          {gap.id}
                        </span>
                        <Badge tone={domainTone[gap.domain]}>{gap.domain}</Badge>
                      </div>
                      <div className="font-bold text-slate-900 dark:text-white">
                        {gap.component}
                      </div>
                      <div className="mt-1 font-mono text-[10px] text-blue-700 dark:text-blue-400">
                        {gap.roadmapPhaseLabel}
                      </div>
                    </td>
                    <td className="px-4 py-3.5 leading-relaxed text-slate-600 dark:text-slate-400">
                      {gap.asIs}
                    </td>
                    <td className="px-4 py-3.5 leading-relaxed text-emerald-800 dark:text-emerald-300/90">
                      {gap.toBe}
                    </td>
                    <td className="px-4 py-3.5 font-medium leading-relaxed text-slate-800 dark:text-slate-200">
                      {gap.gap}
                    </td>
                    <td className="px-4 py-3.5 text-center">
                      <Badge tone={priorityTone[gap.priority]}>{gap.priority}</Badge>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Migration Roadmap Timeline (2026 - 2030) */}
      <section className="space-y-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <CalendarRange className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                Roadmap Implementasi Transformasi EA (2026–2030)
              </h3>
            </div>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
              4 fase implementasi bertahap yang memetakan penyelesaian seluruh Gap prioritas hingga ketahanan siber penuh.
            </p>
          </div>

          {/* Phase focus switcher */}
          <div className="no-print flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setActivePhaseId('all')}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                activePhaseId === 'all'
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              Semua Fase (4)
            </button>
            {gapRoadmapData.roadmap.map((ph) => (
              <button
                key={ph.id}
                type="button"
                onClick={() => setActivePhaseId(ph.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  activePhaseId === ph.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                Fase {ph.phaseNumber} ({ph.years})
              </button>
            ))}
          </div>
        </div>

        {/* Visual Horizontal Timeline Overview Bar */}
        <div className="hidden grid-cols-4 gap-3 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900/70 lg:grid">
          {gapRoadmapData.roadmap.map((phase, idx) => {
            const isSelected = activePhaseId === 'all' || activePhaseId === phase.id;
            return (
              <button
                key={phase.id}
                type="button"
                onClick={() =>
                  setActivePhaseId(activePhaseId === phase.id ? 'all' : phase.id)
                }
                className={`relative rounded-xl border p-3.5 text-left transition ${
                  isSelected
                    ? 'border-blue-300 bg-blue-50/50 dark:border-blue-500/40 dark:bg-blue-500/10'
                    : 'border-slate-200 bg-slate-50/50 opacity-55 hover:opacity-100 dark:border-slate-800 dark:bg-slate-950/50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-blue-700 dark:text-blue-400">
                    FASE 0{phase.phaseNumber}
                  </span>
                  <span className="rounded-md bg-white px-2 py-0.5 font-mono text-[10px] font-bold text-slate-700 shadow-2xs dark:bg-slate-800 dark:text-slate-300">
                    {phase.years}
                  </span>
                </div>
                <div className="mt-2 text-xs font-bold text-slate-900 dark:text-white">
                  {phase.name}
                </div>
                <div className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                  {phase.horizon} • {phase.milestones.length} Milestone
                </div>
                {idx < gapRoadmapData.roadmap.length - 1 && (
                  <div
                    className="pointer-events-none absolute -right-2.5 top-1/2 z-10 flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full border border-blue-200 bg-white text-blue-600 dark:border-blue-500/40 dark:bg-slate-900 dark:text-blue-400"
                    aria-hidden="true"
                  >
                    <ChevronRight className="h-3 w-3" />
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Detailed Phase & Milestones Cards */}
        <div className="space-y-5">
          {visiblePhases.map((phase) => (
            <div
              key={phase.id}
              className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900/70 sm:p-6"
            >
              <div className="mb-4 flex flex-col gap-2 border-b border-slate-100 pb-4 dark:border-slate-800 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600 font-mono text-sm font-extrabold text-white">
                    F{phase.phaseNumber}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge tone="blue">{phase.horizon}</Badge>
                      <span className="font-mono text-xs font-bold text-slate-500 dark:text-slate-400">
                        {phase.years}
                      </span>
                    </div>
                    <h4 className="mt-1 text-base font-bold text-slate-900 dark:text-white">
                      {phase.name}
                    </h4>
                  </div>
                </div>
                <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {phase.theme}
                </div>
              </div>

              <p className="mb-4 text-xs leading-relaxed text-slate-600 dark:text-slate-400 sm:text-sm">
                {phase.summary}
              </p>

              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {phase.milestones.map((ms) => (
                  <button
                    key={ms.id}
                    type="button"
                    onClick={() => openMilestoneDetail(phase, ms)}
                    className="group flex flex-col justify-between rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 text-left transition hover:-translate-y-0.5 hover:border-blue-400 hover:bg-white hover:shadow-sm dark:border-slate-800 dark:bg-slate-950/60 dark:hover:border-blue-500 dark:hover:bg-slate-900"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold text-blue-700 dark:text-blue-400">
                          <Flag className="h-3 w-3" />
                          {ms.id} • {ms.period}
                        </span>
                        <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                          {ms.leadOpd}
                        </span>
                      </div>
                      <h5 className="mt-2 text-xs font-bold leading-snug text-slate-900 dark:text-white sm:text-sm">
                        {ms.title}
                      </h5>
                      <p className="mt-1.5 flex items-start gap-1.5 text-[11px] text-slate-600 dark:text-slate-400">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                        <span>{ms.deliverable}</span>
                      </p>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/70 pt-2.5 dark:border-slate-800">
                      <div className="flex items-center gap-1 text-[10px] font-semibold text-emerald-700 dark:text-emerald-400">
                        <Target className="h-3 w-3 shrink-0" />
                        <span className="line-clamp-1">{ms.kpiTarget}</span>
                      </div>
                      <div className="flex gap-1">
                        {ms.linkedGaps.map((gid) => (
                          <span
                            key={gid}
                            className="rounded bg-slate-200/80 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                          >
                            {gid}
                          </span>
                        ))}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
