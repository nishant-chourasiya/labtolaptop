import { useEffect, useRef, useState } from 'react';
import {
  HeartPulse,
  Zap,
  Droplets,
  Wind,
  FlaskConical,
  Orbit,
  TrendingUp,
  Sun,
  GitFork,
  Dna,
  FileCode2,
  ToggleRight,
  RefreshCw,
  Dumbbell,
  Filter,
  Code2,
  CheckCircle2,
  Circle,
  X,
  ArrowRight,
  Search,
  Server,
  Database,
  Workflow,
  ChevronDown,
  ChevronRight,
} from 'lucide-react';
import { CURRICULUM, CURRICULUM_BY_SUBJECT, CURRICULUM_TIERS } from '../../data/curriculum.js';
import { SUBJECTS, SUBJECT_MAP } from '../../data/subjects.js';
import {
  filterCatalogTopics,
  getTopicRelevanceScore,
} from '../../data/catalogFilters.js';
import { UI_STRINGS } from '../../data/uiStrings';
import { useLabToLaptopStore } from '../../store/useLabToLaptopStore';

const ICONS = {
  HeartPulse,
  Zap,
  Droplets,
  Wind,
  FlaskConical,
  Orbit,
  TrendingUp,
  Sun,
  GitFork,
  Dna,
  FileCode2,
  ToggleRight,
  RefreshCw,
  Dumbbell,
  Filter,
  Code2,
  Server,
  Database,
  Workflow,
};

const ACCENT_STYLES = {
  coral: 'text-rose-400 bg-rose-500/10 border-rose-500/30',
  cyan: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30',
  emerald: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
  amber: 'text-amber-400 bg-amber-500/10 border-amber-500/30',
  violet: 'text-violet-400 bg-violet-500/10 border-violet-500/30',
  rose: 'text-rose-400 bg-rose-500/10 border-rose-500/30',
};

