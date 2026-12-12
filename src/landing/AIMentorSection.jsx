import { useState } from 'react';
import { Lightbulb, MessageCircleQuestion } from 'lucide-react';
import { CURRICULUM_TOPIC_MAP } from '../data/curriculum.js';
import { useLabToLaptopStore } from '../store/useLabToLaptopStore';

const PROMPTS = [
  { id: 'hint', en: 'Give me a hint', hi: 'एक संकेत दें' },
  { id: 'concept', en: 'Explain the key concept', hi: 'मुख्य अवधारणा समझाएँ' },
  { id: 'practice', en: 'Suggest a practice step', hi: 'अभ्यास का अगला चरण सुझाएँ' },
];

export default function AIMentorSection({ language }) {
  const [selectedPrompt, setSelectedPrompt] = useState('hint');
  const activeModule = useLabToLaptopStore((state) => state.activeModule);
  const topic = CURRICULUM_TOPIC_MAP[activeModule];
  const isEnglish = language === 'en';

  const answer = !topic
    ? isEnglish
      ? 'Open a topic in the Lab first; the mentor preview will use that topic’s learning focus.'
      : 'पहले लैब में कोई विषय खोलें; mentor preview उसी विषय के सीखने के लक्ष्य का उपयोग करेगा।'
    : selectedPrompt === 'hint'
      ? isEnglish
        ? `Start with this focus: ${topic.learningFocus.en}`
        : `इस लक्ष्य से शुरू करें: ${topic.learningFocus.hi}`
      : selectedPrompt === 'concept'
        ? isEnglish
          ? `Connect the model to this idea: ${topic.inBrief?.examTakeaway?.en || topic.description.en}`
          : `मॉडल को इस विचार से जोड़ें: ${topic.inBrief?.examTakeaway?.hi || topic.description.hi}`
        : isEnglish
          ? `Change one control in “${topic.title.en}”, predict the outcome, then compare your prediction with the live model.`
          : `“${topic.title.hi}” में एक नियंत्रण बदलें, परिणाम का अनुमान लगाएँ और उसे लाइव मॉडल से मिलाएँ।`;

  return (
    <section
      id="ai-mentor"
      aria-labelledby="mentor-heading"
      className="scroll-mt-40 py-10"
    >
      <div className="grid gap-6 rounded-3xl border border-violet-400/20 bg-gradient-to-br from-violet-950/30 to-slate-900/70 p-5 sm:p-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-violet-300">
            {isEnglish ? 'Section 5 · Guided support' : 'खंड 5 · मार्गदर्शित सहायता'}
          </p>
          <h2 id="mentor-heading" className="mt-2 text-3xl font-extrabold text-white">
            {isEnglish ? 'AI Mentor' : 'AI मेंटर'}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            {isEnglish
              ? 'Choose a prompt for a topic-aware hint, concept reminder, or next-step practice idea.'
              : 'विषय के अनुसार संकेत, अवधारणा दोहराव या अगले अभ्यास के लिए सुझाव चुनें।'}
          </p>
          <p className="mt-3 text-xs leading-relaxed text-slate-500">
            {isEnglish
              ? 'Preview uses the lesson content already in this app; a live generative AI service is not connected.'
              : 'यह preview ऐप की मौजूदा पाठ सामग्री उपयोग करता है; live generative AI सेवा जुड़ी नहीं है।'}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-700/80 bg-slate-950/70 p-4 sm:p-5">
          <div className="mb-4 flex items-center gap-2 text-violet-200">
            <MessageCircleQuestion className="h-4 w-4" />
            <h3 className="text-sm font-bold">
              {isEnglish ? 'What would help you next?' : 'अगला कदम क्या मदद करेगा?'}
            </h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {PROMPTS.map((prompt) => (
              <button
                key={prompt.id}
                type="button"
                onClick={() => setSelectedPrompt(prompt.id)}
                aria-pressed={selectedPrompt === prompt.id}
                className={`rounded-lg border px-3 py-2 text-xs font-semibold transition ${
                  selectedPrompt === prompt.id
                    ? 'border-violet-400/50 bg-violet-400/15 text-violet-100'
                    : 'border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500'
                }`}
              >
                {prompt[language]}
              </button>
            ))}
          </div>
          <div className="mt-4 flex gap-3 rounded-xl border border-violet-400/15 bg-violet-400/5 p-4">
            <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
            <p aria-live="polite" className="text-sm leading-relaxed text-slate-200">
              {answer}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
