import { useEffect, useState } from 'react';
import LandingPage from './landing/LandingPage.jsx';
import LabWorkspace from './lab/LabWorkspace.jsx';
import { CURRICULUM_BY_SUBJECT, CURRICULUM_TOPIC_MAP } from './data/curriculum.js';
import { SUBJECT_MAP } from './data/subjects.js';
import { useLabToLaptopStore } from './store/useLabToLaptopStore';

export default function App() {
  const [activeView, setActiveView] = useState('landing');
  const [hasOpenedLab, setHasOpenedLab] = useState(false);
  const setActiveModule = useLabToLaptopStore((state) => state.setActiveModule);
  const activeSubject = useLabToLaptopStore((state) => state.activeSubject);
  const setActiveSubject = useLabToLaptopStore((state) => state.setActiveSubject);
  const setSidebarOpen = useLabToLaptopStore((state) => state.setSidebarOpen);

  useEffect(() => {
    document.title =
      activeView === 'lab'
        ? `${SUBJECT_MAP[activeSubject]?.title.en || 'Interactive'} Lab | LabToLaptop`
        : 'LabToLaptop — Interactive Biology, Chemistry, Computer Science & Web Dev Labs';
  }, [activeView, activeSubject]);

  const openLab = (subjectId = 'all') => {
    const targetSubject =
      subjectId === 'all'
        ? activeSubject === 'all'
          ? 'biology'
          : activeSubject
        : subjectId;
    if (!SUBJECT_MAP[targetSubject]) {
      throw new Error(`Unknown subject selected for lab launch: ${targetSubject}`);
    }

    const firstTopic = CURRICULUM_BY_SUBJECT[targetSubject]?.[0];
    if (!firstTopic) {
      throw new Error(`No curriculum topics registered for subject: ${targetSubject}`);
    }

    setActiveSubject(targetSubject);
    setActiveModule(firstTopic.id);
    setSidebarOpen(true);
    setHasOpenedLab(true);
    setActiveView('lab');
  };

  const openTopic = (topicId) => {
    const topic = CURRICULUM_TOPIC_MAP[topicId];
    if (!topic) {
      throw new Error(`Unknown curriculum topic selected for lab: ${topicId}`);
    }

    setActiveSubject(topic.subjectId);
    setActiveModule(topic.id);
    setSidebarOpen(true);
    setHasOpenedLab(true);
    setActiveView('lab');
  };

  return (
    <div className="fixed inset-0 overflow-hidden bg-[#0B1120]">
      <div
        className={`fixed inset-0 ${
          activeView === 'landing' ? 'z-20' : 'invisible pointer-events-none'
        }`}
      >
        <LandingPage onLaunchLab={openLab} onLaunchTopic={openTopic} />
      </div>

      {hasOpenedLab && (
        <div
          className={`fixed inset-0 ${
            activeView === 'lab' ? 'z-10' : 'invisible pointer-events-none'
          }`}
        >
          <LabWorkspace onGoHome={() => setActiveView('landing')} />
        </div>
      )}
    </div>
  );
}
