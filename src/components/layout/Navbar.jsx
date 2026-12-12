import {
  Dna,
  Home,
  Play,
  Pause,
  RotateCcw,
  Languages,
  CheckCircle2,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  X,
} from 'lucide-react';
import { useLabToLaptopStore } from '../../store/useLabToLaptopStore';
import { UI_STRINGS } from '../../data/uiStrings';
import { CURRICULUM, CURRICULUM_BY_SUBJECT } from '../../data/curriculum.js';

const SPEEDS = [0.5, 1, 2];

export default function Navbar({ onGoHome, hasSimulation = true }) {
  const {
    isPlaying,
    togglePlay,
    speed,
    setSpeed,
    resetCurrentModule,
    language,
    toggleLanguage,
    completedModules,
    activeSubject,
    sidebarOpen,
    toggleSidebar,
    catalogSearch,
    setCatalogSearch,
    catalogSearchAcrossSubjects,
    setCatalogSearchAcrossSubjects,
    setCatalogSubjectFilter,
    setSidebarOpen,
  } = useLabToLaptopStore();

  const t = UI_STRINGS[language];
  const subjectTopics =
    activeSubject === 'all'
      ? CURRICULUM
      : CURRICULUM_BY_SUBJECT[activeSubject] || [];
  const completedCount = subjectTopics.filter((topic) =>
    completedModules.includes(topic.id)
  ).length;

  return (
    <header className="shrink-0 z-40 border-b border-[#1E293B] bg-[#0B1120]/95 backdrop-blur-md">
      <div className="flex flex-wrap items-center justify-between gap-3 px-3 py-2.5 sm:px-5">
        {/* Left: Sidebar Toggle + Logo */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleSidebar}
            className="inline-flex items-center justify-center rounded-lg border border-[#1E293B] bg-[#111827] p-2 text-slate-300 transition hover:border-cyan-500/50 hover:text-cyan-300 lg:hidden"
            title="Toggle Sidebar"
            aria-label="Toggle Sidebar"
          >
            {sidebarOpen ? <PanelLeftClose className="h-4 w-4" /> : <PanelLeftOpen className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={onGoHome}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#1E293B] bg-[#111827] px-2.5 py-2 text-xs font-semibold text-slate-300 transition hover:border-cyan-500/50 hover:text-cyan-300"
            aria-label={t.home}
            title={t.home}
          >
            <Home className="h-4 w-4" />
            <span className="hidden sm:inline">{t.home}</span>
          </button>

          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/20 to-emerald-500/20 border border-cyan-500/40 shadow-[0_0_16px_rgba(6,182,212,0.22)]">
              <Dna className="h-5 w-5 text-cyan-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-base sm:text-lg font-extrabold tracking-tight text-white">
                  {t.appName}
                </span>
                <span className="hidden md:inline-block rounded-full bg-cyan-500/10 border border-cyan-500/30 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-cyan-300">
                  NEET / Med
                </span>
              </div>
              <p className="hidden sm:block text-[11px] text-slate-400 leading-none mt-0.5">
                {t.appTagline}
              </p>
            </div>
          </div>
        </div>

        <form
          role="search"
          onSubmit={(event) => {
            event.preventDefault();
            setSidebarOpen(true);
          }}
          className="order-3 flex w-full min-w-0 gap-2 sm:order-none sm:w-auto sm:max-w-md sm:flex-1"
        >
          <label className="relative min-w-0 flex-1">
            <span className="sr-only">{t.searchTopicsLabel}</span>
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
            <input
              type="search"
              value={catalogSearch}
              onChange={(event) => setCatalogSearch(event.target.value)}
              placeholder={t.searchTopicsPlaceholder}
              className="w-full min-w-0 rounded-lg border border-[#1E293B] bg-[#111827] py-2 pl-8 pr-8 text-xs text-slate-200 outline-none placeholder:text-slate-500 focus:border-cyan-500/60"
            />
            {catalogSearch && (
              <button
                type="button"
                onClick={() => setCatalogSearch('')}
                className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
                aria-label={t.clearSearch}
                title={t.clearSearch}
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </label>
          <button
            type="submit"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-cyan-500/15 px-3 py-2 text-xs font-bold text-cyan-200 transition hover:bg-cyan-500/25"
          >
            <Search className="h-3.5 w-3.5" />
            {language === 'en' ? 'Search' : 'खोजें'}
          </button>
          <label
            title={language === 'en' ? 'Search across all subjects' : 'सभी विषयों में खोजें'}
            className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[#1E293B] bg-[#111827] px-2 text-[10px] font-semibold text-slate-300"
          >
            <input
              type="checkbox"
              checked={catalogSearchAcrossSubjects}
              onChange={(event) => {
                setCatalogSearchAcrossSubjects(event.target.checked);
                setCatalogSubjectFilter('all');
              }}
              className="accent-cyan-400"
              aria-label={language === 'en' ? 'Search all subjects' : 'सभी विषयों में खोजें'}
            />
            <span>{language === 'en' ? 'Global' : 'सभी'}</span>
          </label>
        </form>

        {/* Center/Right: Simulation Controls + Language + Progress */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
          {hasSimulation && (
            <>
              <button
                type="button"
                onClick={togglePlay}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition border ${
                  isPlaying
                    ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/25'
                    : 'bg-amber-500/15 border-amber-500/40 text-amber-300 hover:bg-amber-500/25'
                }`}
              >
                {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                <span>{isPlaying ? t.pause : t.play}</span>
              </button>

              <div className="inline-flex items-center rounded-lg border border-[#1E293B] bg-[#111827] p-0.5">
                <span className="hidden lg:inline px-2 text-[11px] font-medium text-slate-400">
                  {t.speed}:
                </span>
                {SPEEDS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSpeed(s)}
                    className={`rounded-md px-2 py-1 text-xs font-mono font-semibold transition ${
                      speed === s
                        ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                        : 'text-slate-400 hover:text-slate-200 border border-transparent'
                    }`}
                  >
                    {s}x
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={resetCurrentModule}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#1E293B] bg-[#111827] px-2.5 py-1.5 text-xs font-semibold text-slate-300 hover:border-rose-500/50 hover:text-rose-300 transition"
                title={t.reset}
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{t.reset}</span>
              </button>
            </>
          )}

          <button
            type="button"
            onClick={toggleLanguage}
            className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-500/35 bg-cyan-500/10 px-2.5 py-1.5 text-xs font-bold text-cyan-300 hover:bg-cyan-500/20 transition"
          >
            <Languages className="h-3.5 w-3.5" />
            <span>{language === 'en' ? 'EN → हिंदी' : 'हिंदी → EN'}</span>
          </button>

          <div className="inline-flex items-center gap-1.5 rounded-lg border border-[#1E293B] bg-[#111827] px-2.5 py-1.5 text-xs font-semibold text-slate-200">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
            <span>
              {t.completed}:{' '}
              <span className="font-mono text-emerald-400">{completedCount}</span> /{' '}
              {subjectTopics.length}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
