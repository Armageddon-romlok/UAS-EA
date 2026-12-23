import {
  MapPin,
  Layers,
  Building2,
  AppWindow,
  Milestone,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  Info,
} from 'lucide-react';
import { overviewData } from '../../data';
import type { SectionId } from '../../types/ea';
import { Badge } from '../ui/Badge';

interface OverviewSectionProps {
  onNavigate: (section: SectionId) => void;
}

const kpiMeta: Record<
  string,
  { icon: typeof Layers; target: SectionId; iconStyle: string; borderHover: string }
> = {
  'kpi-domains': {
    icon: Layers,
    target: 'business',
    iconStyle: 'bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-400',
    borderHover: 'hover:border-blue-300 dark:hover:border-blue-500/40',
  },
  'kpi-opds': {
    icon: Building2,
    target: 'business',
    iconStyle: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-400',
    borderHover: 'hover:border-indigo-300 dark:hover:border-indigo-500/40',
  },
  'kpi-apps': {
    icon: AppWindow,
    target: 'application',
    iconStyle: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400',
    borderHover: 'hover:border-emerald-300 dark:hover:border-emerald-500/40',
  },
  'kpi-roadmap': {
    icon: Milestone,
    target: 'gap-roadmap',
    iconStyle: 'bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400',
    borderHover: 'hover:border-amber-300 dark:hover:border-amber-500/40',
  },
};

export function OverviewSection({ onNavigate }: OverviewSectionProps) {
  return (
    <div className="space-y-8">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 p-6 text-white shadow-sm sm:p-8 lg:p-10">
        {/* Subtle technical grid overlay */}
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, rgba(148,163,184,0.45) 1px, transparent 0)',
            backgroundSize: '24px 24px',
          }}
        />
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-emerald-400/15 blur-3xl" />

        <div className="relative z-10 max-w-4xl space-y-5">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-blue-200">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 backdrop-blur-xs">
              <MapPin className="h-3.5 w-3.5 text-emerald-300" />
              {overviewData.region}
            </span>
            <span className="hidden text-blue-300/60 sm:inline">•</span>
            <span className="text-blue-200/90">{overviewData.academicTag}</span>
          </div>

          <div className="space-y-3">
            <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-4xl lg:leading-[1.15]">
              {overviewData.title} —{' '}
              <span className="bg-gradient-to-r from-blue-200 via-cyan-200 to-emerald-200 bg-clip-text text-transparent">
                {overviewData.organization}
              </span>
            </h1>
            <p className="max-w-3xl text-sm leading-relaxed text-slate-200/90 sm:text-base">
              {overviewData.subtitle}
            </p>
          </div>

          {/* Framework Badges */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            {overviewData.badges.map((badge) => (
              <span
                key={badge}
                className="inline-flex items-center gap-1.5 rounded-lg border border-blue-400/30 bg-blue-500/15 px-3 py-1 font-mono text-xs font-semibold text-blue-100"
              >
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-300" />
                {badge}
              </span>
            ))}
          </div>

          {/* Quick Jump CTAs */}
          <div className="no-print flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('business')}
              className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-slate-900 shadow-xs transition hover:bg-blue-50 sm:text-sm"
            >
              Mulai Presentasi: Arsitektur Bisnis
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('application')}
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white backdrop-blur-xs transition hover:bg-white/15 sm:text-sm"
            >
              Bandingkan As-Is vs To-Be
            </button>
          </div>
        </div>
      </section>

      {/* KPI Summary Cards */}
      <section aria-label="Ringkasan Indikator Utama">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {overviewData.kpis.map((kpi) => {
            const meta = kpiMeta[kpi.id] ?? kpiMeta['kpi-domains'];
            const Icon = meta.icon;
            return (
              <button
                key={kpi.id}
                type="button"
                onClick={() => onNavigate(meta.target)}
                className={`group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 text-left shadow-xs transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/70 ${meta.borderHover}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {kpi.label}
                  </div>
                  <div className={`rounded-xl p-2 ${meta.iconStyle}`}>
                    <Icon className="h-4 w-4" />
                  </div>
                </div>
                <div className="mt-4">
                  <div className="font-display text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                    {kpi.value}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {kpi.subtext}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Strategic Vision & Scope */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Vision & Pillars */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900/70 lg:col-span-7">
          <div className="mb-4 flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-blue-600 dark:text-blue-400" />
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Konteks & Visi Transformasi Digital Pemkot Samarinda
            </h2>
          </div>
          <p className="rounded-xl border border-blue-100 bg-blue-50/60 p-4 text-sm font-medium leading-relaxed text-slate-800 dark:border-blue-500/20 dark:bg-blue-500/10 dark:text-slate-200">
            “{overviewData.vision.statement}”
          </p>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {overviewData.vision.pillars.map((pillar, index) => (
              <div
                key={pillar.title}
                className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50"
              >
                <div className="mb-2 inline-flex h-6 w-6 items-center justify-center rounded-lg bg-blue-600 font-mono text-xs font-bold text-white">
                  0{index + 1}
                </div>
                <h3 className="text-xs font-bold text-slate-900 dark:text-white">
                  {pillar.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Scope */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900/70 lg:col-span-5">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Ruang Lingkup Perancangan
            </h2>
            <Badge tone="indigo">TOGAF Phase A–F</Badge>
          </div>
          <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400 sm:text-sm">
            {overviewData.scope.summary}
          </p>
          <ul className="mt-4 space-y-3">
            {overviewData.scope.items.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* TOGAF ADM <-> SPBE Alignment Matrix */}
      <section className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900/70">
        <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Matriks Penyelarasan TOGAF ADM ↔ Domain SPBE (Perpres 95/2018)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Peta keterlacakan metodologi untuk mempermudah evaluasi kelengkapan 4 domain arsitektur.
            </p>
          </div>
          <Badge tone="emerald">Selaras Perpres 132/2022</Badge>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:border-slate-800 dark:text-slate-400">
                <th className="py-3 pr-4">Fase TOGAF ADM</th>
                <th className="px-4 py-3">Domain SPBE</th>
                <th className="px-4 py-3">Artefak pada Portal Ini</th>
                <th className="py-3 pl-4 text-right">Cakupan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
              {overviewData.frameworkAlignment.map((row) => (
                <tr
                  key={row.togafPhase}
                  className="transition hover:bg-slate-50/80 dark:hover:bg-slate-800/40"
                >
                  <td className="py-3.5 pr-4 font-semibold text-slate-900 dark:text-white">
                    {row.togafPhase}
                  </td>
                  <td className="px-4 py-3.5 text-slate-700 dark:text-slate-300">
                    {row.spbeDomain}
                  </td>
                  <td className="px-4 py-3.5 text-slate-600 dark:text-slate-400">
                    {row.deliverable}
                  </td>
                  <td className="py-3.5 pl-4 text-right">
                    <Badge tone="blue">{row.status}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Conceptual Modeling Disclaimer */}
      <section className="flex items-start gap-3 rounded-2xl border border-amber-200/80 bg-amber-50/70 p-4 text-xs leading-relaxed text-amber-950 dark:border-amber-500/25 dark:bg-amber-500/10 dark:text-amber-200">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
        <p>{overviewData.disclaimer}</p>
      </section>
    </div>
  );
}
