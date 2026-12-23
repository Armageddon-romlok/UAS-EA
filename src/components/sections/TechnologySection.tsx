import {
  Smartphone,
  Network,
  Cpu,
  HardDrive,
  ShieldCheck,
  ChevronRight,
  Lock,
  ArrowDown,
} from 'lucide-react';
import { technologyArchitectureData } from '../../data';
import type { DetailDrawerPayload, TechComponent, TechLayer } from '../../types/ea';
import { SectionHeader } from '../ui/SectionHeader';
import { Badge, type BadgeTone } from '../ui/Badge';

interface TechnologySectionProps {
  onOpenDetail: (payload: DetailDrawerPayload) => void;
}

const layerIcons: Record<string, typeof Smartphone> = {
  'layer-channel': Smartphone,
  'layer-network': Network,
  'layer-platform': Cpu,
  'layer-compute': HardDrive,
  'layer-security': ShieldCheck,
};

const layerStyles: Record<
  TechLayer['accent'],
  {
    wrapper: string;
    headerBadge: BadgeTone;
    iconBox: string;
    cardHover: string;
  }
> = {
  blue: {
    wrapper:
      'border-blue-200/80 bg-gradient-to-r from-blue-50/60 via-white to-white dark:border-blue-500/25 dark:from-blue-500/10 dark:via-slate-900 dark:to-slate-900',
    headerBadge: 'blue',
    iconBox: 'bg-blue-600 text-white',
    cardHover: 'hover:border-blue-400 dark:hover:border-blue-500',
  },
  cyan: {
    wrapper:
      'border-cyan-200/80 bg-gradient-to-r from-cyan-50/60 via-white to-white dark:border-cyan-500/25 dark:from-cyan-500/10 dark:via-slate-900 dark:to-slate-900',
    headerBadge: 'cyan',
    iconBox: 'bg-cyan-600 text-white',
    cardHover: 'hover:border-cyan-400 dark:hover:border-cyan-500',
  },
  indigo: {
    wrapper:
      'border-indigo-200/80 bg-gradient-to-r from-indigo-50/60 via-white to-white dark:border-indigo-500/25 dark:from-indigo-500/10 dark:via-slate-900 dark:to-slate-900',
    headerBadge: 'indigo',
    iconBox: 'bg-indigo-600 text-white',
    cardHover: 'hover:border-indigo-400 dark:hover:border-indigo-500',
  },
  emerald: {
    wrapper:
      'border-emerald-200/80 bg-gradient-to-r from-emerald-50/60 via-white to-white dark:border-emerald-500/25 dark:from-emerald-500/10 dark:via-slate-900 dark:to-slate-900',
    headerBadge: 'emerald',
    iconBox: 'bg-emerald-600 text-white',
    cardHover: 'hover:border-emerald-400 dark:hover:border-emerald-500',
  },
  amber: {
    wrapper:
      'border-amber-300/90 bg-gradient-to-br from-amber-50/80 via-white to-amber-50/30 dark:border-amber-500/30 dark:from-amber-500/10 dark:via-slate-900 dark:to-slate-900',
    headerBadge: 'amber',
    iconBox: 'bg-amber-600 text-white',
    cardHover: 'hover:border-amber-500 dark:hover:border-amber-400',
  },
};

