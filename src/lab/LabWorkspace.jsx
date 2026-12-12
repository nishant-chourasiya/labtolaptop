import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Clock,
  Layers,
  Box,
  CheckCircle2,
  Sparkles,
  Tag,
} from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Sidebar from '../components/layout/Sidebar';
import TelemetryGrid from '../components/workspace/TelemetryGrid';
import ParameterControls from '../components/workspace/ParameterControls';
import LearningSection from '../components/workspace/LearningSection';
import Simulation2DView from '../components/simulations2d/Simulation2DView';
import Simulation3DView from '../components/simulations3d/Simulation3DView';
import { useLabToLaptopStore } from '../store/useLabToLaptopStore';
import { TOPIC_MAP, computeModuleModel } from '../modules/registry';
import { CURRICULUM_TOPIC_MAP } from '../data/curriculum.js';
import { SUBJECT_MAP } from '../data/subjects.js';
import { UI_STRINGS } from '../data/uiStrings';
import PlannedTopicWorkspace from './PlannedTopicWorkspace.jsx';
import ModuleActivityPanel from './ModuleActivityPanel.jsx';

export default function LabWorkspace({ onGoHome }) {
  const {
    activeModule,
    activeSubject,
    viewMode,
    setViewMode,
    isPlaying,
    speed,
    language,
    params,
    setParam,
    applyPreset,
    completedModules,
    markCompleted,
    toggleCompleted,
    resetTick,
  } = useLabToLaptopStore();

  const registeredTopic = TOPIC_MAP[activeModule];
  const curriculumTopic = CURRICULUM_TOPIC_MAP[activeModule];
  const topic =
    registeredTopic ||
    curriculumTopic ||
    TOPIC_MAP['osmosis-water-potential'];
  const isSimulationAvailable = Boolean(registeredTopic || !curriculumTopic);
  const moduleParams = isSimulationAvailable ? params[topic.id] : undefined;
  const t = UI_STRINGS[language];
  const isCompleted = completedModules.includes(topic.id);
  const [activityComplete, setActivityComplete] = useState(false);

  useEffect(() => {
    setActivityComplete(false);
  }, [topic.id]);

  const telemetry = useMemo(
    () =>
      isSimulationAvailable
        ? computeModuleModel(topic.id, moduleParams, language).telemetry
        : null,
    [topic.id, moduleParams, language, isSimulationAvailable]
  );

  return (
    <div className="h-dvh w-full overflow-hidden flex flex-col bg-[#0B1120] text-slate-100">
      <Navbar onGoHome={onGoHome} hasSimulation={isSimulationAvailable} />

      <div className="relative flex-1 min-h-0 flex overflow-hidden">
        <Sidebar />

        <main className="flex-1 min-w-0 min-h-0 overflow-y-auto overflow-x-hidden px-3 py-4 sm:px-6 sm:py-6">
          {isSimulationAvailable ? (
            <div className="mx-auto max-w-7xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={topic.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
              >
                {/* Topic Header */}
                <div className="rounded-2xl border border-[#1E293B] bg-[#111827] p-4 sm:p-5 mb-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 px-2.5 py-0.5 text-[11px] font-bold text-cyan-300">
                        <Tag className="h-3 w-3" />
                        #{topic.order} • {topic.category[language]}
                      </span>

                      <span className="inline-flex items-center rounded-full bg-amber-500/10 border border-amber-500/30 px-2.5 py-0.5 text-[11px] font-semibold text-amber-300">
                        {topic.difficulty[language]}
                      </span>

                      <span className="inline-flex items-center gap-1 rounded-full bg-slate-800 border border-slate-700 px-2.5 py-0.5 text-[11px] font-medium text-slate-300">
                        <Clock className="h-3 w-3 text-slate-400" />
                        {topic.readTime[language]}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleCompleted(topic.id)}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1 text-xs font-semibold transition ${
                        isCompleted
                          ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/25'
                          : 'bg-[#0B1120] border-[#1E293B] text-slate-300 hover:border-emerald-500/40 hover:text-emerald-300'
                      }`}
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>{isCompleted ? t.completedCheckBtn : t.markCompleteBtn}</span>
                    </button>
                  </div>

                  <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white mb-2.5">
                    {topic.title[language]}
                  </h1>

                  <div className="rounded-xl border border-[#1E293B] bg-[#0B1120]/70 p-3 text-xs sm:text-sm leading-relaxed text-slate-300">
                    <span className="inline-flex items-center gap-1 font-bold text-cyan-300 mr-1.5">
                      <Sparkles className="h-3.5 w-3.5" />
                      {t.analogyLabel}:
                    </span>
                    {topic.analogy[language]}
                  </div>
                </div>

                {/* Split View: Interactive Viewport + Telemetry (Left) & Controls (Right) */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                  <div className="lg:col-span-7 xl:col-span-8 flex flex-col">
                    <div className="rounded-2xl border border-[#1E293B] bg-[#111827] p-3 sm:p-4">
                      {/* 2D / 3D View Toggle Bar */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <div className="inline-flex rounded-xl border border-[#1E293B] bg-[#0B1120] p-1">
                          <button
                            type="button"
                            onClick={() => setViewMode('2d')}
                            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                              viewMode === '2d'
                                ? 'bg-cyan-500 text-slate-950 shadow-[0_0_12px_rgba(6,182,212,0.4)]'
                                : 'text-slate-300 hover:text-white'
                            }`}
                          >
                            <Layers className="h-3.5 w-3.5" />
                            <span>{t.view2d}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setViewMode('3d')}
                            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                              viewMode === '3d'
                                ? 'bg-emerald-500 text-slate-950 shadow-[0_0_12px_rgba(16,185,129,0.4)]'
                                : 'text-slate-300 hover:text-white'
                            }`}
                          >
                            <Box className="h-3.5 w-3.5" />
                            <span>{t.view3d}</span>
                          </button>
                        </div>

                        <div className="flex items-center gap-2 text-[11px] font-mono text-slate-400">
                          <span
                            className={`inline-block h-2 w-2 rounded-full ${
                              isPlaying ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'
                            }`}
                          />
                          <span>
                            {isPlaying ? 'LIVE 60FPS' : 'PAUSED'} • {speed}x
                          </span>
                        </div>
                      </div>

                      {/* Simulation Viewport */}
                      <div className="relative w-full h-[360px] sm:h-[430px] rounded-xl overflow-hidden border border-[#1E293B] bg-[#090F1D]">
                        {viewMode === '2d' ? (
                          <Simulation2DView
                            moduleId={topic.id}
                            params={moduleParams}
                            isPlaying={isPlaying}
                            speed={speed}
                            language={language}
                            resetTick={resetTick}
                          />
                        ) : (
                          <Simulation3DView
                            moduleId={topic.id}
                            params={moduleParams}
                            isPlaying={isPlaying}
                            speed={speed}
                            resetTick={resetTick}
                            dragHint={t.dragHint}
                          />
                        )}
                      </div>

                      {/* 4 Live Telemetry Metric Cards */}
                      <TelemetryGrid telemetry={telemetry} language={language} />
                    </div>
                  </div>

                  {/* Center-Right Panel */}
                  <div className="lg:col-span-5 xl:col-span-4">
                    <ParameterControls
                      topic={topic}
                      params={moduleParams}
                      language={language}
                      onParamChange={(key, value) => setParam(topic.id, key, value)}
                      onApplyPreset={(presetValues) => applyPreset(topic.id, presetValues)}
                    />
                  </div>
                </div>

                {/* Bottom Structured Learning: In Brief + Self-Check Quiz */}
                {topic.activity && (
                  <ModuleActivityPanel
                    key={`activity-${topic.id}`}
                    topic={topic}
                    params={moduleParams}
                    language={language}
                    onComplete={() => setActivityComplete(true)}
                  />
                )}
                <LearningSection
                  topic={topic}
                  language={language}
                  isCompleted={isCompleted}
                  onMarkCompleted={markCompleted}
                  activityComplete={activityComplete}
                />
              </motion.div>
            </AnimatePresence>
            </div>
          ) : (
            <PlannedTopicWorkspace
              topic={topic}
              subject={SUBJECT_MAP[activeSubject]}
              language={language}
            />
          )}
        </main>
      </div>
    </div>
  );
}
