import { useEffect, useState } from 'react';
import {
  Menu,
  Sun,
  Moon,
  Printer,
  ChevronLeft,
  ChevronRight,
  Building,
} from 'lucide-react';
import type { DetailDrawerPayload, SectionId } from './types/ea';
import { NAV_ITEMS, Sidebar } from './components/layout/Sidebar';
import { DetailDrawer } from './components/layout/DetailDrawer';
import { PrintFriendlyView } from './components/layout/PrintFriendlyView';
import { OverviewSection } from './components/sections/OverviewSection';
import { BusinessSection } from './components/sections/BusinessSection';
import { DataSection } from './components/sections/DataSection';
import { ApplicationSection } from './components/sections/ApplicationSection';
import { TechnologySection } from './components/sections/TechnologySection';
import { GapRoadmapSection } from './components/sections/GapRoadmapSection';
import { ReferencesSection } from './components/sections/ReferencesSection';

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [printMode, setPrintMode] = useState(false);
  const [detailPayload, setDetailPayload] = useState<DetailDrawerPayload | null>(null);
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.localStorage.getItem('ea-samarinda-theme') === 'dark';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark && !printMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem('ea-samarinda-theme', isDark ? 'dark' : 'light');
  }, [isDark, printMode]);

  const handleSelectSection = (id: SectionId) => {
    setActiveSection(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentIndex = NAV_ITEMS.findIndex((item) => item.id === activeSection);
  const currentNav = NAV_ITEMS[currentIndex] ?? NAV_ITEMS[0];
  const prevNav = currentIndex > 0 ? NAV_ITEMS[currentIndex - 1] : null;
  const nextNav =
    currentIndex < NAV_ITEMS.length - 1 ? NAV_ITEMS[currentIndex + 1] : null;

  if (printMode) {
    return (
      <>
        <PrintFriendlyView
          onExit={() => setPrintMode(false)}
          onNavigateAndExit={(sec) => {
            setPrintMode(false);
            handleSelectSection(sec);
          }}
          onOpenDetail={setDetailPayload}
        />
        <DetailDrawer detail={detailPayload} onClose={() => setDetailPayload(null)} />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <Sidebar
        activeSection={activeSection}
        onSelectSection={handleSelectSection}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onOpenPrintView={() => setPrintMode(true)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      {/* Main Content Wrapper */}
      <div className="flex min-h-screen flex-col lg:pl-72">
        {/* Sticky Top Header Bar */}
        <header className="no-print sticky top-0 z-20 border-b border-slate-200/80 bg-white/90 px-4 py-3 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-950/90 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
            {/* Left: Mobile hamburger + Breadcrumb */}
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="inline-flex items-center justify-center rounded-xl border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-900 lg:hidden"
                aria-label="Buka menu navigasi"
              >
                <Menu className="h-5 w-5" />
              </button>

              <div className="flex items-center gap-2 text-xs min-w-0">
                <span className="hidden items-center gap-1.5 font-medium text-slate-400 dark:text-slate-500 sm:inline-flex">
                  <Building className="h-3.5 w-3.5" />
                  Pemkot Samarinda
                </span>
                <span className="hidden text-slate-300 dark:text-slate-700 sm:inline">/</span>
                <span className="truncate font-semibold text-slate-900 dark:text-white">
                  {currentNav.label}
                </span>
                <span className="hidden rounded-md bg-blue-50 px-2 py-0.5 font-mono text-[10px] font-semibold text-blue-700 dark:bg-blue-500/15 dark:text-blue-300 md:inline">
                  {currentNav.phase}
                </span>
              </div>
            </div>

            {/* Right: Quick Presentation Controls */}
            <div className="flex items-center gap-2">
              <div className="hidden items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 p-0.5 dark:border-slate-800 dark:bg-slate-900 md:flex">
                <button
                  type="button"
                  disabled={!prevNav}
                  onClick={() => prevNav && handleSelectSection(prevNav.id)}
                  className="rounded-lg p-1.5 text-slate-600 transition hover:bg-white hover:text-slate-900 disabled:opacity-35 dark:text-slate-300 dark:hover:bg-slate-800"
                  title={prevNav ? `Sebelumnya: ${prevNav.label}` : 'Halaman pertama'}
                  aria-label="Bagian sebelumnya"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <span className="px-1.5 font-mono text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  {currentIndex + 1}/{NAV_ITEMS.length}
                </span>
                <button
                  type="button"
                  disabled={!nextNav}
                  onClick={() => nextNav && handleSelectSection(nextNav.id)}
                  className="rounded-lg p-1.5 text-slate-600 transition hover:bg-white hover:text-slate-900 disabled:opacity-35 dark:text-slate-300 dark:hover:bg-slate-800"
                  title={nextNav ? `Berikutnya: ${nextNav.label}` : 'Halaman terakhir'}
                  aria-label="Bagian berikutnya"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => setPrintMode(true)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-800 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-900"
                title="Buka tampilan ramah cetak / Export PDF"
              >
                <Printer className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Print / PDF</span>
              </button>

              <button
                type="button"
                onClick={() => setIsDark((prev) => !prev)}
                className="inline-flex items-center justify-center rounded-xl border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-900"
                aria-label="Ubah tema terang atau gelap"
              >
                {isDark ? (
                  <Sun className="h-4 w-4 text-amber-400" />
                ) : (
                  <Moon className="h-4 w-4 text-slate-600" />
                )}
              </button>
            </div>
          </div>
        </header>

        {/* Active Section Body */}
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {activeSection === 'overview' && (
            <OverviewSection onNavigate={handleSelectSection} />
          )}
          {activeSection === 'business' && (
            <BusinessSection onOpenDetail={setDetailPayload} />
          )}
          {activeSection === 'data' && (
            <DataSection onOpenDetail={setDetailPayload} />
          )}
          {activeSection === 'application' && (
            <ApplicationSection onOpenDetail={setDetailPayload} />
          )}
          {activeSection === 'technology' && (
            <TechnologySection onOpenDetail={setDetailPayload} />
          )}
          {activeSection === 'gap-roadmap' && (
            <GapRoadmapSection onOpenDetail={setDetailPayload} />
          )}
          {activeSection === 'references' && <ReferencesSection />}

          {/* Bottom Prev / Next Presentation Navigation */}
          <nav
            aria-label="Navigasi antar bagian"
            className="no-print mt-12 flex flex-col gap-3 border-t border-slate-200/80 pt-6 dark:border-slate-800 sm:flex-row sm:items-center sm:justify-between"
          >
            {prevNav ? (
              <button
                type="button"
                onClick={() => handleSelectSection(prevNav.id)}
                className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-left transition hover:border-blue-300 hover:shadow-xs dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-blue-500/40"
              >
                <ChevronLeft className="h-4 w-4 text-slate-400 transition-transform group-hover:-translate-x-0.5 group-hover:text-blue-600" />
                <div>
                  <div className="text-[11px] font-medium text-slate-400">Sebelumnya</div>
                  <div className="text-xs font-bold text-slate-800 dark:text-slate-100 sm:text-sm">
                    {prevNav.label}
                  </div>
                </div>
              </button>
            ) : (
              <div />
            )}

            {nextNav && (
              <button
                type="button"
                onClick={() => handleSelectSection(nextNav.id)}
                className="group flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-right transition hover:border-blue-300 hover:shadow-xs dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-blue-500/40 sm:justify-end"
              >
                <div>
                  <div className="text-[11px] font-medium text-slate-400">Berikutnya</div>
                  <div className="text-xs font-bold text-slate-800 dark:text-slate-100 sm:text-sm">
                    {nextNav.label}
                  </div>
                </div>
                <ChevronRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-blue-600" />
              </button>
            )}
          </nav>
        </main>

        {/* Subtle Footer */}
        <footer className="no-print border-t border-slate-200/80 bg-white/60 px-4 py-4 text-center text-[11px] text-slate-500 dark:border-slate-800/80 dark:bg-slate-950/60 dark:text-slate-400">
          Portal Enterprise Architecture — Pemerintah Kota Samarinda (Provinsi Kalimantan Timur) • Kerangka TOGAF ADM &amp; SPBE (Perpres 95/2018)
        </footer>
      </div>

      {/* Interactive Detail Slide-Over Drawer */}
      <DetailDrawer detail={detailPayload} onClose={() => setDetailPayload(null)} />
    </div>
  );
}