export function TechnologySection({ onOpenDetail }: TechnologySectionProps) {
  const stackedLayers = technologyArchitectureData.layers.filter((l) => !l.isCrossCutting);
  const securityLayer = technologyArchitectureData.layers.find((l) => l.isCrossCutting);

  const openComponentDetail = (layer: TechLayer, comp: TechComponent) => {
    onOpenDetail({
      badge: `Layer ${layer.order} • ${comp.tag}`,
      badgeColor:
        layer.accent === 'cyan' ? 'blue' : (layer.accent as 'blue' | 'indigo' | 'emerald' | 'amber'),
      title: comp.name,
      subtitle: `${layer.name} • Pengelola: ${comp.owner}`,
      description: comp.shortDesc,
      meta: [
        { label: 'Tingkat Kekritisan', value: comp.criticality },
        { label: 'Unit Pengelola', value: comp.owner },
      ],
      sections: [
        { title: 'Kondisi Saat Ini (As-Is)', items: [comp.asIsState], tone: 'amber' },
        { title: 'Target Arsitektur (To-Be)', items: [comp.toBeTarget], tone: 'emerald' },
      ],
      tags: comp.standards,
    });
  };

  return (
    <div className="space-y-8">
      <SectionHeader
        togafPhase="TOGAF Phase D — Technology Architecture"
        spbeTag="Domain Infrastruktur & Keamanan SPBE"
        title="Arsitektur Teknologi & Infrastruktur Berlapis"
        description={technologyArchitectureData.sectionSummary}
      />

      {/* Interactive 5-Layer Architecture Stack + Cross-Cutting Security Pillar */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        {/* Main 4 Functional Infrastructure Layers */}
        <div className="space-y-3 xl:col-span-9">
          {stackedLayers.map((layer, index) => {
            const Icon = layerIcons[layer.id] ?? Cpu;
            const style = layerStyles[layer.accent];
            return (
              <div key={layer.id}>
                <div
                  className={`rounded-2xl border p-4 shadow-xs sm:p-5 ${style.wrapper}`}
                >
                  {/* Layer header */}
                  <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl shadow-xs ${style.iconBox}`}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                            Layer 0{layer.order}
                          </span>
                          <h3 className="text-sm font-bold text-slate-900 dark:text-white sm:text-base">
                            {layer.name}
                          </h3>
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {layer.subtitle}
                        </p>
                      </div>
                    </div>
                    <Badge tone={style.headerBadge}>{layer.components.length} Komponen</Badge>
                  </div>

                  {/* Components Grid */}
                  <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                    {layer.components.map((comp) => (
                      <button
                        key={comp.id}
                        type="button"
                        onClick={() => openComponentDetail(layer, comp)}
                        className={`group flex flex-col justify-between rounded-xl border border-slate-200/90 bg-white p-4 text-left shadow-2xs transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-950/80 ${style.cardHover}`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[10px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                              {comp.tag}
                            </span>
                            <span
                              className={`text-[10px] font-bold ${
                                comp.criticality === 'Kritis'
                                  ? 'text-rose-600 dark:text-rose-400'
                                  : 'text-blue-600 dark:text-blue-400'
                              }`}
                            >
                              {comp.criticality}
                            </span>
                          </div>
                          <h4 className="mt-2.5 text-xs font-bold leading-snug text-slate-900 dark:text-white sm:text-sm">
                            {comp.name}
                          </h4>
                          <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                            {comp.shortDesc}
                          </p>
                        </div>
                        <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2 text-[11px] font-semibold text-blue-700 dark:border-slate-800 dark:text-blue-400">
                          <span>Spesifikasi & Standar</span>
                          <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Vertical Connector between layers */}
                {index < stackedLayers.length - 1 && (
                  <div className="flex items-center justify-center py-1" aria-hidden="true">
                    <div className="flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[10px] font-mono text-slate-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-500">
                      <ArrowDown className="h-3 w-3 text-blue-500" />
                      <span>HTTPS / TLS 1.3 • Encrypted Channel</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Cross-Cutting 5th Layer: Cybersecurity & Governance */}
        {securityLayer && (
          <div className="xl:col-span-3">
            <div className="flex h-full flex-col rounded-2xl border border-amber-300/90 bg-gradient-to-b from-amber-50/90 via-white to-amber-50/40 p-4 shadow-xs dark:border-amber-500/30 dark:from-amber-500/10 dark:via-slate-900 dark:to-slate-900 sm:p-5">
              <div className="mb-4 space-y-2 border-b border-amber-200/80 pb-4 dark:border-amber-500/20">
                <div className="flex items-center justify-between">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-600 text-white shadow-xs">
                    <ShieldCheck className="h-4 w-4" />
                  </div>
                  <Badge tone="amber">Layer 05 • Cross-Cutting</Badge>
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {securityLayer.name}
                </h3>
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {securityLayer.subtitle}
                </p>
              </div>

              <div className="flex flex-1 flex-col justify-between gap-3">
                {securityLayer.components.map((comp) => (
                  <button
                    key={comp.id}
                    type="button"
                    onClick={() => openComponentDetail(securityLayer, comp)}
                    className="group rounded-xl border border-amber-200/80 bg-white p-3.5 text-left shadow-2xs transition hover:-translate-y-0.5 hover:border-amber-500 hover:shadow-md dark:border-amber-500/25 dark:bg-slate-950/80"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold text-amber-700 dark:text-amber-400">
                        <Lock className="h-3 w-3" />
                        {comp.tag}
                      </span>
                      <ChevronRight className="h-3.5 w-3.5 text-amber-600 transition-transform group-hover:translate-x-0.5" />
                    </div>
                    <h4 className="mt-1.5 text-xs font-bold text-slate-900 dark:text-white">
                      {comp.name}
                    </h4>
                    <p className="mt-1 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                      {comp.shortDesc}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
