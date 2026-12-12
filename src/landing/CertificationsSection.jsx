import { Award, LockKeyhole } from 'lucide-react';
import { SUBJECTS } from '../data/subjects.js';
import { useLabToLaptopStore } from '../store/useLabToLaptopStore';

export default function CertificationsSection({ topics, language }) {
  const completedModules = useLabToLaptopStore((state) => state.completedModules);
  const isEnglish = language === 'en';
  const completedCount = topics.filter((topic) =>
    completedModules.includes(topic.id)
  ).length;
  const milestones = [
    {
      id: 'first-module',
      title: isEnglish ? 'First Lab Complete' : 'पहला लैब पूरा',
      description: isEnglish ? 'Complete any one topic.' : 'कोई एक विषय पूरा करें।',
      earned: completedCount >= 1,
    },
    ...SUBJECTS.map((subject) => {
      const subjectTopics = topics.filter(
        (topic) => topic.subjectId === subject.id
      );
      const done = subjectTopics.filter((topic) =>
        completedModules.includes(topic.id)
      ).length;
      return {
        id: subject.id,
        title: isEnglish
          ? `${subject.title.en} Track`
          : `${subject.title.hi} ट्रैक`,
        description: isEnglish
          ? `Complete all ${subjectTopics.length} available topic${subjectTopics.length === 1 ? '' : 's'} (${done}/${subjectTopics.length}).`
          : `सभी ${subjectTopics.length} उपलब्ध विषय पूरे करें (${done}/${subjectTopics.length})।`,
        earned: subjectTopics.length > 0 && done === subjectTopics.length,
      };
    }),
  ];

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="scroll-mt-40 py-10"
    >
      <div className="mb-6 max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-300">
          {isEnglish ? 'Section 6 · Milestones' : 'खंड 6 · उपलब्धियाँ'}
        </p>
        <h2 id="certifications-heading" className="mt-2 text-3xl font-extrabold text-white">
          {isEnglish ? 'Certifications & Track Badges' : 'प्रमाणन और ट्रैक बैज'}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-400">
          {isEnglish
            ? 'Local milestones recognize completed labs. These are learning badges, not external or accredited certificates.'
            : 'स्थानीय उपलब्धियाँ पूरे किए गए लैब को पहचानती हैं। ये अध्ययन बैज हैं, बाहरी या मान्यता प्राप्त प्रमाणपत्र नहीं।'}
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {milestones.map((milestone) => (
          <article
            key={milestone.id}
            className={`min-w-0 rounded-2xl border p-4 ${
              milestone.earned
                ? 'border-amber-400/30 bg-amber-400/5'
                : 'border-slate-800 bg-slate-900/50'
            }`}
          >
            {milestone.earned ? (
              <Award className="mb-3 h-5 w-5 text-amber-300" />
            ) : (
              <LockKeyhole className="mb-3 h-5 w-5 text-slate-500" />
            )}
            <h3 className="break-words text-sm font-bold text-white">
              {milestone.title}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">
              {milestone.description}
            </p>
            <p className="mt-3 text-[10px] font-bold uppercase tracking-wider text-amber-300">
              {milestone.earned
                ? isEnglish
                  ? 'Earned'
                  : 'अर्जित'
                : isEnglish
                  ? 'In progress'
                  : 'प्रगति में'}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
