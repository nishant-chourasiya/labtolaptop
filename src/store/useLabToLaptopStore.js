import { create } from 'zustand';
import { DEFAULT_PARAMS, TOPIC_MAP } from '../modules/registry';
import { CURRICULUM_TOPIC_MAP } from '../data/curriculum.js';

const STORAGE_KEY = 'labtolaptop_progress_v1';
const LEGACY_STORAGE_KEY = 'biosim_lab_progress_v1';

const LEGACY_ID_MAP = {
  heart: 'cardiac-cycle-ecg',
  neuron: 'neuron-action-potential',
  osmosis: 'osmosis-water-potential',
  alveoli: 'breathing-o2-curve',
  enzyme: 'enzyme-kinetics',
};

function migrateCompletedIds(list) {
  if (!Array.isArray(list)) return [];
  const mapped = list
    .map((id) => LEGACY_ID_MAP[id] || id)
    .filter((id) => Boolean(TOPIC_MAP[id]));
  return [...new Set(mapped)];
}

function loadSavedState() {
  try {
    const savedState = localStorage.getItem(STORAGE_KEY);
    const raw = savedState || localStorage.getItem(LEGACY_STORAGE_KEY);
    if (!raw) return { completedModules: [], language: 'en' };
    const parsed = JSON.parse(raw);
    const state = {
      completedModules: migrateCompletedIds(parsed.completedModules),
      language: parsed.language === 'hi' ? 'hi' : 'en',
    };
    if (!savedState) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch {
        // Keep migrated progress available in memory if persistence is unavailable.
      }
    }
    return state;
  } catch {
    return { completedModules: [], language: 'en' };
  }
}

function saveState(completedModules, language) {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ completedModules, language })
    );
  } catch {
    // Ignore storage quota errors
  }
}

const initialSaved = loadSavedState();

export { DEFAULT_PARAMS };

export const useLabToLaptopStore = create((set) => ({
  activeModule: 'osmosis-water-potential',
  activeSubject: 'all',
  viewMode: '2d',
  isPlaying: true,
  speed: 1,
  language: initialSaved.language,
  sidebarOpen: true,
  catalogSearch: '',
  catalogSubjectFilter: 'all',
  catalogSearchAcrossSubjects: true,
  catalogLevelFilter: 'all',
  catalogModeFilter: 'all',
  completedModules: initialSaved.completedModules,
  params: structuredClone(DEFAULT_PARAMS),
  resetTick: 0,

  setActiveModule: (moduleId) =>
    set((state) => ({
      activeModule: moduleId,
      activeSubject:
        CURRICULUM_TOPIC_MAP[moduleId]?.subjectId || state.activeSubject,
    })),
  setActiveSubject: (subjectId) => set({ activeSubject: subjectId }),
  setViewMode: (mode) => set({ viewMode: mode }),
  togglePlay: () => set((s) => ({ isPlaying: !s.isPlaying })),
  setSpeed: (speed) => set({ speed }),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
  setCatalogSearch: (catalogSearch) => set({ catalogSearch }),
  setCatalogSubjectFilter: (catalogSubjectFilter) =>
    set({ catalogSubjectFilter }),
  setCatalogSearchAcrossSubjects: (catalogSearchAcrossSubjects) =>
    set({ catalogSearchAcrossSubjects }),
  setCatalogLevelFilter: (catalogLevelFilter) => set({ catalogLevelFilter }),
  setCatalogModeFilter: (catalogModeFilter) => set({ catalogModeFilter }),
  clearCatalogFilters: () =>
    set({
      catalogSearch: '',
      catalogSubjectFilter: 'all',
      catalogSearchAcrossSubjects: true,
      catalogLevelFilter: 'all',
      catalogModeFilter: 'all',
    }),

  toggleLanguage: () =>
    set((s) => {
      const next = s.language === 'en' ? 'hi' : 'en';
      saveState(s.completedModules, next);
      return { language: next };
    }),

  setLanguage: (lang) =>
    set((s) => {
      saveState(s.completedModules, lang);
      return { language: lang };
    }),

  setParam: (moduleId, key, value) =>
    set((s) => ({
      params: {
        ...s.params,
        [moduleId]: {
          ...s.params[moduleId],
          [key]: value,
        },
      },
    })),

  applyPreset: (moduleId, presetValues) =>
    set((s) => ({
      params: {
        ...s.params,
        [moduleId]: {
          ...s.params[moduleId],
          ...presetValues,
        },
      },
    })),

  resetCurrentModule: () =>
    set((s) => ({
      params: {
        ...s.params,
        [s.activeModule]: { ...DEFAULT_PARAMS[s.activeModule] },
      },
      speed: 1,
      isPlaying: true,
      resetTick: s.resetTick + 1,
    })),

  markCompleted: (moduleId) =>
    set((s) => {
      if (s.completedModules.includes(moduleId)) return s;
      const next = [...s.completedModules, moduleId];
      saveState(next, s.language);
      return { completedModules: next };
    }),

  toggleCompleted: (moduleId) =>
    set((s) => {
      const exists = s.completedModules.includes(moduleId);
      const next = exists
        ? s.completedModules.filter((id) => id !== moduleId)
        : [...s.completedModules, moduleId];
      saveState(next, s.language);
      return { completedModules: next };
    }),
}));
