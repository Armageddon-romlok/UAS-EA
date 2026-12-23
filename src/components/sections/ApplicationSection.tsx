import { useMemo, useState } from 'react';
import {
  AppWindow,
  Search,
  AlertTriangle,
  CheckCircle2,
  Network,
  Unplug,
  ArrowRight,
  ChevronRight,
  Layers,
} from 'lucide-react';
import { applicationArchitectureData } from '../../data';
import type { ApplicationItem, DetailDrawerPayload } from '../../types/ea';
import { SectionHeader } from '../ui/SectionHeader';
import { Badge } from '../ui/Badge';

interface ApplicationSectionProps {
  onOpenDetail: (payload: DetailDrawerPayload) => void;
}

type ArchMode = 'as-is' | 'to-be';

export function ApplicationSection({ onOpenDetail }: ApplicationSectionProps) {
  const [mode, setMode] = useState<ArchMode>('to-be');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');

  const isToBe = mode === 'to-be';

  const filteredApps = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return applicationArchitectureData.applications.filter((app) => {
      const matchesCategory =
        selectedCategory === 'Semua' || app.category === selectedCategory;
      const matchesSearch =
        !q ||
        app.code.toLowerCase().includes(q) ||
        app.businessDomain.toLowerCase().includes(q) ||
        app.ownerOpd.toLowerCase().includes(q) ||
        app.asIs.name.toLowerCase().includes(q) ||
        app.toBe.name.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  const openAppDetail = (app: ApplicationItem) => {
    onOpenDetail({
      badge: `${app.code} • ${app.category}`,
      badgeColor: isToBe ? 'emerald' : 'amber',
      title: isToBe ? app.toBe.name : app.asIs.name,
      subtitle: `Domain Bisnis: ${app.businessDomain} • OPD: ${app.ownerOpd}`,
      description: isToBe ? app.toBe.description : app.asIs.description,
      meta: [
        { label: 'Status As-Is', value: app.asIs.status },
        { label: 'Status To-Be', value: app.toBe.status },
        { label: 'Integrasi As-Is', value: app.asIs.integrationMode },
        { label: 'Integrasi To-Be', value: app.toBe.integrationMode },
      ],
      sections: [
        {
          title: 'Permasalahan Kondisi As-Is',
          items: app.asIs.painPoints,
          tone: 'amber',
        },
        {
          title: 'Kapabilitas Target To-Be',
          items: app.toBe.capabilities,
          tone: 'emerald',
        },
      ],
      tags: app.toBe.connectedTo,
    });
  };

  // Group apps for visual portfolio diagram
  const citizenApps = applicationArchitectureData.applications.filter((a) =>
    ['APP-01', 'APP-02', 'APP-03', 'APP-04'].includes(a.code)
  );
  const govApps = applicationArchitectureData.applications.filter((a) =>
    ['APP-05', 'APP-06', 'APP-07', 'APP-08'].includes(a.code)
  );
  const biDataApps = applicationArchitectureData.applications.filter((a) =>
    ['APP-09', 'APP-10'].includes(a.code)
  );
  const splpApp = applicationArchitectureData.applications.find((a) => a.code === 'APP-11');

  return (
    <div className="space-y-8">
      <SectionHeader
        togafPhase="TOGAF Phase C — Application Architecture"
        spbeTag="Domain Aplikasi SPBE • As-Is vs To-Be"
        title="Arsitektur Aplikasi & Portofolio Sistem"
        description={applicationArchitectureData.sectionSummary}
        action={
          <div
            className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1 shadow-xs dark:border-slate-700 dark:bg-slate-900"
            role="tablist"
            aria-label="Mode Arsitektur Aplikasi"
          >
            <button
              type="button"
              role="tab"
              aria-selected={!isToBe}
              onClick={() => setMode('as-is')}
              className={`flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition ${
                !isToBe
                  ? 'bg-amber-500 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              <Unplug className="h-3.5 w-3.5" />
              As-Is (Saat Ini)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={isToBe}
              onClick={() => setMode('to-be')}
              className={`flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition ${
                isToBe
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              <Network className="h-3.5 w-3.5" />
              To-Be (Target)
            </button>
          </div>
        }
      />

      {/* Comparison Metrics Strip */}
      <section className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
        {applicationArchitectureData.comparisonMetrics.map((metric) => (
          <div
            key={metric.label}
            className={`rounded-2xl border p-4 shadow-xs transition ${
              isToBe
                ? 'border-emerald-200/80 bg-emerald-50/40 dark:border-emerald-500/25 dark:bg-emerald-500/5'
                : 'border-amber-200/80 bg-amber-50/40 dark:border-amber-500/25 dark:bg-amber-500/5'
            }`}
          >
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {metric.label}
            </div>
            <div className="mt-2 flex items-baseline justify-between gap-2">
              <div className="font-display text-xl font-extrabold text-slate-900 dark:text-white">
                {isToBe ? metric.toBeValue : metric.asIsValue}
              </div>
              <Badge tone={isToBe ? 'emerald' : 'amber'}>
                {isToBe ? metric.deltaLabel : 'Kondisi Eksisting'}
              </Badge>
            </div>
            <div className="mt-1.5 flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400">
              <span className={!isToBe ? 'font-semibold text-amber-700 dark:text-amber-400' : ''}>
                As-Is: {metric.asIsValue}
              </span>
              <ArrowRight className="h-3 w-3 shrink-0" />
              <span className={isToBe ? 'font-semibold text-emerald-700 dark:text-emerald-400' : ''}>
                To-Be: {metric.toBeValue}
              </span>
            </div>
          </div>
        ))}
      </section>

      {/* Visual Application Portfolio Diagram */}
      <section className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900/70 sm:p-6">
        <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Application Portfolio Diagram —{' '}
              <span className={isToBe ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'}>
                {isToBe ? 'Target Arsitektur Terintegrasi (To-Be)' : 'Kondisi Terfragmentasi / Silo (As-Is)'}
              </span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {isToBe
                ? 'Seluruh aplikasi layanan publik, back-office, dan analitik terhubung secara standar melalui SPLP Kota Samarinda & SSO.'
                : 'Aplikasi masih tersebar di berbagai OPD dengan autentikasi terpisah dan integrasi manual/point-to-point.'}
            </p>
          </div>
          <Badge tone={isToBe ? 'emerald' : 'amber'}>
            {isToBe ? 'Interoperabel via SPLP' : 'Fragmented / Siloed'}
          </Badge>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60 sm:p-5">
          {/* Top Lane: Citizen-Facing Public Services */}
          <div className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
            <Layers className="h-3.5 w-3.5" />
            Domain Layanan Publik (Front-Office Warga & Pelaku Usaha)
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {citizenApps.map((app) => (
              <button
                key={app.id}
                type="button"
                onClick={() => openAppDetail(app)}
                className={`group flex flex-col justify-between rounded-xl border p-3.5 text-left transition hover:-translate-y-0.5 hover:shadow-md ${
                  isToBe
                    ? 'border-emerald-200/90 bg-white hover:border-emerald-500 dark:border-emerald-500/25 dark:bg-slate-900'
                    : 'border-dashed border-amber-300 bg-white hover:border-amber-500 dark:border-amber-500/40 dark:bg-slate-900'
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <span className="shrink-0 whitespace-nowrap font-mono text-[10px] font-bold text-slate-400">
                      {app.code}
                    </span>
                    <Badge tone={isToBe ? 'emerald' : 'amber'} className="text-[10px]">
                      {isToBe ? app.toBe.status : app.asIs.status}
                    </Badge>
                  </div>
                  <div className="mt-2 text-xs font-bold leading-snug text-slate-900 dark:text-white">
                    {isToBe ? app.toBe.name : app.asIs.name}
                  </div>
                  <div className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                    {app.businessDomain} • {app.ownerOpd}
                  </div>
                </div>
                <div className="mt-2.5 flex items-center justify-between border-t border-slate-100 pt-2 text-[10px] font-medium text-blue-700 dark:border-slate-800 dark:text-blue-400">
                  <span className="truncate">{isToBe ? 'API SPLP + SSO' : 'Silo / Terpisah'}</span>
                  <ChevronRight className="h-3 w-3 shrink-0" />
                </div>
              </button>
            ))}
          </div>

          {/* Center Integration Bus (SPLP in To-Be vs Disconnected Gap in As-Is) */}
          <div className="my-4">
            {isToBe ? (
              <div className="relative">
                {/* Top SVG vertical connectors */}
                <div className="hidden justify-around px-12 lg:flex" aria-hidden="true">
                  {[0, 1, 2, 3].map((i) => (
                    <div key={i} className="h-5 w-0.5 bg-emerald-500/70" />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => splpApp && openAppDetail(splpApp)}
                  className="flex w-full flex-col items-center justify-between gap-2 rounded-2xl border border-emerald-400/50 bg-gradient-to-r from-blue-900 via-indigo-900 to-emerald-900 px-5 py-4 text-left text-white shadow-sm transition hover:brightness-110 sm:flex-row"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10">
                      <Network className="h-5 w-5 text-emerald-300" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                          APP-11 • Integration Bus & Identity Backbone
                        </span>
                      </div>
                      <div className="font-display text-sm font-extrabold sm:text-base">
                        SPLP Kota Samarinda (API Gateway) + SSO IAM (ASN & Warga)
                      </div>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-lg bg-white/10 px-3 py-1.5 text-xs font-semibold text-emerald-200">
                    Detail Platform
                    <ChevronRight className="h-3.5 w-3.5" />
                  </span>
                </button>
                {/* Bottom SVG vertical connectors */}
                <div className="hidden justify-around px-12 lg:flex" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <div key={i} className="h-5 w-0.5 bg-emerald-500/70" />
                  ))}
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => splpApp && openAppDetail(splpApp)}
                className="flex w-full flex-col items-center justify-between gap-2 rounded-2xl border-2 border-dashed border-amber-400/80 bg-amber-50/80 px-5 py-3.5 text-left transition hover:bg-amber-100/70 dark:border-amber-500/40 dark:bg-amber-500/10 sm:flex-row"
              >
                <div className="flex items-center gap-3">
                  <AlertTriangle className="h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
                  <div>
                    <div className="text-xs font-bold text-amber-900 dark:text-amber-200">
                      Celah Interoperabilitas (As-Is): Belum Ada API Gateway / SPLP & SSO Terpusat
                    </div>
                    <div className="text-[11px] text-amber-800/80 dark:text-amber-300/80">
                      Pertukaran data antar OPD masih didominasi ekspor Excel, email, surat fisik, atau integrasi point-to-point terbatas.
                    </div>
                  </div>
                </div>
                <span className="shrink-0 font-mono text-[11px] font-bold text-amber-700 dark:text-amber-300">
                  Klik Detail Gap →
                </span>
              </button>
            )}
          </div>

          {/* Bottom Lanes: Internal Back-Office & BI/Data */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            {/* Internal Governance & Finance */}
            <div className="lg:col-span-8">
              <div className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-400">
                <AppWindow className="h-3.5 w-3.5" />
                Domain Administrasi, Fiskal, Perencanaan & Pengawasan (Back-Office)
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {govApps.map((app) => (
                  <button
                    key={app.id}
                    type="button"
                    onClick={() => openAppDetail(app)}
                    className={`group flex flex-col justify-between rounded-xl border p-3.5 text-left transition hover:-translate-y-0.5 hover:shadow-md ${
                      isToBe
                        ? 'border-blue-200/90 bg-white hover:border-blue-500 dark:border-blue-500/25 dark:bg-slate-900'
                        : 'border-dashed border-amber-300 bg-white hover:border-amber-500 dark:border-amber-500/40 dark:bg-slate-900'
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-1.5">
                        <span className="shrink-0 whitespace-nowrap font-mono text-[10px] font-bold text-slate-400">
                          {app.code}
                        </span>
                        <Badge tone={isToBe ? 'blue' : 'amber'} className="text-[10px]">
                          {isToBe ? app.toBe.status : app.asIs.status}
                        </Badge>
                      </div>
                      <div className="mt-1.5 text-xs font-bold text-slate-900 dark:text-white">
                        {isToBe ? app.toBe.name : app.asIs.name}
                      </div>
                      <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                        {app.ownerOpd}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Executive Analytics & Satu Data */}
            <div className="lg:col-span-4">
              <div className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Data & Intelijen Eksekutif (BI)
              </div>
              <div className="grid grid-cols-1 gap-3">
                {biDataApps.map((app) => (
                  <button
                    key={app.id}
                    type="button"
                    onClick={() => openAppDetail(app)}
                    className={`group flex flex-col justify-between rounded-xl border p-3.5 text-left transition hover:-translate-y-0.5 hover:shadow-md ${
                      isToBe
                        ? 'border-emerald-200/90 bg-white hover:border-emerald-500 dark:border-emerald-500/25 dark:bg-slate-900'
                        : 'border-dashed border-amber-300 bg-white hover:border-amber-500 dark:border-amber-500/40 dark:bg-slate-900'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-1.5">
                        <span className="font-mono text-[10px] font-bold text-slate-400">
                          {app.code}
                        </span>
                        <Badge tone={isToBe ? 'emerald' : 'amber'}>
                          {isToBe ? app.toBe.status : app.asIs.status}
                        </Badge>
                      </div>
                      <div className="mt-1.5 text-xs font-bold text-slate-900 dark:text-white">
                        {isToBe ? app.toBe.name : app.asIs.name}
                      </div>
                      <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                        {app.ownerOpd}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Application Matrix */}
      <section className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900/70 sm:p-6">
        <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Matriks Portofolio Aplikasi ({isToBe ? 'Target To-Be' : 'Kondisi As-Is'})
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Menampilkan {filteredApps.length} dari {applicationArchitectureData.applications.length} kelompok aplikasi. Klik baris untuk membandingkan pain-point As-Is & kapabilitas To-Be.
            </p>
          </div>

          <div className="no-print relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari aplikasi, domain, OPD..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-white sm:w-64"
            />
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="no-print mb-4 flex flex-wrap gap-1.5">
          {['Semua', ...applicationArchitectureData.categories].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[780px] border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/80 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400">
                <th className="rounded-tl-lg px-4 py-3">Aplikasi ({isToBe ? 'To-Be' : 'As-Is'})</th>
                <th className="px-4 py-3">Kategori & Domain</th>
                <th className="px-4 py-3">OPD Pengampu</th>
                <th className="px-4 py-3">Pola Integrasi</th>
                <th className="rounded-tr-lg px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
              {filteredApps.map((app) => (
                <tr
                  key={app.id}
                  onClick={() => openAppDetail(app)}
                  className="cursor-pointer transition hover:bg-blue-50/50 dark:hover:bg-blue-500/10"
                >
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[11px] font-semibold text-slate-400">
                        {app.code}
                      </span>
                      <span className="font-semibold text-slate-900 dark:text-white">
                        {isToBe ? app.toBe.name : app.asIs.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="font-medium text-slate-700 dark:text-slate-300">
                      {app.category}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      {app.businessDomain}
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-slate-700 dark:text-slate-300">
                    {app.ownerOpd}
                  </td>
                  <td className="px-4 py-3.5 text-xs text-slate-600 dark:text-slate-400">
                    {isToBe ? app.toBe.integrationMode : app.asIs.integrationMode}
                  </td>
                  <td className="px-4 py-3.5">
                    <Badge tone={isToBe ? 'emerald' : 'amber'}>
                      {isToBe ? app.toBe.status : app.asIs.status}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
