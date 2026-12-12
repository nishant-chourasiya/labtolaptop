import { ArrowRight } from 'lucide-react';
import { CURRICULUM_TIERS } from '../data/curriculum.js';
import TopicCard from './TopicCard.jsx';

export default function SubjectSection({
  subject,
  topics,
  language,
  onLaunchTopic,
  onSelectSubject,
  isSelected,
}) {
  const handleSectionClick = (event) => {
    if (
      event.target.closest(
        'button, a, input, select, textarea, [role="button"], [role="link"]'
      )
    ) {
      return;
    }
    onSelectSubject(subject.id);
  };

  return (
    <section
      id={`subject-${subject.id}`}
      className="min-w-0 scroll-mt-44 rounded-3xl border border-slate-800 bg-slate-900/50 p-4 sm:p-6"
      onClick={handleSectionClick}
    >
      <div className="mb-6 grid gap-4 border-b border-slate-800 pb-5 lg:grid-cols-[1fr_auto] lg:items-end">
        <div className="min-w-0">
          <p className="mb-1 text-xs font-bold uppercase tracking-[0.18em] text-cyan-300">
            {subject.examFocus[language]}
          </p>
          <h3 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            <button
              type="button"
              aria-pressed={isSelected}
              onClick={(event) => {
                event.stopPropagation();
                onSelectSubject(subject.id);
              }}
              className="text-left hover:text-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
            >
              {subject.title[language]}
            </button>
          </h3>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-400">
            {subject.description[language]}
          </p>
        </div>
        <p className="min-w-0 max-w-sm break-words text-xs leading-relaxed text-slate-400">
          <span className="font-bold text-slate-200">
            {language === 'en' ? 'Learning focus: ' : 'सीखने का लक्ष्य: '}
          </span>
          {subject.learningFocus[language]}
        </p>
      </div>

      <div className="space-y-8">
        {CURRICULUM_TIERS.map((tier) => {
          const tierTopics = topics.filter((topic) => topic.tier === tier.id);
          const firstTopic = tierTopics[0];
          const tierTitle =
            subject.id === 'web-development'
              ? {
                  basic: { en: 'Beginner', hi: 'शुरुआती' },
                  intermediate: { en: 'Intermediate', hi: 'मध्यम' },
                  advance: { en: 'Advanced', hi: 'उन्नत' },
                }[tier.id]
              : tier.title;

          return (
            <section key={tier.id} className="min-w-0">
              <div className="mb-4 flex flex-wrap items-end justify-between gap-3 border-b border-slate-800 pb-3">
                <div className="min-w-0">
                  <h4 className="font-bold text-slate-100">{tierTitle[language]}</h4>
                  <p className="mt-0.5 text-[11px] text-slate-500">
                    {tierTopics.length}{' '}
                    {language === 'en' ? 'topics' : 'विषय'}
                  </p>
                </div>
                <button
                  type="button"
                  disabled={!firstTopic}
                  onClick={() => firstTopic && onLaunchTopic(firstTopic.id)}
                  className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-[10px] font-bold transition ${
                    firstTopic
                      ? 'bg-slate-800 text-cyan-200 hover:bg-slate-700'
                      : 'cursor-not-allowed bg-slate-900 text-slate-600'
                  }`}
                >
                  {firstTopic
                    ? language === 'en'
                      ? 'Open tier'
                      : 'स्तर खोलें'
                    : language === 'en'
                      ? 'Coming soon'
                      : 'जल्द उपलब्ध'}
                  {firstTopic && <ArrowRight className="h-3 w-3" />}
                </button>
              </div>

              {tierTopics.length > 0 ? (
                <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {tierTopics.map((topic) => (
                    <TopicCard
                      key={topic.id}
                      topic={topic}
                      language={language}
                      onLaunch={onLaunchTopic}
                    />
                  ))}
                </div>
              ) : (
                <p className="rounded-xl border border-dashed border-slate-800 p-5 text-xs text-slate-500">
                  {language === 'en'
                    ? 'Topics for this tier are being prepared.'
                    : 'इस स्तर के विषय तैयार किए जा रहे हैं।'}
                </p>
              )}
            </section>
          );
        })}
      </div>
    </section>
  );
}
