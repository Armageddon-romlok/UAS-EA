import { useMemo, useState } from 'react';
import {
  Database,
  Search,
  KeyRound,
  ArrowRight,
  Filter,
  ChevronRight,
  CheckCircle2,
  Clock,
  AlertCircle,
} from 'lucide-react';
import { dataArchitectureData } from '../../data';
import type {
  DataCatalogItem,
  DetailDrawerPayload,
  IntegrationStatus,
  MasterDataDomain,
} from '../../types/ea';
import { SectionHeader } from '../ui/SectionHeader';
import { Badge, type BadgeTone } from '../ui/Badge';

interface DataSectionProps {
  onOpenDetail: (payload: DetailDrawerPayload) => void;
}

const statusTone: Record<IntegrationStatus, BadgeTone> = {
  Terintegrasi: 'emerald',
  Parsial: 'amber',
  'Belum Terintegrasi': 'rose',
};

const statusIcon: Record<IntegrationStatus, typeof CheckCircle2> = {
  Terintegrasi: CheckCircle2,
  Parsial: Clock,
  'Belum Terintegrasi': AlertCircle,
};

export function DataSection({ onOpenDetail }: DataSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOpd, setSelectedOpd] = useState('Semua');
  const [selectedStatus, setSelectedStatus] = useState<'Semua' | IntegrationStatus>('Semua');
  const [selectedDomainFilter, setSelectedDomainFilter] = useState<string>('Semua');

  const opdOptions = useMemo(() => {
    const unique = Array.from(new Set(dataArchitectureData.catalog.map((c) => c.ownerOpd)));
    return ['Semua', ...unique];
  }, []);

  const filteredCatalog = useMemo(() => {
    return dataArchitectureData.catalog.filter((item) => {
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.entityName.toLowerCase().includes(q) ||
        item.ownerOpd.toLowerCase().includes(q) ||
        item.sourceSystem.toLowerCase().includes(q) ||
        item.format.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q);
      const matchesOpd = selectedOpd === 'Semua' || item.ownerOpd === selectedOpd;
      const matchesStatus =
        selectedStatus === 'Semua' || item.integrationStatus === selectedStatus;
      const matchesDomain =
        selectedDomainFilter === 'Semua' || item.domainId === selectedDomainFilter;
      return matchesSearch && matchesOpd && matchesStatus && matchesDomain;
    });
  }, [searchQuery, selectedOpd, selectedStatus, selectedDomainFilter]);

  const openMasterDomainDetail = (domain: MasterDataDomain) => {
    onOpenDetail({
      badge: `${domain.code} • ${domain.isSingleSourceOfTruth ? 'Single Source of Truth' : 'Master Data Domain'}`,
      badgeColor: domain.isSingleSourceOfTruth ? 'emerald' : 'blue',
      title: domain.name,
      subtitle: `Produsen / Steward Utama: ${domain.stewardOpd}`,
      description: domain.description,
      meta: [
        { label: 'Kunci Referensi Utama', value: domain.keyIdentifier },
        { label: 'Status Integrasi', value: domain.status },
        { label: 'Standar Data', value: domain.standards },
        { label: 'OPD Konsumen', value: domain.consumingOpds.join(', ') },
      ],
      sections: [
        { title: 'Entitas Data yang Dibagipakaikan', items: domain.sharedEntities, tone: 'blue' },
      ],
      tags: domain.consumingOpds,
    });
  };

  const openCatalogItemDetail = (item: DataCatalogItem) => {
    onOpenDetail({
      badge: `${item.id} • ${item.integrationStatus}`,
      badgeColor: statusTone[item.integrationStatus] === 'rose' ? 'amber' : (statusTone[item.integrationStatus] as 'emerald' | 'amber' | 'blue'),
      title: item.entityName,
      subtitle: `${item.domainName} • Pemilik: ${item.ownerOpd}`,
      description: item.description,
      meta: [
        { label: 'Sistem Sumber', value: item.sourceSystem },
        { label: 'Format Pertukaran', value: item.format },
        { label: 'Frekuensi Pembaruan', value: item.updateFrequency },
        { label: 'Klasifikasi Keamanan', value: item.sensitivity },
      ],
      sections: [
        {
          title: 'OPD / Sistem Konsumen Data',
          items: item.consumers,
          tone: 'emerald',
        },
      ],
      tags: item.keyAttributes,
    });
  };

  const nikDomain = dataArchitectureData.masterDomains[0];
  const otherDomains = dataArchitectureData.masterDomains.slice(1);

  return (
    <div className="space-y-10">
      <SectionHeader
        togafPhase="TOGAF Phase C — Data Architecture"
        spbeTag="Domain Data & Informasi • Satu Data Indonesia"
        title="Arsitektur Data & Interoperabilitas Lintas OPD"
        description={dataArchitectureData.sectionSummary}
      />

      {/* Master Data Integration Hub Visual Diagram */}
      <section className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900/70 sm:p-6">
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Peta Keterkaitan Master Data (Pendekatan Satu Data Daerah)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Visualisasi aliran data lintas OPD melalui Portal Satu Data & SPLP. Klik node untuk melihat detail tata kelola data.
            </p>
          </div>
          <Badge tone="emerald">NIK = Single Source of Truth</Badge>
        </div>

        {/* Structured Responsive Architecture Diagram (SVG + Interactive Cards) */}
        <div className="relative rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60 sm:p-6">
          {/* Top Anchor: Single Source of Truth (NIK) */}
          <div className="mx-auto max-w-xl">
            <button
              type="button"
              onClick={() => openMasterDomainDetail(nikDomain)}
              className="group relative flex w-full flex-col gap-3 rounded-2xl border-2 border-emerald-500/70 bg-white p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-emerald-500/50 dark:bg-slate-900 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-start gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400">
                  <KeyRound className="h-5 w-5" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
                      {nikDomain.code}
                    </span>
                    <Badge tone="emerald">Single Source of Truth</Badge>
                  </div>
                  <h4 className="mt-1 text-sm font-bold text-slate-900 dark:text-white sm:text-base">
                    {nikDomain.name} — {nikDomain.keyIdentifier}
                  </h4>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    Steward: <strong className="text-slate-700 dark:text-slate-200">{nikDomain.stewardOpd}</strong> • Referensi identitas tunggal layanan lintas OPD
                  </p>
                </div>
              </div>
              <ChevronRight className="hidden h-5 w-5 shrink-0 text-emerald-600 transition-transform group-hover:translate-x-0.5 sm:block" />
            </button>
          </div>

          {/* SVG Flow Connector: NIK -> Satu Data Hub */}
          <div className="flex justify-center" aria-hidden="true">
            <svg viewBox="0 0 240 44" className="h-11 w-60 text-emerald-500 dark:text-emerald-400">
              <line
                x1="120"
                y1="0"
                x2="120"
                y2="34"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeDasharray="5 4"
              />
              <polygon points="114,32 126,32 120,42" fill="currentColor" />
            </svg>
          </div>

          {/* Central Interoperability Hub */}
          <div className="mx-auto max-w-3xl rounded-2xl border border-blue-300/90 bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-800 px-5 py-4 text-center text-white shadow-sm">
            <div className="flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-200">
              <Database className="h-4 w-4 text-emerald-300" />
              Hub Interoperabilitas Data Daerah
            </div>
            <div className="mt-1 font-display text-base font-extrabold sm:text-lg">
              {dataArchitectureData.hubName}
            </div>
            <div className="mt-0.5 text-xs text-blue-100/90">
              {dataArchitectureData.hubSubtitle}
            </div>
          </div>

          {/* SVG Fan-Out Connectors to 4 Domains */}
          <div className="hidden justify-center md:flex" aria-hidden="true">
            <svg viewBox="0 0 800 48" className="h-12 w-full max-w-4xl text-blue-500/70 dark:text-blue-400/60">
              <line x1="400" y1="0" x2="400" y2="20" stroke="currentColor" strokeWidth="2" />
              <line x1="100" y1="20" x2="700" y2="20" stroke="currentColor" strokeWidth="2" />
              {[100, 300, 500, 700].map((x) => (
                <g key={x}>
                  <line x1={x} y1="20" x2={x} y2="40" stroke="currentColor" strokeWidth="2" />
                  <polygon points={`${x - 5},38 ${x + 5},38 ${x},46`} fill="currentColor" />
                </g>
              ))}
            </svg>
          </div>

          {/* 4 Sectoral Master Data Nodes */}
          <div className="mt-4 grid grid-cols-1 gap-3.5 md:mt-0 md:grid-cols-2 xl:grid-cols-4">
            {otherDomains.map((domain) => (
              <button
                key={domain.id}
                type="button"
                onClick={() => openMasterDomainDetail(domain)}
                className="group flex flex-col justify-between rounded-xl border border-slate-200/90 bg-white p-4 text-left shadow-xs transition hover:-translate-y-0.5 hover:border-blue-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-500"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-bold text-blue-700 dark:text-blue-400">
                      {domain.code}
                    </span>
                    <Badge tone={statusTone[domain.status]}>{domain.status}</Badge>
                  </div>
                  <h4 className="mt-2.5 text-sm font-bold text-slate-900 dark:text-white">
                    {domain.name}
                  </h4>
                  <p className="mt-1 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    Steward: {domain.stewardOpd}
                  </p>
                  <div className="mt-2.5 rounded-lg bg-slate-50 px-2.5 py-1.5 font-mono text-[10px] text-slate-600 dark:bg-slate-800/80 dark:text-slate-300">
                    Key: {domain.keyIdentifier}
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2.5 text-[11px] text-blue-700 dark:border-slate-800 dark:text-blue-400">
                  <span className="font-semibold">Lihat Skema & Konsumen</span>
                  <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </div>
              </button>
            ))}
          </div>

          {/* Explicit Cross-OPD Integration Flows Legend */}
          <div className="mt-6 border-t border-slate-200/80 pt-5 dark:border-slate-800">
            <div className="mb-3 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Alur Pertukaran Data Kunci Lintas OPD (Target To-Be)
            </div>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
              {dataArchitectureData.integrationFlows.map((flow) => {
                const fromName =
                  dataArchitectureData.masterDomains.find((d) => d.id === flow.from)?.shortName ??
                  flow.from;
                const toName =
                  dataArchitectureData.masterDomains.find((d) => d.id === flow.to)?.shortName ??
                  flow.to;
                return (
                  <div
                    key={flow.id}
                    className="rounded-xl border border-slate-200/80 bg-white p-3 dark:border-slate-800 dark:bg-slate-900/80"
                  >
                    <div className="flex items-center gap-1 text-[10px] font-bold text-blue-700 dark:text-blue-400">
                      <span className="truncate">{fromName}</span>
                      <ArrowRight className="h-3 w-3 shrink-0" />
                      <span className="truncate">{toName}</span>
                    </div>
                    <div className="mt-1 text-xs font-semibold text-slate-800 dark:text-slate-200">
                      {flow.label}
                    </div>
                    <div className="mt-1 font-mono text-[10px] text-emerald-700 dark:text-emerald-400">
                      {flow.protocol}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Data Catalog Table */}
      <section className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900/70 sm:p-6">
        <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Data Catalog Kota Samarinda
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Menampilkan {filteredCatalog.length} dari {dataArchitectureData.catalog.length} entitas data. Klik baris tabel untuk melihat atribut kunci & konsumen data.
            </p>
          </div>

          {/* Search & Filters */}
          <div className="no-print flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari entitas, OPD, format..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:border-blue-400 sm:w-56"
              />
            </div>

            <div className="flex items-center gap-1.5">
              <Filter className="h-3.5 w-3.5 text-slate-400" />
              <select
                value={selectedOpd}
                onChange={(e) => setSelectedOpd(e.target.value)}
                aria-label="Filter Pemilik Data OPD"
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
              >
                {opdOptions.map((opd) => (
                  <option key={opd} value={opd}>
                    {opd === 'Semua' ? 'Semua OPD' : opd}
                  </option>
                ))}
              </select>

              <select
                value={selectedStatus}
                onChange={(e) =>
                  setSelectedStatus(e.target.value as 'Semua' | IntegrationStatus)
                }
                aria-label="Filter Status Integrasi"
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
              >
                <option value="Semua">Semua Status</option>
                <option value="Terintegrasi">Terintegrasi</option>
                <option value="Parsial">Parsial</option>
                <option value="Belum Terintegrasi">Belum Terintegrasi</option>
              </select>
            </div>
          </div>
        </div>

        {/* Quick domain filter chips */}
        <div className="no-print mb-4 flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedDomainFilter('Semua')}
            className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
              selectedDomainFilter === 'Semua'
                ? 'bg-blue-600 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            Semua Domain
          </button>
          {dataArchitectureData.masterDomains.map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => setSelectedDomainFilter(d.id)}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                selectedDomainFilter === d.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {d.shortName}
            </button>
          ))}
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/80 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400">
                <th className="rounded-tl-lg px-4 py-3">Nama Entitas</th>
                <th className="px-4 py-3">Pemilik Data (OPD)</th>
                <th className="px-4 py-3">Sumber Sistem</th>
                <th className="px-4 py-3">Format</th>
                <th className="rounded-tr-lg px-4 py-3">Status Integrasi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
              {filteredCatalog.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-4 py-10 text-center text-sm text-slate-500 dark:text-slate-400"
                  >
                    Tidak ada entitas data yang cocok dengan filter pencarian.
                  </td>
                </tr>
              ) : (
                filteredCatalog.map((item) => {
                  const StatusIcon = statusIcon[item.integrationStatus];
                  return (
                    <tr
                      key={item.id}
                      onClick={() => openCatalogItemDetail(item)}
                      className="cursor-pointer transition hover:bg-blue-50/50 dark:hover:bg-blue-500/10"
                    >
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[11px] font-semibold text-slate-400 dark:text-slate-500">
                            {item.id}
                          </span>
                          <span className="font-semibold text-slate-900 dark:text-white">
                            {item.entityName}
                          </span>
                        </div>
                        <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                          {item.domainName} • {item.sensitivity}
                        </div>
                      </td>
                      <td className="px-4 py-3.5 font-medium text-slate-700 dark:text-slate-300">
                        {item.ownerOpd}
                      </td>
                      <td className="px-4 py-3.5 text-slate-600 dark:text-slate-400">
                        {item.sourceSystem}
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                          {item.format}
                        </span>
                      </td>
                      <td className="px-4 py-3.5">
                        <Badge tone={statusTone[item.integrationStatus]}>
                          <StatusIcon className="h-3 w-3" />
                          {item.integrationStatus}
                        </Badge>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
