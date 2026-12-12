import { useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { SUBJECTS } from '../data/subjects.js';
import { useLabToLaptopStore } from '../store/useLabToLaptopStore';

const LEVELS = [
  { id: 'all', en: 'All levels', hi: 'सभी स्तर' },
  { id: 'beginner', en: 'Beginner', hi: 'शुरुआती' },
  { id: 'intermediate', en: 'Intermediate', hi: 'मध्यम' },
  { id: 'advanced', en: 'Advanced', hi: 'उन्नत' },
];

const MODES = [
  { id: 'all', en: 'All types', hi: 'सभी प्रकार' },
  { id: 'simulation', en: 'Simulation', hi: 'सिमुलेशन' },
  { id: 'visualizer', en: 'Visualizer', hi: 'विज़ुअलाइज़र' },
  { id: 'practice', en: 'Code / Query / Lab practice', hi: 'कोड / क्वेरी / लैब अभ्यास' },
];

export default function CatalogSearchFilters({
  resultCount,
  totalCount,
  onSubjectChange,
  onSubmit,
  onClearFilters,
}) {
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const {
    activeSubject,
    catalogSearch,
    catalogSubjectFilter,
    catalogSearchAcrossSubjects,
    catalogLevelFilter,
    catalogModeFilter,
    setCatalogSearch,
    setCatalogSubjectFilter,
    setCatalogSearchAcrossSubjects,
    setCatalogLevelFilter,
    setCatalogModeFilter,
    clearCatalogFilters,
    language,
  } = useLabToLaptopStore();
  const isEnglish = language === 'en';
  const hasFilters =
    catalogSearch ||
    catalogSubjectFilter !== 'all' ||
    !catalogSearchAcrossSubjects ||
    catalogLevelFilter !== 'all' ||
    catalogModeFilter !== 'all';
  const handleClearFilters = () => {
    clearCatalogFilters();
    onClearFilters?.();
  };
  const selectClass =
    'min-w-0 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-200 outline-none focus:border-cyan-400/60';
  const scopedSubject = SUBJECTS.find((subject) => subject.id === activeSubject);

  return (
    <div className="space-y-2.5 rounded-2xl border border-slate-800 bg-slate-950/60 p-3 sm:p-4">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-2 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <form
          role="search"
          onSubmit={(event) => {
            event.preventDefault();
            onSubmit?.();
          }}
          className="col-start-1 flex min-w-0 gap-2"
        >
          <label className="relative min-w-0 flex-1">
            <span className="sr-only">
              {isEnglish ? 'Search all learning topics' : 'सभी अध्ययन विषय खोजें'}
            </span>
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
            <input
              type="search"
              value={catalogSearch}
              onChange={(event) => setCatalogSearch(event.target.value)}
              placeholder={
                isEnglish
                  ? 'Search subjects, topics, keywords…'
                  : 'विषय, टॉपिक, कीवर्ड खोजें…'
              }
              className="w-full min-w-0 rounded-lg border border-slate-700 bg-slate-900 py-2.5 pl-9 pr-9 text-sm text-slate-100 outline-none placeholder:text-slate-500 focus:border-cyan-400/60"
            />
            {catalogSearch && (
              <button
                type="button"
                onClick={() => setCatalogSearch('')}
                aria-label={isEnglish ? 'Clear search' : 'खोज साफ़ करें'}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </label>
          <button
            type="submit"
            aria-label={isEnglish ? 'Search' : 'खोजें'}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-cyan-500/15 px-2 py-2 text-xs font-bold text-cyan-200 transition hover:bg-cyan-500/25 md:px-3"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden md:inline">
              {isEnglish ? 'Search' : 'खोजें'}
            </span>
          </button>
        </form>

        <button
          type="button"
          aria-expanded={mobileFiltersOpen}
          aria-controls="catalog-filter-drawer"
          onClick={() => setMobileFiltersOpen((open) => !open)}
          className="col-start-2 inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-2 text-xs font-bold text-slate-200 transition hover:border-cyan-400/50 hover:text-cyan-200 md:hidden"
        >
          <SlidersHorizontal className="h-3.5 w-3.5" />
          {isEnglish ? 'Filters' : 'फ़िल्टर'}
        </button>

        <div
          id="catalog-filter-drawer"
          className={`${mobileFiltersOpen ? 'contents' : 'hidden'} md:contents`}
        >
          <select
            aria-label={isEnglish ? 'Subject or domain filter' : 'विषय या डोमेन फ़िल्टर'}
            value={catalogSubjectFilter}
            onChange={(event) => {
              const subjectId = event.target.value;
              setCatalogSubjectFilter(subjectId);
              onSubjectChange(subjectId);
            }}
            className={`${selectClass} col-span-full md:col-auto`}
          >
            <option value="all">{isEnglish ? 'All subjects' : 'सभी विषय'}</option>
            {SUBJECTS.map((subject) => (
              <option key={subject.id} value={subject.id}>
                {subject.title[language]}
              </option>
            ))}
          </select>

          <div className="col-span-full grid gap-2 md:grid-cols-2 lg:grid-cols-[1fr_1fr_auto_auto]">
            <select
              aria-label={isEnglish ? 'Level or track filter' : 'स्तर या ट्रैक फ़िल्टर'}
              value={catalogLevelFilter}
              onChange={(event) => setCatalogLevelFilter(event.target.value)}
              className={selectClass}
            >
              {LEVELS.map((level) => (
                <option key={level.id} value={level.id}>
                  {level[language]}
                </option>
              ))}
            </select>

            <select
              aria-label={isEnglish ? 'Interactive type filter' : 'इंटरैक्टिव प्रकार फ़िल्टर'}
              value={catalogModeFilter}
              onChange={(event) => setCatalogModeFilter(event.target.value)}
              className={selectClass}
            >
              {MODES.map((mode) => (
                <option key={mode.id} value={mode.id}>
                  {mode[language]}
                </option>
              ))}
            </select>

            <label className="inline-flex min-h-9 items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/70 px-3 text-xs text-slate-300">
              <input
                type="checkbox"
                checked={catalogSearchAcrossSubjects}
                onChange={(event) => setCatalogSearchAcrossSubjects(event.target.checked)}
                className="accent-cyan-400"
              />
              <span>
                {isEnglish ? 'Search all subjects' : 'सभी विषयों में खोजें'}
                {!catalogSearchAcrossSubjects && catalogSubjectFilter === 'all' && (
                  <span className="ml-1 text-slate-500">
                    ({scopedSubject?.title[language] ||
                      (isEnglish ? 'choose a subject' : 'विषय चुनें')})
                  </span>
                )}
              </span>
            </label>

            <div className="flex items-center justify-between gap-2 lg:justify-end">
              <p
                aria-live="polite"
                className="whitespace-nowrap text-xs font-semibold text-cyan-200"
              >
                {resultCount} / {totalCount}{' '}
                {isEnglish ? 'results' : 'परिणाम'}
              </p>
              {hasFilters && (
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg px-2.5 py-2 text-xs font-bold text-slate-400 transition hover:bg-slate-800 hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                  {isEnglish ? 'Clear filters' : 'फ़िल्टर साफ़ करें'}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
