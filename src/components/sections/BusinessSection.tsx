import { useState } from 'react';
import {
  Building2,
  ArrowRight,
  Users,
  FileCheck2,
  Landmark,
  MessageSquareWarning,
  Map,
  Compass,
  Cpu,
  ShieldAlert,
  ChevronRight,
} from 'lucide-react';
import { businessData } from '../../data';
import type {
  DetailDrawerPayload,
  OpdFunction,
  OpdItem,
  ValueChainProcess,
} from '../../types/ea';
import { SectionHeader } from '../ui/SectionHeader';
import { Badge, type BadgeTone } from '../ui/Badge';

interface BusinessSectionProps {
  onOpenDetail: (payload: DetailDrawerPayload) => void;
}

const processIcons: Record<string, typeof Users> = {
  'vc-dukcapil': Users,
  'vc-perizinan': FileCheck2,
  'vc-pajak': Landmark,
  'vc-pengaduan': MessageSquareWarning,
  'vc-infrastruktur': Map,
  'vc-perencanaan': Compass,
  'vc-tik': Cpu,
  'vc-pengawasan': ShieldAlert,
};

const functionTone: Record<OpdFunction, BadgeTone> = {
  'Layanan Publik': 'blue',
  Perencanaan: 'indigo',
  Pengawasan: 'amber',
};

const FILTER_OPTIONS: ('Semua' | OpdFunction)[] = [
  'Semua',
  'Layanan Publik',
  'Perencanaan',
  'Pengawasan',
];