export default function Sidebar() {
  const {
    activeModule,
    setActiveModule,
    activeSubject,
    setActiveSubject,
    completedModules,
    language,
    sidebarOpen,
    setSidebarOpen,
    catalogSearch,
    catalogSubjectFilter,
    catalogSearchAcrossSubjects,
    catalogLevelFilter,
    catalogModeFilter,
    setCatalogSearch,
    setCatalogSubjectFilter,
    setCatalogSearchAcrossSubjects,
    clearCatalogFilters,
  } = useLabToLaptopStore();

  const [collapsedSubjects, setCollapsedSubjects] = useState({});
  const topicListRef = useRef(null);
  const t = UI_STRINGS[language];
  const activeTopics =
    activeSubject === 'all'
      ? CURRICULUM
      : CURRICULUM_BY_SUBJECT[activeSubject] || [];
  const completedCount = activeTopics.filter((topic) =>
    completedModules.includes(topic.id)
  ).length;
  const progressPct = activeTopics.length
    ? Math.round((completedCount / activeTopics.length) * 100)
    : 0;
  const nextUpTopic = activeTopics.find(
    (topic) => !completedModules.includes(topic.id)
  );
  const filteredTopics = filterCatalogTopics({
    topics: CURRICULUM,
    query: catalogSearch,
    subjectFilter: catalogSubjectFilter,
    searchAcrossSubjects: catalogSearchAcrossSubjects,
    activeSubject,
    levelFilter: catalogLevelFilter,
    modeFilter: catalogModeFilter,
  });
  const visibleSubjects = SUBJECTS.map((subject) => ({
    subject,
    topics: filteredTopics.filter((topic) => topic.subjectId === subject.id),
  }))
    .filter((group) => group.topics.length > 0)
    .sort((first, second) => {
      if (!catalogSearch.trim()) return 0;
      const firstScore = Math.max(
        ...first.topics.map((topic) => getTopicRelevanceScore(topic, catalogSearch))
      );
      const secondScore = Math.max(
        ...second.topics.map((topic) => getTopicRelevanceScore(topic, catalogSearch))
      );
      return secondScore - firstScore;
    });
  const tierGroups = CURRICULUM_TIERS.map((tier) => ({
    ...tier,
    badgeColor:
      tier.id === 'basic'
        ? 'text-emerald-300 bg-emerald-500/10 border-emerald-500/30'
        : tier.id === 'intermediate'
          ? 'text-cyan-300 bg-cyan-500/10 border-cyan-500/30'
          : 'text-rose-300 bg-rose-500/10 border-rose-500/30',
  }));
  const hasActiveFilters =
    catalogSearch ||
    catalogSubjectFilter !== 'all' ||
    !catalogSearchAcrossSubjects ||
    catalogLevelFilter !== 'all' ||
    catalogModeFilter !== 'all';

  useEffect(() => {
    if (topicListRef.current) topicListRef.current.scrollTop = 0;
    if (catalogSearch.trim()) setCollapsedSubjects({});
  }, [
    catalogSearch,
    catalogSubjectFilter,
    catalogSearchAcrossSubjects,
    catalogLevelFilter,
    catalogModeFilter,
  ]);

  const handleSubjectChange = (event) => {
    const subjectId = event.target.value;
    setCatalogSubjectFilter(subjectId);
    setActiveSubject(subjectId);
    if (subjectId === 'all') setCatalogSearchAcrossSubjects(true);
    if (window.innerWidth < 1024) {
      setSidebarOpen(false);
    }
  };

  const handleSelect = (topic) => {
    setActiveSubject(topic.subjectId);
    setActiveModule(topic.id);
    setCatalogSubjectFilter(topic.subjectId);
    if (window.innerWidth < 1024) {
      setSidebarOpen(false);
    }
  };

  return (
    <>
      {sidebarOpen && (
        <div
          className="absolute inset-0 z-30 bg-black/60 backdrop-blur-xs lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside className={`${sidebarOpen ? 'flex' : 'hidden lg:flex'} absolute lg:static inset-y-0 left-0 z-40 w-80 max-w-[calc(100vw-1rem)] shrink-0 min-h-0 border-r border-[#1E293B] bg-[#0D1526] flex-col pt-4 pb-5 px-3 overflow-hidden`}>
        <div className="flex items-center justify-between px-2 mb-3">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">
            {catalogSubjectFilter === 'all'
              ? language === 'en'
                ? `All Subjects · ${t.modulesTitle}`
                : `सभी विषय · ${t.modulesTitle}`
              : `${SUBJECT_MAP[catalogSubjectFilter]?.title[language]} · ${t.modulesTitle}`}
          </h2>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden rounded-md p-1 text-slate-400 hover:text-white"
            aria-label="Close Sidebar"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mx-1.5 mb-3">
          <label
            htmlFor="sidebar-subject"
            className="mb-1.5 block text-[10px] font-bold uppercase tracking-wider text-slate-400"
          >
            {t.sidebarSubjectLabel}
          </label>
          <select
            id="sidebar-subject"
            value={catalogSubjectFilter}
            onChange={handleSubjectChange}
            className="w-full min-w-0 rounded-lg border border-[#1E293B] bg-[#111827] px-2.5 py-2 text-xs font-semibold text-slate-200 outline-none focus:border-cyan-500/60"
          >
            <option value="all">{language === 'en' ? 'All Subjects' : 'सभी विषय'}</option>
            {SUBJECTS.map((subject) => (
              <option key={subject.id} value={subject.id}>
                {subject.title[language]}
              </option>
            ))}
          </select>
        </div>

        {/* Overall Progress Bar */}
        <div className="mx-1.5 mb-4 rounded-xl border border-[#1E293B] bg-[#111827] p-3">
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="font-medium text-slate-300">{t.completed}</span>
            <span className="font-mono font-bold text-emerald-400">
              {completedCount}/{activeTopics.length} ({progressPct}%)
            </span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        <div role="search" className="relative mx-1.5 mb-2">
          <label htmlFor="sidebar-topic-search" className="sr-only">
            {t.searchTopicsLabel}
          </label>
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
          <input
            id="sidebar-topic-search"
            type="search"
            value={catalogSearch}
            onChange={(event) => setCatalogSearch(event.target.value)}
            placeholder={t.searchTopicsPlaceholder}
            className="w-full min-w-0 rounded-lg border border-[#1E293B] bg-[#111827] py-2 pl-8 pr-9 text-xs text-slate-200 outline-none placeholder:text-slate-500 focus:border-cyan-500/60"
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
        </div>
        <div className="mx-1.5 mb-3 flex items-center justify-between gap-2 text-[10px]">
          <span className="text-slate-500">
            {filteredTopics.length} {language === 'en' ? 'matching topics' : 'मिलते विषय'}
          </span>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearCatalogFilters}
              className="font-semibold text-cyan-300 hover:text-cyan-100"
            >
              {language === 'en' ? 'Clear filters' : 'फ़िल्टर साफ़ करें'}
            </button>
          )}
        </div>

        {hasActiveFilters && (
          <div className="mx-1.5 mb-3 rounded-lg border border-cyan-500/20 bg-cyan-500/5 p-2">
            <p className="mb-1 text-[9px] font-bold uppercase tracking-wider text-cyan-200">
              {language === 'en' ? 'Synced filters' : 'सिंक किए गए फ़िल्टर'}
            </p>
            <div className="flex flex-wrap gap-1">
              {catalogSearch && (
                <span className="max-w-full break-words rounded-full bg-slate-900 px-2 py-1 text-[9px] text-slate-300">
                  {language === 'en' ? 'Search:' : 'खोज:'} {catalogSearch}
                </span>
              )}
              {catalogSubjectFilter !== 'all' && SUBJECT_MAP[catalogSubjectFilter] && (
                <span className="rounded-full bg-slate-900 px-2 py-1 text-[9px] text-slate-300">
                  {SUBJECT_MAP[catalogSubjectFilter].title[language]}
                </span>
              )}
              {catalogLevelFilter !== 'all' && (
                <span className="rounded-full bg-slate-900 px-2 py-1 text-[9px] text-slate-300">
                  {catalogLevelFilter === 'beginner'
                    ? language === 'en'
                      ? 'Beginner'
                      : 'शुरुआती'
                    : catalogLevelFilter === 'intermediate'
                      ? language === 'en'
                        ? 'Intermediate'
                        : 'मध्यम'
                      : language === 'en'
                        ? 'Advanced'
                        : 'उन्नत'}
                </span>
              )}
              {catalogModeFilter !== 'all' && (
                <span className="rounded-full bg-slate-900 px-2 py-1 text-[9px] text-slate-300">
                  {catalogModeFilter === 'simulation'
                    ? language === 'en'
                      ? 'Simulation'
                      : 'सिमुलेशन'
                    : catalogModeFilter === 'visualizer'
                      ? language === 'en'
                        ? 'Visualizer'
                        : 'विज़ुअलाइज़र'
                      : language === 'en'
                        ? 'Practice'
                        : 'अभ्यास'}
                </span>
              )}
              {!catalogSearchAcrossSubjects && catalogSubjectFilter === 'all' && (
                <span className="rounded-full bg-slate-900 px-2 py-1 text-[9px] text-slate-300">
                  {language === 'en' ? 'Current subject' : 'वर्तमान विषय'}
                </span>
              )}
            </div>
          </div>
        )}

        {/* Tiered Topic List (1. Basic -> 2. Intermediate -> 3. Advance) */}
        <nav
          ref={topicListRef}
          aria-label={language === 'en' ? 'Filtered curriculum topics' : 'फ़िल्टर किए गए पाठ्यक्रम विषय'}
          className="space-y-5 flex-1 min-h-0 overflow-y-auto overflow-x-hidden"
        >
          {filteredTopics.length === 0 ? (
            <p className="mx-1.5 rounded-xl border border-dashed border-slate-700 p-3 text-xs leading-relaxed text-slate-400">
              {t.noTopicMatches}
              {catalogSearch ? ` “${catalogSearch.trim()}”` : ''}
            </p>
          ) : visibleSubjects.map(({ subject, topics: subjectTopics }) => {
            const subjectNextUp = subjectTopics.find(
              (topic) => !completedModules.includes(topic.id)
            );
            const isCollapsed = collapsedSubjects[subject.id] || false;
            return (
            <section key={subject.id} className="space-y-3">
              <button
                type="button"
                aria-expanded={!isCollapsed}
                onClick={() =>
                  setCollapsedSubjects((current) => ({
                    ...current,
                    [subject.id]: !current[subject.id],
                  }))
                }
                className="flex w-full items-center justify-between gap-2 rounded-lg px-1.5 py-1 text-left text-[11px] font-bold uppercase tracking-wider text-slate-300 transition hover:bg-slate-800/60 hover:text-white"
              >
                <span className="flex min-w-0 items-center gap-1.5">
                  {isCollapsed ? (
                    <ChevronRight className="h-3.5 w-3.5 shrink-0" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5 shrink-0" />
                  )}
                  <span className="min-w-0 break-words">{subject.title[language]}</span>
                </span>
                <span className="shrink-0 rounded-full bg-slate-800 px-2 py-0.5 text-[9px] text-slate-400">
                  {CURRICULUM_BY_SUBJECT[subject.id]?.length || 0}{' '}
                  {language === 'en' ? 'modules' : 'मॉड्यूल'}
                </span>
              </button>
              {!isCollapsed && (
              <div className="space-y-3">
              {(catalogSearch.trim()
                ? [...tierGroups].sort((first, second) => {
                    const firstTopics = subjectTopics.filter(
                      (topic) => topic.tier === first.id
                    );
                    const secondTopics = subjectTopics.filter(
                      (topic) => topic.tier === second.id
                    );
                    const firstScore = Math.max(
                      0,
                      ...firstTopics.map((topic) =>
                        getTopicRelevanceScore(topic, catalogSearch)
                      )
                    );
                    const secondScore = Math.max(
                      0,
                      ...secondTopics.map((topic) =>
                        getTopicRelevanceScore(topic, catalogSearch)
                      )
                    );
                    return secondScore - firstScore;
                  })
                : tierGroups
              ).map((tier) => {
            const tierTopics = subjectTopics.filter((item) => item.tier === tier.id);
            if (!tierTopics.length) return null;
            const tierTitle =
              subject.id === 'web-development'
                ? {
                    basic: { en: 'Beginner', hi: 'शुरुआती' },
                    intermediate: { en: 'Intermediate', hi: 'मध्यम' },
                    advance: { en: 'Advanced', hi: 'उन्नत' },
                  }[tier.id][language]
                : tier.title[language];
            return (
              <div key={`${subject.id}-${tier.id}`} className="space-y-2">
                <div className="px-1.5">
                  <span
                    className={`inline-block rounded-md border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${tier.badgeColor}`}
                  >
                    {tierTitle}
                  </span>
                </div>

                <div className="space-y-1.5">
                  {tierTopics.map((topic) => {
                    const Icon = ICONS[topic.iconName] || HeartPulse;
                    const isActive = activeModule === topic.id;
                    const isDone = completedModules.includes(topic.id);
                    const isNextUp =
                      catalogSubjectFilter === 'all'
                        ? subjectNextUp?.id === topic.id
                        : nextUpTopic?.id === topic.id;

                    return (
                      <button
                        key={topic.id}
                        type="button"
                        onClick={() => handleSelect(topic)}
                        className={`w-full shrink-0 text-left rounded-xl border p-2.5 transition group ${isActive
                            ? 'border-cyan-500/60 bg-cyan-500/10 shadow-[0_0_20px_rgba(6,182,212,0.12)]'
                            : 'border-[#1E293B] bg-[#111827]/70 hover:border-slate-600 hover:bg-[#162033]'
                          }`}
                      >
                        <div className="flex items-start gap-2.5">
                          <div
                            className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border ${ACCENT_STYLES[topic.accent] || ACCENT_STYLES.cyan
                              }`}
                          >
                            <Icon className="h-3.5 w-3.5" />
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-1">
                              <span className="min-w-0 break-words text-[10px] font-bold uppercase tracking-wider text-slate-400">
                                {topic.order}. {topic.category?.[language] || subject.title[language]}
                              </span>
                              {isDone ? (
                                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                              ) : (
                                <Circle
                                  className={`h-3.5 w-3.5 shrink-0 ${isActive
                                      ? 'fill-cyan-600 text-white'
                                      : 'text-slate-600 group-hover:text-slate-400'
                                    }`}
                                />)}
                            </div>

                            <p
                              className={`mt-0.5 break-words text-xs font-semibold leading-snug ${isActive ? 'text-white' : 'text-slate-200'
                                }`}
                            >
                              {topic.title[language]}
                            </p>

                            {isNextUp && (
                              <span className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-amber-500/15 border border-amber-500/35 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-amber-300">
                                <ArrowRight className="h-2.5 w-2.5" />
                                {t.nextUp}
                              </span>
                            )}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
              })}
              </div>
              )}
            </section>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
