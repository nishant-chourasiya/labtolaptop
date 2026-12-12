import { useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  Code2,
  Dna,
  FlaskConical,
  Languages,
  Sparkles,
  X,
} from 'lucide-react';
import { SUBJECTS } from '../data/subjects.js';
import { filterCatalogTopics } from '../data/catalogFilters.js';
import { CURRICULUM, CURRICULUM_BY_SUBJECT } from '../data/curriculum.js';
import { useLabToLaptopStore } from '../store/useLabToLaptopStore';
import CatalogSearchFilters from './CatalogSearchFilters.jsx';
import SubjectSection from './SubjectSection.jsx';
import TopicCard from './TopicCard.jsx';
import SubjectSwitcher from './SubjectSwitcher.jsx';
import InteractiveShowcase from './InteractiveShowcase.jsx';
import GuidedLearningPaths from './GuidedLearningPaths.jsx';
import AIMentorSection from './AIMentorSection.jsx';
import CertificationsSection from './CertificationsSection.jsx';
import ProgressSection from './ProgressSection.jsx';
import RealProjectsSection from './RealProjectsSection.jsx';

const SUBJECT_ICONS = {
  biology: Dna,
  chemistry: FlaskConical,
  'computer-science': Code2,
  'web-development': Code2,
};

export default function LandingPage({ onLaunchLab, onLaunchTopic }) {
  const [activeSubject, setActiveSubject] = useState('all');
  const topicsRef = useRef(null);
  const language = useLabToLaptopStore((state) => state.language);
  const setLanguage = useLabToLaptopStore((state) => state.setLanguage);
  const setStoreActiveSubject = useLabToLaptopStore((state) => state.setActiveSubject);
  const setCatalogSubjectFilter = useLabToLaptopStore(
    (state) => state.setCatalogSubjectFilter
  );
  const clearCatalogFilters = useLabToLaptopStore((state) => state.clearCatalogFilters);
  const catalogSearch = useLabToLaptopStore((state) => state.catalogSearch);
  const catalogSubjectFilter = useLabToLaptopStore(
    (state) => state.catalogSubjectFilter
  );
  const catalogSearchAcrossSubjects = useLabToLaptopStore(
    (state) => state.catalogSearchAcrossSubjects
  );
  const catalogLevelFilter = useLabToLaptopStore(
    (state) => state.catalogLevelFilter
  );
  const catalogModeFilter = useLabToLaptopStore((state) => state.catalogModeFilter);
  const storeActiveSubject = useLabToLaptopStore((state) => state.activeSubject);
  const visibleTopics = filterCatalogTopics({
    topics: CURRICULUM,
    query: catalogSearch,
    subjectFilter: catalogSubjectFilter,
    searchAcrossSubjects: catalogSearchAcrossSubjects,
    activeSubject: storeActiveSubject,
    levelFilter: catalogLevelFilter,
    modeFilter: catalogModeFilter,
  });
  const visibleSubjects = SUBJECTS.filter((subject) =>
    visibleTopics.some((topic) => topic.subjectId === subject.id)
  );
  const topicCount = Object.values(CURRICULUM_BY_SUBJECT).reduce(
    (total, subjectTopics) => total + subjectTopics.length,
    0
  );
  const selectSubject = (subjectId) => {
    setActiveSubject(subjectId);
    setCatalogSubjectFilter(subjectId);
    setStoreActiveSubject(subjectId);
  };
  const clearAllFilters = () => {
    clearCatalogFilters();
    setActiveSubject('all');
    setStoreActiveSubject('all');
  };
  const hasActiveSearchOrFilter = Boolean(
    catalogSearch.trim() ||
    catalogSubjectFilter !== 'all' ||
    !catalogSearchAcrossSubjects ||
    catalogLevelFilter !== 'all' ||
    catalogModeFilter !== 'all'
  );
  const activeFilterLabels = [];
  if (catalogSubjectFilter !== 'all') {
    const subject = SUBJECTS.find((item) => item.id === catalogSubjectFilter);
    if (subject) activeFilterLabels.push(subject.title[language]);
  } else if (!catalogSearchAcrossSubjects) {
    const subject = SUBJECTS.find((item) => item.id === storeActiveSubject);
    activeFilterLabels.push(
      subject
        ? language === 'en'
          ? `Scoped to ${subject.title[language]}`
          : `${subject.title[language]} तक सीमित`
        : language === 'en'
          ? 'Choose a subject to narrow search'
          : 'खोज सीमित करने के लिए विषय चुनें'
    );
  }
  if (catalogLevelFilter !== 'all') {
    const levelLabels = {
      beginner: { en: 'Beginner', hi: 'शुरुआती' },
      intermediate: { en: 'Intermediate', hi: 'मध्यम' },
      advanced: { en: 'Advanced', hi: 'उन्नत' },
    };
    activeFilterLabels.push(levelLabels[catalogLevelFilter]?.[language] || catalogLevelFilter);
  }
  if (catalogModeFilter !== 'all') {
    const modeLabels = {
      simulation: { en: 'Simulation', hi: 'सिमुलेशन' },
      visualizer: { en: 'Visualizer', hi: 'विज़ुअलाइज़र' },
      practice: { en: 'Code / Query / Lab practice', hi: 'कोड / क्वेरी / लैब अभ्यास' },
    };
    activeFilterLabels.push(modeLabels[catalogModeFilter]?.[language] || catalogModeFilter);
  }

  const copy =
    language === 'en'
      ? {
          eyebrow: 'INTERACTIVE LEARNING, BUILT AROUND YOU',
          headline: 'Learn by Building, Not by Watching',
          subheadline:
            'Explore Biology and Chemistry simulations, Computer Science visualizers, and Web Development labs through interactive 2D/3D models, live controls, guided paths, and self-check practice.',
          launch: 'Launch Interactive Lab',
          explore: 'Explore Subjects',
          topicsEyebrow: 'A clear path from foundations to advanced ideas',
          topicsTitle: 'Explore topics by subject and tier',
          topicsDescription:
            'Choose a subject above, browse its learning path, and open any interactive simulation directly in the Lab.',
          interactive: 'Interactive learning modules',
          views: 'Visual modes',
          presets: 'Scenario presets',
          exam: 'Exam-focused learning',
        }
      : {
          eyebrow: 'आपके लिए बना इंटरैक्टिव शिक्षण',
          headline: 'देखकर नहीं, बनाकर सीखें',
          subheadline:
            'Biology और Chemistry सिमुलेशन, Computer Science visualizers और Web Development labs को 2D/3D मॉडल, live controls और अभ्यास से सीखें।',
          launch: 'इंटरैक्टिव लैब खोलें',
          explore: 'विषय चुनें',
          topicsEyebrow: 'बुनियादी से उन्नत अवधारणाओं तक स्पष्ट क्रम',
          topicsTitle: 'विषय और स्तर के अनुसार सीखें',
          topicsDescription:
            'ऊपर विषय चुनें, उसका अध्ययन क्रम देखें और कोई भी इंटरैक्टिव सिमुलेशन सीधे लैब में खोलें।',
          interactive: 'इंटरैक्टिव अध्ययन मॉड्यूल',
          views: 'दृश्य विकल्प',
          presets: 'परिदृश्य प्रीसेट',
          exam: 'परीक्षा-केंद्रित शिक्षा',
        };

  const exploreTopics = () => {
    topicsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  const submitSearch = () => {
    topicsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    topicsRef.current?.focus({ preventScroll: true });
  };

  return (
    <div className="h-full overflow-y-auto bg-[#0B1120] text-slate-100">
      <header className="sticky top-0 z-30 isolate border-b border-slate-800 bg-[#0B1120]/95 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10">
                  <Dna className="h-5 w-5 text-cyan-300" />
                </div>
                <div>
                  <p className="font-extrabold tracking-tight text-white">LabToLaptop</p>
                  <p className="text-[10px] text-slate-500">
                    {language === 'en' ? 'Learn by experimenting' : 'प्रयोग करके सीखें'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
                className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-bold text-slate-200 transition hover:border-cyan-400/50 hover:text-cyan-200"
              >
                <Languages className="h-4 w-4" />
                {language === 'en' ? 'EN → हिंदी' : 'हिंदी → EN'}
              </button>
            </div>
            <div className="hidden md:block">
              <SubjectSwitcher
                activeSubject={activeSubject}
                language={language}
                onChange={selectSubject}
              />
            </div>
            <CatalogSearchFilters
              resultCount={visibleTopics.length}
              totalCount={CURRICULUM.length}
              onSubmit={submitSearch}
              onClearFilters={clearAllFilters}
              onSubjectChange={(subjectId) => {
                setActiveSubject(subjectId);
                setStoreActiveSubject(subjectId);
              }}
            />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 pb-12 sm:px-6">
        <section
          id="hero"
          aria-labelledby="hero-heading"
          className={`${hasActiveSearchOrFilter ? 'hidden md:grid' : 'grid'} gap-8 py-10 sm:py-14 lg:grid-cols-[1.25fr_0.75fr] lg:items-center lg:py-20`}
        >
          <div>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/5 px-3 py-1.5 text-[10px] font-bold tracking-[0.16em] text-cyan-200 sm:text-xs">
              <Sparkles className="h-3.5 w-3.5" />
              {copy.eyebrow}
            </p>
            <h1 id="hero-heading" className="max-w-3xl text-4xl font-black leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
              {copy.headline}
            </h1>
            <p className="mt-5 max-w-3xl text-sm leading-7 text-slate-300 sm:text-base">
              {copy.subheadline}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() =>
                  onLaunchLab(
                    catalogSubjectFilter !== 'all'
                      ? catalogSubjectFilter
                      : activeSubject
                  )
                }
                className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 text-sm font-extrabold text-slate-950 shadow-[0_8px_30px_rgba(34,211,238,0.18)] transition hover:bg-cyan-300"
              >
                {copy.launch}
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={exploreTopics}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-bold text-slate-200 transition hover:border-slate-500 hover:bg-slate-800"
              >
                {copy.explore}
                <ArrowDown className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {SUBJECTS.map((subject) => {
                const Icon = SUBJECT_ICONS[subject.id];
                return (
                  <span
                    key={subject.id}
                    className="inline-flex items-center gap-1.5 rounded-full border border-slate-800 bg-slate-900/70 px-3 py-1.5 text-xs text-slate-300"
                  >
                    <Icon className="h-3.5 w-3.5 text-cyan-300" />
                    {subject.title[language]}
                  </span>
                );
              })}
            </div>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-br from-[#13243a] via-[#111827] to-[#10251f] p-5 sm:p-7">
            <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-cyan-400/10 blur-3xl" />
            <div className="relative">
              <div className="mb-5 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-300">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                {copy.interactive}
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/5 bg-slate-950/50 p-4">
                  <p className="text-3xl font-black text-white">
                    {topicCount}
                  </p>
                  <p className="mt-1 text-[11px] text-slate-400">
                    {language === 'en' ? 'Interactive topics' : 'इंटरैक्टिव विषय'}
                  </p>
                </div>
                <div className="rounded-2xl border border-white/5 bg-slate-950/50 p-4">
                  <p className="text-3xl font-black text-white">2D + 3D</p>
                  <p className="mt-1 text-[11px] text-slate-400">{copy.views}</p>
                </div>
                <div className="rounded-2xl border border-white/5 bg-slate-950/50 p-4">
                  <p className="text-3xl font-black text-white">Live</p>
                  <p className="mt-1 text-[11px] text-slate-400">
                    {language === 'en' ? 'Sliders & telemetry' : 'स्लाइडर और टेलीमेट्री'}
                  </p>
                </div>
                <div className="rounded-2xl border border-white/5 bg-slate-950/50 p-4">
                  <p className="text-3xl font-black text-white">MCQ</p>
                  <p className="mt-1 text-[11px] text-slate-400">{copy.exam}</p>
                </div>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-slate-400">
                {language === 'en'
                  ? 'Explore a concept, change its inputs, compare scenarios, and check your understanding.'
                  : 'अवधारणा देखें, इनपुट बदलें, परिदृश्यों की तुलना करें और अपनी समझ जाँचें।'}
              </p>
            </div>
          </div>
        </section>

        <section
          ref={topicsRef}
          id="subject-topics"
          aria-labelledby="domains-heading"
          tabIndex={-1}
          className={`scroll-mt-[36rem] ${hasActiveSearchOrFilter ? 'py-3 md:py-8' : 'py-8'} outline-none sm:scroll-mt-[22rem] lg:scroll-mt-56`}
        >
          <div
            className={`mb-6 max-w-3xl ${hasActiveSearchOrFilter ? 'hidden md:block' : ''}`}
          >
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-300">
              {copy.topicsEyebrow}
            </p>
            <h2 id="domains-heading" className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              {copy.topicsTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              {copy.topicsDescription}
            </p>
          </div>

          <div className="space-y-6">
            {hasActiveSearchOrFilter && (
              <div
                role="status"
                aria-live="polite"
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-cyan-500/25 bg-cyan-500/5 px-4 py-3"
              >
                <div className="flex min-w-0 flex-wrap items-center gap-2">
                  <p className="text-sm font-bold text-white">
                    {catalogSearch
                      ? language === 'en'
                        ? `Showing ${visibleTopics.length} results for “${catalogSearch.trim()}”`
                        : `“${catalogSearch.trim()}” के लिए ${visibleTopics.length} परिणाम`
                      : language === 'en'
                        ? `Showing ${visibleTopics.length} results`
                        : `${visibleTopics.length} परिणाम दिखाए जा रहे हैं`}
                  </p>
                  {activeFilterLabels.map((label) => (
                    <span
                      key={label}
                      className="rounded-full border border-slate-700 bg-slate-900 px-2.5 py-1 text-[10px] font-semibold text-slate-300"
                    >
                      {label}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg px-2.5 py-2 text-xs font-bold text-cyan-200 transition hover:bg-cyan-500/10"
                >
                  <X className="h-3.5 w-3.5" />
                  {language === 'en' ? 'Clear All Filters' : 'सभी फ़िल्टर साफ़ करें'}
                </button>
              </div>
            )}
            {catalogSearch.trim() ? (
              <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
                {visibleTopics.map((topic) => {
                  const subject = SUBJECTS.find((item) => item.id === topic.subjectId);
                  const tierLabels =
                    topic.subjectId === 'web-development'
                      ? {
                          basic: { en: 'Beginner', hi: 'शुरुआती' },
                          intermediate: { en: 'Intermediate', hi: 'मध्यम' },
                          advance: { en: 'Advanced', hi: 'उन्नत' },
                        }
                      : {
                          basic: { en: 'Basic', hi: 'बुनियादी' },
                          intermediate: { en: 'Intermediate', hi: 'मध्यम' },
                          advance: { en: 'Advance', hi: 'उन्नत' },
                        };
                  const tierLabel = tierLabels[topic.tier]?.[language] || topic.tier;
                  return (
                    <div key={topic.id} className="flex min-w-0 flex-col">
                      <button
                        type="button"
                        onClick={() => selectSubject(topic.subjectId)}
                        className="mb-2 self-start rounded-full text-left text-[10px] font-bold uppercase tracking-wider text-cyan-300 hover:text-cyan-200"
                      >
                        {subject?.title[language]} · {tierLabel}
                      </button>
                      <TopicCard
                        topic={topic}
                        language={language}
                        onLaunch={onLaunchTopic}
                      />
                    </div>
                  );
                })}
              </div>
            ) : visibleSubjects.map((subject) => (
              <SubjectSection
                key={subject.id}
                subject={subject}
                topics={visibleTopics.filter((topic) => topic.subjectId === subject.id)}
                language={language}
                onLaunchLab={onLaunchLab}
                onLaunchTopic={onLaunchTopic}
                onSelectSubject={selectSubject}
              />
            ))}
            {visibleTopics.length === 0 && (
              <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-900/50 p-8 text-center">
                <h3 className="font-bold text-white">
                  {language === 'en' ? 'No topics match these filters' : 'इन फ़िल्टर से कोई विषय नहीं मिला'}
                </h3>
                <p className="mt-2 text-sm text-slate-400">
                  {language === 'en'
                    ? 'Try another subject, level, type, or search term.'
                    : 'दूसरा विषय, स्तर, प्रकार या खोज शब्द आज़माएँ।'}
                </p>
              </div>
            )}
          </div>
        </section>

        <div className={hasActiveSearchOrFilter ? 'hidden md:block' : ''}>
          <InteractiveShowcase
            topics={visibleTopics}
            language={language}
            onLaunchTopic={onLaunchTopic}
          />
          <GuidedLearningPaths
            topics={CURRICULUM}
            language={language}
            onLaunchTopic={onLaunchTopic}
          />
          <AIMentorSection language={language} />
          <CertificationsSection
            topics={CURRICULUM}
            language={language}
          />
          <ProgressSection
            topics={CURRICULUM}
            language={language}
          />
          <RealProjectsSection
            topics={CURRICULUM}
            language={language}
            onLaunchTopic={onLaunchTopic}
          />
        </div>
      </main>
    </div>
  );
}