export function BusinessSection({ onOpenDetail }: BusinessSectionProps) {
  const [selectedFunction, setSelectedFunction] = useState<'Semua' | OpdFunction>('Semua');

  const primaryProcesses = businessData.valueChain.filter((p) => p.group === 'primary');
  const supportingProcesses = businessData.valueChain.filter((p) => p.group === 'supporting');

  const filteredOpds =
    selectedFunction === 'Semua'
      ? businessData.opds
      : businessData.opds.filter((opd) => opd.functions.includes(selectedFunction));

  const openProcessDetail = (proc: ValueChainProcess) => {
    onOpenDetail({
      badge: `${proc.code} • ${proc.group === 'primary' ? 'Proses Bisnis Utama' : 'Proses Pendukung'}`,
      badgeColor: proc.group === 'primary' ? 'blue' : 'indigo',
      title: proc.name,
      subtitle: `Penanggung Jawab Utama: ${proc.ownerOpdName}`,
      description: proc.summary,
      meta: [
        { label: 'OPD Pemilik Proses', value: proc.ownerOpdName },
        { label: 'Target SLA', value: proc.slaTarget },
      ],
      sections: [
        { title: 'Input Proses', items: proc.inputs, tone: 'default' },
        { title: 'Output / Nilai Layanan', items: proc.outputs, tone: 'blue' },
        { title: 'Tantangan Kondisi As-Is', items: [proc.asIsChallenge], tone: 'amber' },
        { title: 'Perbaikan Target To-Be', items: [proc.toBeImprovement], tone: 'emerald' },
      ],
      tags: [...proc.relatedApps, ...proc.relatedData],
    });
  };

  const openOpdDetail = (opd: OpdItem) => {
    onOpenDetail({
      badge: opd.primaryFunction,
      badgeColor: functionTone[opd.primaryFunction],
      title: `${opd.shortName} — ${opd.fullName}`,
      subtitle: opd.roleLabel,
      description: opd.mandate,
      meta: [
        { label: 'Peran SPBE', value: opd.spbeRole },
        { label: 'Kategori Fungsi', value: opd.functions.join(', ') },
      ],
      sections: [
        { title: 'Proses Bisnis Inti', items: opd.coreProcesses, tone: 'blue' },
        { title: 'Data yang Dikelola', items: opd.managedData, tone: 'emerald' },
        { title: 'Portofolio Aplikasi Kunci', items: opd.keyApplications, tone: 'default' },
      ],
    });
  };

  return (
    <div className="space-y-10">
      <SectionHeader
        togafPhase="TOGAF Phase B — Business Architecture"
        spbeTag="Domain Proses Bisnis & Layanan SPBE"
        title="Arsitektur Bisnis Pemerintah Kota Samarinda"
        description={businessData.sectionSummary}
      />

      {/* Value Chain Diagram */}
      <section className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900/70 sm:p-6">
        <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Rantai Nilai (Public Sector Value Chain) Pemkot Samarinda
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Klik setiap blok proses bisnis untuk melihat input, output, SLA, dan perbandingan As-Is vs To-Be.
            </p>
          </div>
          <Badge tone="blue">8 Proses Strategis • Interaktif</Badge>
        </div>

        {/* Supporting / Governance Processes */}
        <div className="mb-4 rounded-xl border border-indigo-200/70 bg-indigo-50/40 p-4 dark:border-indigo-500/20 dark:bg-indigo-500/5">
          <div className="mb-3 flex items-center justify-between">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
              Aktivitas Pendukung & Tata Kelola Pemerintahan (Enabling Processes)
            </span>
          </div>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            {supportingProcesses.map((proc) => {
              const Icon = processIcons[proc.id] ?? Compass;
              return (
                <button
                  key={proc.id}
                  type="button"
                  onClick={() => openProcessDetail(proc)}
                  className="group flex flex-col justify-between rounded-xl border border-indigo-200/80 bg-white p-4 text-left transition hover:-translate-y-0.5 hover:border-indigo-400 hover:shadow-sm dark:border-indigo-500/25 dark:bg-slate-900 dark:hover:border-indigo-400"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-bold text-indigo-600 dark:text-indigo-400">
                        {proc.code}
                      </span>
                      <Icon className="h-4 w-4 text-indigo-500 transition-transform group-hover:scale-110" />
                    </div>
                    <h4 className="mt-2 text-sm font-bold text-slate-900 dark:text-white">
                      {proc.name}
                    </h4>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                      {proc.summary}
                    </p>
                  </div>
                  <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2.5 text-[11px] font-medium text-slate-500 dark:border-slate-800 dark:text-slate-400">
                    <span>{proc.ownerOpdName}</span>
                    <ChevronRight className="h-3.5 w-3.5 text-indigo-500 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Connector indicator */}
        <div className="my-2 flex items-center justify-center gap-2 text-[11px] font-medium text-slate-400 dark:text-slate-500">
          <span className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
          <span>Menopang Proses Layanan Publik Utama</span>
          <span className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
        </div>

        {/* Primary Value Chain Processes + Outcome Arrow */}
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-6">
          {primaryProcesses.map((proc, index) => {
            const Icon = processIcons[proc.id] ?? Users;
            return (
              <div key={proc.id} className="relative flex items-stretch">
                <button
                  type="button"
                  onClick={() => openProcessDetail(proc)}
                  className="group flex w-full flex-col justify-between rounded-xl border border-blue-200/80 bg-gradient-to-b from-white to-blue-50/30 p-4 text-left transition hover:-translate-y-0.5 hover:border-blue-500 hover:shadow-md dark:border-blue-500/25 dark:from-slate-900 dark:to-blue-950/20 dark:hover:border-blue-400"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="rounded-md bg-blue-600/10 px-2 py-0.5 font-mono text-[10px] font-bold text-blue-700 dark:bg-blue-500/20 dark:text-blue-300">
                        {proc.code}
                      </span>
                      <Icon className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                    </div>
                    <h4 className="mt-2.5 text-xs font-bold leading-snug text-slate-900 dark:text-white sm:text-sm">
                      {proc.name}
                    </h4>
                    <p className="mt-1.5 line-clamp-3 text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                      {proc.summary}
                    </p>
                  </div>
                  <div className="mt-3 flex items-center justify-between border-t border-blue-100/80 pt-2.5 text-[11px] font-semibold text-blue-700 dark:border-blue-900/50 dark:text-blue-300">
                    <span className="truncate">{proc.ownerOpdName}</span>
                    <ChevronRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </button>
                {index < primaryProcesses.length - 1 && (
                  <div className="pointer-events-none hidden items-center lg:flex lg:-mx-1.5 lg:z-10">
                    <div className="rounded-full border border-slate-200 bg-white p-0.5 text-blue-600 shadow-xs dark:border-slate-700 dark:bg-slate-900 dark:text-blue-400">
                      <ArrowRight className="h-3 w-3" />
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          {/* Public Value Outcome Block */}
          <div className="flex flex-col justify-center rounded-xl bg-gradient-to-br from-blue-800 via-blue-700 to-emerald-700 p-4 text-white shadow-xs">
            <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-200">
              Nilai Publik
            </div>
            <h4 className="mt-1 text-sm font-extrabold leading-snug">
              Smart City & Layanan Terintegrasi
            </h4>
            <p className="mt-2 text-[11px] leading-relaxed text-blue-100">
              Pelayanan cepat, paperless, transparan, dan terukur pada Mal Pelayanan Publik & kanal digital Kota Samarinda.
            </p>
          </div>
        </div>
      </section>

      {/* OPD Directory */}
      <section className="space-y-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              Direktori OPD Strategis Terkait
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
              Filter berdasarkan fungsi utama pemerintahan daerah. Klik kartu OPD untuk rincian mandat, data, dan aplikasi.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="no-print flex flex-wrap gap-1.5 rounded-xl border border-slate-200/90 bg-slate-100/80 p-1 dark:border-slate-800 dark:bg-slate-900">
            {FILTER_OPTIONS.map((fn) => {
              const active = selectedFunction === fn;
              const count =
                fn === 'Semua'
                  ? businessData.opds.length
                  : businessData.opds.filter((o) => o.functions.includes(fn)).length;
              return (
                <button
                  key={fn}
                  type="button"
                  onClick={() => setSelectedFunction(fn)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    active
                      ? 'bg-white text-blue-700 shadow-xs dark:bg-slate-800 dark:text-blue-300'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  {fn} <span className="ml-0.5 opacity-65">({count})</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredOpds.map((opd) => (
            <button
              key={opd.id}
              type="button"
              onClick={() => openOpdDetail(opd)}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 text-left shadow-xs transition hover:-translate-y-0.5 hover:border-blue-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-blue-500/60"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-400">
                    <Building2 className="h-5 w-5" />
                  </div>
                  <div className="flex flex-wrap justify-end gap-1">
                    {opd.functions.map((fn) => (
                      <Badge key={fn} tone={functionTone[fn]}>
                        {fn}
                      </Badge>
                    ))}
                  </div>
                </div>

                <h4 className="mt-4 text-base font-bold text-slate-900 dark:text-white">
                  {opd.shortName}
                </h4>
                <p className="text-xs font-medium text-blue-700 dark:text-blue-400">
                  {opd.roleLabel}
                </p>
                <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {opd.mandate}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3.5 text-[11px] dark:border-slate-800">
                <div className="flex items-center gap-3 font-mono text-slate-500 dark:text-slate-400">
                  <span>{opd.coreProcesses.length} Proses</span>
                  <span>•</span>
                  <span>{opd.keyApplications.length} Aplikasi</span>
                </div>
                <span className="inline-flex items-center gap-1 font-semibold text-blue-700 group-hover:underline dark:text-blue-400">
                  Detail
                  <ChevronRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
