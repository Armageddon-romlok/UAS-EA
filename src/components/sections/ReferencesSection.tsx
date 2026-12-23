import {
  Scale,
  BookOpen,
  Landmark,
  ExternalLink,
  AlertCircle,
  FileJson2,
  ShieldAlert,
} from 'lucide-react';
import { referencesData } from '../../data';
import type { ReferenceItem } from '../../types/ea';
import { SectionHeader } from '../ui/SectionHeader';
import { Badge } from '../ui/Badge';

const CATEGORIES: {
  key: ReferenceItem['category'];
  title: string;
  subtitle: string;
  icon: typeof Scale;
  accent: string;
}[] = [
  {
    key: 'Regulasi Pemerintah',
    title: '1. Regulasi & Kebijakan Pemerintah Pusat',
    subtitle: 'Landasan hukum wajib penerapan SPBE, Satu Data Indonesia, dan Pelindungan Data Pribadi.',
    icon: Scale,
    accent: 'bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-400',
  },
  {
    key: 'Framework & Literatur',
    title: '2. Kerangka Kerja (Framework) & Literatur Akademik',
    subtitle: 'Metodologi TOGAF ADM serta standar keamanan informasi dan interoperabilitas global.',
    icon: BookOpen,
    accent: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-400',
  },
  {
    key: 'Dokumen Resmi Daerah',
    title: '3. Dokumen Resmi Daerah — Pemerintah Kota Samarinda (Slot Verifikasi)',
    subtitle:
      'Referensi portal dan dokumen resmi Pemkot Samarinda beserta catatan verifikasi ulang untuk data terbaru.',
    icon: Landmark,
    accent: 'bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400',
  },
];

export function ReferencesSection() {
  return (
    <div className="space-y-8">
      <SectionHeader
        togafPhase="Governance & Traceability"
        spbeTag="Kepatuhan Regulasi & Validasi Sumber"
        title="Referensi & Sumber Data"
        description={referencesData.sectionSummary}
      />

      {/* Academic Methodology & Disclaimer Card */}
      <section className="rounded-2xl border border-amber-200/90 bg-amber-50/70 p-5 dark:border-amber-500/25 dark:bg-amber-500/10">
        <div className="flex items-start gap-3">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
          <div className="space-y-2 text-xs leading-relaxed text-amber-950 dark:text-amber-200 sm:text-sm">
            <h3 className="font-bold">Catatan Metodologi & Transparansi Data</h3>
            <p>{referencesData.methodologyNote}</p>
          </div>
        </div>
      </section>

      {/* Categorized Reference Groups */}
      <div className="space-y-6">
        {CATEGORIES.map((cat) => {
          const Icon = cat.icon;
          const items = referencesData.items.filter((i) => i.category === cat.key);
          return (
            <section
              key={cat.key}
              className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900/70 sm:p-6"
            >
              <div className="mb-5 flex items-start gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${cat.accent}`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    {cat.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    {cat.subtitle}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {items.map((ref) => (
                  <article
                    key={ref.id}
                    className={`flex flex-col justify-between rounded-xl border p-4 ${
                      ref.verificationRequired
                        ? 'border-amber-200/90 bg-amber-50/30 dark:border-amber-500/25 dark:bg-amber-500/5'
                        : 'border-slate-200/80 bg-slate-50/50 dark:border-slate-800 dark:bg-slate-950/50'
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-bold text-slate-400">
                          {ref.id} • {ref.year}
                        </span>
                        {ref.verificationRequired ? (
                          <Badge tone="amber">
                            <AlertCircle className="h-3 w-3" />
                            Perlu Verifikasi Terbaru
                          </Badge>
                        ) : (
                          <Badge tone="blue">Acuan Standar</Badge>
                        )}
                      </div>

                      <h4 className="mt-2 text-sm font-bold leading-snug text-slate-900 dark:text-white">
                        {ref.title}
                      </h4>
                      <div className="mt-0.5 text-xs font-medium text-blue-700 dark:text-blue-400">
                        {ref.publisher}
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {ref.description}
                      </p>

                      {ref.verificationNote && (
                        <div className="mt-3 rounded-lg border border-amber-200/80 bg-white/80 p-2.5 text-[11px] leading-relaxed text-amber-900 dark:border-amber-500/25 dark:bg-slate-900/80 dark:text-amber-200">
                          <strong className="font-semibold">Catatan Verifikasi:</strong>{' '}
                          {ref.verificationNote}
                        </div>
                      )}
                    </div>

                    {ref.url && (
                      <div className="mt-3.5 border-t border-slate-200/70 pt-2.5 dark:border-slate-800">
                        <a
                          href={ref.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-blue-700 hover:underline dark:text-blue-400"
                        >
                          <span>{ref.url.replace(/^https?:\/\//, '')}</span>
                          <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                        </a>
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      {/* Modular JSON Data Note for Revision / Adaptation */}
      <section className="flex items-start gap-3.5 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900/70">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400">
          <FileJson2 className="h-5 w-5" />
        </div>
        <div className="space-y-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
          <h4 className="text-sm font-bold text-slate-900 dark:text-white">
            Struktur Data Modular (Mudah Direvisi / Diadaptasi ke Kabupaten/Kota Lain)
          </h4>
          <p>
            Seluruh konten Enterprise Architecture pada portal ini dipisahkan dari komponen antarmuka dan disimpan secara terstruktur di folder{' '}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] text-slate-800 dark:bg-slate-800 dark:text-slate-200">
              src/data/
            </code>{' '}
            (<code className="font-mono text-[11px]">overview.json</code>,{' '}
            <code className="font-mono text-[11px]">business.json</code>,{' '}
            <code className="font-mono text-[11px]">dataArchitecture.json</code>,{' '}
            <code className="font-mono text-[11px]">applications.json</code>,{' '}
            <code className="font-mono text-[11px]">technology.json</code>,{' '}
            <code className="font-mono text-[11px]">gapRoadmap.json</code>,{' '}
            <code className="font-mono text-[11px]">references.json</code>). Perubahan angka, OPD, aplikasi, atau tautan resmi cukup dilakukan pada berkas JSON terkait tanpa mengubah kode tampilan.
          </p>
        </div>
      </section>
    </div>
  );
}
