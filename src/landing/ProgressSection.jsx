import { CheckCircle2, Medal } from 'lucide-react';
import { SUBJECTS } from '../data/subjects.js';
import { useLabToLaptopStore } from '../store/useLabToLaptopStore';

export default function ProgressSection({ topics, language }) {
  const completedModules = useLabToLaptopStore((state) => state.completedModules);
  const isEnglish = language === 'en';
  const completedCount = topics.filter((topic) =>
    completedModules.includes(topic.id)
  ).length;
  const progressPercent = topics.length
    ? Math.round((completedCount / topics.length) * 100)
    : 0;

  return (
    <section
      id="progress-tracking"
      aria-labelledby="progress-heading"
      className="scroll-mt-40 py-10"
    >
      <div className="mb-6 max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-300">
          {isEnglish ? 'Section 7 · Your learning dashboard' : 'खंड 7 · आपका अध्ययन डैशबोर्ड'}
        </p>
        <h2 id="progress-heading" className="mt-2 text-3xl font-extrabold text-white">
          {isEnglish ? 'Leaderboard & Progress Tracking' : 'प्रगति और उपलब्धि ट्रैकिंग'}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-400">
          {isEnglish
            ? 'Your completion progress is saved locally on this device. A shared, competitive leaderboard is not connected.'
            : 'आपकी पूर्णता प्रगति इस डिवाइस पर स्थानीय रूप से सहेजी जाती है। साझा प्रतियोगी leaderboard उपलब्ध नहीं है।'}
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-[0.7fr_1.3fr]">
        <article className="rounded-2xl border border-cyan-400/20 bg-cyan-400/5 p-5">
          <div className="flex items-center gap-2 text-cyan-200">
            <Medal className="h-5 w-5" />
            <h3 className="font-bold">
              {isEnglish ? 'Your learning progress' : 'आपकी अध्ययन प्रगति'}
            </h3>
          </div>
          <p className="mt-5 text-4xl font-black text-white">
            {completedCount}
            <span className="text-lg font-semibold text-slate-400"> / {topics.length}</span>
          </p>
          <p className="mt-1 text-xs text-slate-400">
            {isEnglish ? 'topics completed' : 'विषय पूरे'}
          </p>
          <div
            role="progressbar"
            aria-label={isEnglish ? 'Overall topic completion' : 'कुल विषय पूर्णता'}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progressPercent}
            className="mt-4 h-2 overflow-hidden rounded-full bg-slate-800"
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <p className="mt-2 text-right text-xs font-bold text-cyan-200">
            {progressPercent}%
          </p>
        </article>

        <div className="grid gap-3 sm:grid-cols-2">
          {SUBJECTS.map((subject) => {
            const subjectTopics = topics.filter(
              (topic) => topic.subjectId === subject.id
            );
            const done = subjectTopics.filter((topic) =>
              completedModules.includes(topic.id)
            ).length;
            const percent = subjectTopics.length
              ? Math.round((done / subjectTopics.length) * 100)
              : 0;
            return (
              <article
                key={subject.id}
                className="rounded-2xl border border-slate-800 bg-slate-900/50 p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="min-w-0 break-words text-sm font-bold text-slate-100">
                    {subject.title[language]}
                  </h3>
                  <span className="inline-flex shrink-0 items-center gap-1 text-xs text-slate-400">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-300" />
                    {done}/{subjectTopics.length}
                  </span>
                </div>
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-800">
                  <div
                    className="h-full rounded-full bg-emerald-400"
                    style={{ width: `${percent}%` }}
                  />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
