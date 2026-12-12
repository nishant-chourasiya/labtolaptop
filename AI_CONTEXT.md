# LabToLaptop — AI Context

This document describes the repository as it exists today. Read it before changing code. If implementation and this document ever disagree, inspect the implementation and update this document only when the user asks for documentation changes.

## 1. Project Identity and Core Rules

LabToLaptop is a bilingual (`en` / `hi`, shown as **EN / हिंदी**) interactive learning platform. It combines 2D and 3D simulations, live parameter controls, telemetry, guided activities, and quizzes for:

- Biology
- Chemistry
- Computer Science
- Web Development, organized into Beginner, Intermediate, and Advanced tracks

**Engineering tracks do not belong in this codebase.** Do not add Mechanical, Electrical, Civil, Electronics, or other Engineering subjects unless the product owner explicitly changes scope.

### Non-negotiable safety rules

1. Never rewrite, remove, or regress working modules, simulation math, canvas/WebGL rendering, sliders, telemetry, presets, quizzes, search relevance ranking, whole-card launch behavior, or sidebar scroll containment.
2. Before editing, inspect the target subject's module, model, view mappings, and registry.
3. Keep changes limited to the requested subject/module. Do not perform unrequested global refactors.
4. Preserve topic IDs and existing registry entries. IDs connect the curriculum, sidebar, launch actions, parameter state, model dispatch, and lazy view maps.
5. Add content in the subject-specific extension points described below. Do not mix subject data or place subject modules in another subject's folder.
6. Preserve bilingual values and verify both languages. Avoid incomplete or success-shaped fallback data for new modules.
7. Keep existing uncommitted work intact. Inspect `git status` before editing and never discard unrelated changes.

## 2. Application Flow and Architecture

The app is a Vite + React single-page application. `src/main.jsx` mounts `src/App.jsx`; `App.jsx` switches between the Explore/Landing view and the Lab view using local React state (there is no URL router).

Topic launch flow:

1. Landing cards and search results call `openTopic(topicId)` in `src/App.jsx`.
2. The curriculum map resolves the topic and its `subjectId`.
3. The app sets the active subject and module in the Zustand store, opens the sidebar, and switches to the Lab.
4. `src/lab/LabWorkspace.jsx` resolves the topic through the runtime `TOPIC_MAP`, renders its 2D/3D views, controls, telemetry, activity, and learning section.
5. `src/modules/registry.js` dispatches the model and maps each ID to its lazy 2D and 3D view.

`src/data/curriculum.js` assembles topic metadata from the subject registries and adds `subjectId`, normalized `level`, and catalog status. It exports `CURRICULUM`, `CURRICULUM_BY_SUBJECT`, and `CURRICULUM_TOPIC_MAP`. Normally, adding a module to the correct subject registry is sufficient; do not duplicate the topic manually in `curriculum.js`.

The Zustand store in `src/store/useLabToLaptopStore.js` contains the active module/subject, view mode, play state, parameter values, sidebar state, search and filter state, language, and completion state. Completion and language are saved under `labtolaptop_progress_v1`; existing data under the previous progress key is migrated on first load. Search filters and live parameters are in-memory state.

## 3. Repository Map

Generated `dist/`, installed `node_modules/`, and `.git/` are not source extension points.

```text
.
├── AI_CONTEXT.md
├── index.html
├── package.json / package-lock.json
├── vite.config.js
├── postcss.config.js
├── tailwind.config.js
├── .gitignore
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── index.css
    ├── components/
    │   ├── layout/                 # Navbar and Sidebar
    │   ├── simulations2d/          # Legacy Biology canvas views and 2D host
    │   ├── simulations3d/          # Legacy Biology scenes and WebGL host
    │   └── workspace/              # ParameterControls, TelemetryGrid, LearningSection
    ├── data/
    │   ├── subjects.js
    │   ├── curriculum.js
    │   ├── realLifeExamples.js       # Bilingual everyday examples keyed by topic ID
    │   ├── catalogFilters.js
    │   ├── uiStrings.js
    │   └── topics.js                # Legacy data file; no active imports found
    ├── landing/                     # Explore page, filters, subject and topic cards,
    │   └── ...                      # showcase, learning paths, progress, and projects
    ├── lab/
    │   ├── LabWorkspace.jsx
    │   ├── ModuleActivityPanel.jsx
    │   ├── PlannedTopicWorkspace.jsx
    │   └── WebDevelopmentPractice.jsx
    ├── modules/
    │   ├── registry.js              # Cross-subject runtime registry/dispatch
    │   ├── biology/
    │   ├── chemistry/
    │   ├── computer-science/
    │   ├── web-development/
    │   └── shared/
    ├── simulations/
    │   └── models.js                # Existing physiological model functions
    ├── store/
    │   └── useLabToLaptopStore.js
    └── utils/
        └── canvasHelpers.js
```

### Landing page components

`src/landing/LandingPage.jsx` composes the hero, subject/topic catalog, search/filter UI, interactive showcase, guided learning paths, AI mentor, certifications, progress, and real-project sections. `TopicCard.jsx` is shared by the subject catalog and search results. The topic launch surfaces in `InteractiveShowcase.jsx`, `GuidedLearningPaths.jsx`, and `RealProjectsSection.jsx` also open modules.

Whole-card launch is intentional behavior: topic cards/rows are keyboard-accessible and activate on Enter or Space; the CTA is a visual cue rather than a second nested launch button. Preserve this when changing cards.

### Subject module directories and current registered modules

Each subject-specific index/registry is authoritative. The repository currently has 49 registered topics; keep existing and legacy entries intact.

- `src/modules/biology/` — `registry.js`, `index.js` re-export, and 16 module folders:
  - `osmosis-water-potential`
  - `enzyme-kinetics`
  - `cell-cycle-division`
  - `population-growth`
  - `photosynthesis-calvin`
  - `mendelian-inheritance`
  - `dna-replication`
  - `transcription-translation`
  - `lac-operon`
  - `hormonal-feedback`
  - `muscle-contraction`
  - `breathing-o2-curve`
  - `neuron-action-potential`
  - `cardiac-cycle-ecg`
  - `nephron-osmoregulation`
  - `nerve-impulse-synapse`
- `src/modules/chemistry/` — `index.js`, ten registered modules:
  - `chemical-equilibrium`
  - `chemical-kinetics`
  - `ionic-equilibrium-ph`
  - `acid-base-titration`
  - `organic-compound-id`
  - `chemical-reaction-predictor`
  - `electrochemistry-lab`
  - `spectroscopy-ir-nmr-uv`
  - `vsepr-hybridization`
  - `colligative-properties-osmosis`
  - `shared/ChemistryCanvas2D.jsx` and `shared/ChemistryScene3D.jsx` provide reusable Chemistry views.
  - `shared/ChemistryTopicCanvas2D.jsx` and `shared/ChemistryTopicScene3D.jsx` animate the VSEPR and colligative-property modules.
- `src/modules/computer-science/` — `index.js`, ten registered modules:
  - `data-structures-visualizer`
  - `os-scheduler-memory`
  - `networking-packet-flow`
  - `database-query-practice`
  - `compiler-design-simulator`
  - `ai-ml-playground`
  - `sorting-pathfinding-visualizer`
  - `deadlock-thread-sync`
  - Legacy topics `intermediate/db-indexing-queries` and `advanced/db-transactions-locks`.
  - `shared/ComputerScienceTopicCanvas2D.jsx` and `shared/ComputerScienceTopicScene3D.jsx` provide topic-specific animated views for the added algorithm and synchronization labs.
- `src/modules/web-development/` — `index.js`, 13 registered modules:
  - `beginner/`: `html-playground`, `css-sandbox`, `javascript-practice`, and legacy `caching-load-balancing`
  - `intermediate/`: `react-component-builder`, `api-integration-lab`, `authentication-simulator`, `rest-vs-websockets-lab`
  - `advanced/`: `mern-stack-project-lab`, `docker-deployment-lab`, `cicd-pipeline-simulator`, `system-design-playground`, `web-security-cors-csrf`
  - `shared/`: `topics.js`, `createWebTopic.js`, and `computeWebTopicModel.js`.
  - `shared/WebTopicCanvas2D.jsx` and `shared/WebTopicScene3D.jsx` provide topic-specific animated views for real-time communication and web-security labs.
- `src/modules/shared/` — shared interactive topic/model helpers and generic 2D/3D views (`createInteractiveTopic.js`, `computeInteractiveModel.js`, `InteractiveCanvas2D.jsx`, `InteractiveScene3D.jsx`), plus `systems/SystemsCanvas2D.jsx` and `systems/SystemsScene3D.jsx` used by existing systems topics.

The Chemistry and Computer Science registries include older modules beyond the newly requested sets. Preserve them; do not replace a subject's module list with only a selected subset.

### Protected core files

Treat these as shared infrastructure. Change them only when the request explicitly requires it, and then keep the change minimal:

- Routing and view switching: `src/App.jsx`
- Shared state and persistence: `src/store/useLabToLaptopStore.js`
- Topic/model/view dispatch: `src/modules/registry.js`
- Subject and curriculum composition: `src/data/subjects.js`, `src/data/curriculum.js`
- Search and ranking: `src/data/catalogFilters.js`
- Navbar search and controls: `src/components/layout/Navbar.jsx`
- Subject grouping and contained sidebar scroller: `src/components/layout/Sidebar.jsx`
- Split-pane lab shell: `src/lab/LabWorkspace.jsx`
- Shared simulation hosts: `src/components/simulations2d/Simulation2DView.jsx`, `src/components/simulations3d/Simulation3DView.jsx`
- Shared control/learning rendering: `src/components/workspace/ParameterControls.jsx`, `TelemetryGrid.jsx`, `LearningSection.jsx`
- 2D drawing lifecycle helper: `src/utils/canvasHelpers.js`
- Shared module builders/models/renderers under `src/modules/shared/`, `src/modules/chemistry/shared/`, and `src/modules/web-development/shared/`

### Safe extension zones

- The target module folder under its existing subject directory.
- The target subject's `registry.js` (Biology) or `index.js` (Chemistry, Computer Science, Web Development) for the minimal import, module-list, and view-map additions needed to register a new module.
- `src/data/realLifeExamples.js` for the bilingual everyday example keyed by the topic ID. Ensure the subject registry exports it and the curriculum exposes it.
- For Web Development topic definitions, `src/modules/web-development/shared/topics.js` and the existing per-level wrapper files.
- Existing module configuration/content files when enriching that exact topic.

Subject registries are shared dispatch points: edit them surgically and retain every existing entry. Do not create a new global abstraction or modify unrelated subjects for a single-topic change.

## 4. Data and Module Contract

### Subject and curriculum data

`src/data/subjects.js` exports `SUBJECTS` and `SUBJECT_MAP`. Each subject object has:

```js
{
  id,                       // biology | chemistry | computer-science | web-development
  title: { en, hi },
  description: { en, hi },
  examFocus: { en, hi },
  learningFocus: { en, hi }
}
```

The canonical curriculum tier IDs are `basic`, `intermediate`, and `advance`. Web Development topic definitions use `level: beginner | intermediate | advanced`; its builder maps Beginner to `basic` and Advanced to `advance`. The catalog's `getTopicLevel()` normalizes `basic`/`beginner` and `advance`/`advanced` for filters. Use the existing subject convention rather than inventing new tier values.

`src/data/curriculum.js` combines each subject's exported topic list and adds `subjectId`, `level`, `interactiveTypes`, and `status`. A registered topic needs a unique stable `id` and an exact `subjectId`; these are how search, sidebar selection, app launch, and model/view dispatch stay aligned.

### Topic configuration

The established topic config shape includes:

```js
{
  id, subjectId?, tier, order, iconName, accent,
  category: { en, hi },
  difficulty: { en, hi },
  readTime: { en, hi },
  title: { en, hi },
  description: { en, hi },
  learningFocus: { en, hi },
  realLifeExample: { en, hi },
  interactiveTypes?,
  keywords: { en, hi },
  tags: { en, hi },
  keyParameters,
  analogy: { en, hi },
  sliders,
  presets,
  inBrief,
  quiz,
  activity
}
```

Biology modules use their existing local config conventions. Chemistry and Computer Science commonly use `createInteractiveTopic()` from `src/modules/shared/createInteractiveTopic.js`, which creates defaults from slider `defaultValue`s and derives `keyParameters` and tags. Web Development definitions are bilingual string pairs in `shared/topics.js`; `createWebTopic()` converts them to runtime configs and constructs the `activity` structure. Follow the nearest module's existing pattern.

### Interactive module expectations

For new interactive modules, preserve the current lab contract:

- Three meaningful sliders with stable keys, valid min/max/step/default values, bilingual labels and descriptions, and units/formatting where relevant.
- Three scenario presets whose `values` keys match the module's slider keys.
- A model that recomputes from the current parameter object and produces exactly four telemetry readouts in the shape expected by `TelemetryGrid`.
- Both 2D and 3D views mapped for the same topic ID in the subject registry. Existing reusable views are appropriate when they accurately represent the topic; otherwise implement isolated topic-specific views.
- `inBrief` educational content in both languages: existing keys are `whatHappens`, `whyItMatters`, `homeostasis`, and `examTakeaway`; optional `keyRules` and `commonMistakes` are supported by the learning UI and are expected for newly enriched topics.
- Three bilingual self-check questions, each with options, `correctIndex`, and an explanation.
- A bilingual guided activity with steps and tutor guidance. Preserve applicable report, challenge, starter-code, and project-check fields.
- A concise bilingual `realLifeExample`; the subject registries and curriculum expose it on every topic. `LearningSection.jsx` renders it beside the In Brief cards and falls back to the topic analogy if absent.

The live controls read `topic.sliders` and `topic.presets`. Module parameter state is keyed by topic ID. Model dispatch receives the topic ID, params, and language (`en` or `hi`); the model returns `derived` data and `telemetry`. Do not change these shared interfaces to accommodate one module.

### 2D/3D lifecycle and resource safety

- `Simulation2DView.jsx` resolves the module's lazy canvas map and passes ID, params, play state, speed, language, and reset tick. Shared 2D loops use `ResizeObserver` and `requestAnimationFrame`; cleanup must disconnect observers and cancel animation frames.
- `Simulation3DView.jsx` hosts React Three Fiber's `<Canvas>` and resolves the module's lazy scene map. Its `key={moduleId}` remounts the scene on module change, and an error boundary shows a 2D fallback message when WebGL is unavailable.
- There is no single repository-wide custom Three.js disposal helper. React Three Fiber owns declaratively-created scene objects; if a module manually allocates geometries, materials, textures, renderers, or other GPU resources in an effect, release them in that effect's cleanup. Follow existing explicit `.dispose()` cleanup examples in the Biology 3D scenes.
- Never bypass the simulation host or alter shared Canvas/WebGL setup for a topic-only change.

## 5. Search, Sidebar, and Whole-Card Behavior

`src/data/catalogFilters.js` ranks a title match before metadata and descriptive matches:

1. Exact bilingual title: 500
2. Title starts with query: 400
3. Title contains query: 300
4. Keywords, tags, category, level/tier, or subject title: 200
5. Description, learning/exam focus, and selected In Brief text: 100
6. Other topic text fallback: 25

Matching is case-normalized and accent-normalized. Ties retain curriculum order. The navbar, Explore filters, and sidebar share search/filter state; keep the sidebar's filtering synchronized with the landing catalog. Add searchable domain concepts, abbreviations, and alternate names to the target topic's bilingual keywords/tags rather than changing ranking logic for one module.

The Lab shell is deliberately split into contained panes:

- Outer workspace: fixed viewport height, hidden overflow, column flex layout.
- Navbar: non-shrinking.
- Workspace row: `flex-1 min-h-0 flex overflow-hidden`.
- Sidebar: fixed-width/shrink-safe, contained overflow, desktop-static and mobile drawer.
- Inner topic list: `flex-1 min-h-0 overflow-y-auto overflow-x-hidden`.
- Main content: `flex-1 min-w-0 min-h-0 overflow-y-auto overflow-x-hidden`.

Do not move scrolling to the outer shell or remove the `min-h-0`/shrink containment classes. Desktop sidebar and mobile drawer behavior must remain intact.

Explore topic cards, Simulation showcase cards, guided-path topic rows, and Real Projects cards launch exact topics across all four subjects. Keep their whole-card click target, visible CTA cue, focus treatment, and Enter/Space keyboard activation. If adding another nested control, stop its click/keyboard event from activating the parent card.

## 6. Safe Workflow for Adding or Enriching Topics

1. **Inspect first.** Read this document, `git status --short`, the target subject's neighboring module config/model/view, the subject registry, `src/modules/registry.js`, and the relevant UI helper. Check whether the ID already exists. Never overwrite unrelated or uncommitted work.
2. **Choose the exact subject and unique ID.** Use only `biology`, `chemistry`, `computer-science`, or `web-development`. Preserve existing tier conventions. Do not add Engineering.
3. **Create the topic within its subject extension point.**
   - **Biology:** create `src/modules/biology/<topic-id>/` and follow a neighboring Biology module's `config.js`, `model.js`, `Canvas2D.jsx`, and `Scene3D.jsx` pattern. Add the module and both lazy view mappings to `src/modules/biology/registry.js`.
   - **Chemistry:** create `src/modules/chemistry/<topic-id>/config.js` and `model.js`. Reuse `createInteractiveTopic()` / `computeInteractiveModel()` when appropriate. Add the config/model to `CHEMISTRY_MODULES` and map the ID to both views in `src/modules/chemistry/index.js`. Implement a specialized view only when the shared view is not suitable.
   - **Computer Science:** create `src/modules/computer-science/<topic-id>/config.js` and `model.js`; register both and the 2D/3D mappings in `src/modules/computer-science/index.js`. Keep database and other legacy topics registered.
   - **Web Development:** place the module under `beginner/`, `intermediate/`, or `advanced/` using the existing `<topic-id>/config.js` and `model.js` wrappers. Add bilingual definition data to `src/modules/web-development/shared/topics.js` and register the wrapper/model in the appropriate list in `src/modules/web-development/index.js`. Preserve the builder's level, tier, activity, and bilingual mappings.
4. **Implement and register the model and views.** Use module ID consistently in config, default parameter keys, model dispatch, and both lazy view maps. Ensure model output has four telemetry cards and controls/presets agree on parameter keys. Never implement only one view or leave a stale registry map.
5. **Complete the learning metadata.** Include bilingual title, description, learning focus, keywords/tags, `realLifeExample`, In Brief, three activity steps, tutor guidance, three presets, and three explained MCQs. Add formulas and common mistakes where relevant. Web Development definitions must use their existing paired-string format.
6. **Verify data and launch paths.** Confirm the topic appears once in `CURRICULUM` under the correct subject and level; search its title and a domain-specific keyword; inspect its ordering in search results; confirm sidebar subject/tier grouping and active selection; click anywhere on its Explore/search card and verify the exact topic opens. Preserve Enter/Space launch behavior.
7. **Verify the Lab.** Open both 2D and 3D views; exercise all three sliders and presets; confirm four telemetry values update; switch languages; complete the guided steps and quiz. Check console/runtime errors and cleanup when switching modules/views.
8. **Run project checks.** Run `npm run build` and `git diff --check`. `package.json` currently has no dedicated lint or test script. Report any existing build warning separately from errors.

For a content-only improvement to an already registered topic, edit only that module's config or Web Development definition as appropriate; do not re-register it.

## 7. External AI Prompt Guardrail Template

Copy, fill in the bracketed fields, and give this prompt to Copilot, ChatGPT, Claude, or another coding agent:

```text
Read AI_CONTEXT.md at the repository root before inspecting or editing code.

Task: [describe the exact new topic/content or change]
Target subject: [biology | chemistry | computer-science | web-development]
Target topic ID (if known): [unique-kebab-case-id]
Target level/tier: [basic/beginner | intermediate | advance/advanced]

Safety requirements:
- Inspect the target subject's existing module files and registry first.
- Keep the change limited to this topic and the minimum required subject registry/view-map entries.
- Do not modify unrelated subjects, routing, shared state, search relevance, sidebar layout/scroll containment, whole-card click behavior, simulation hosts, or existing working modules.
- Do not add Engineering tracks or modules.
- Preserve existing IDs and entries; do not replace a subject registry.
- Keep bilingual EN / हिंदी content and the current module contract: three valid sliders, three presets, four live telemetry readouts, 2D and 3D views, In Brief content, guided steps, and three explained self-check questions.
- Reuse existing helpers and neighboring module patterns. Safely clean up any manually allocated canvas/WebGL resources.
- Confirm the module appears in the correct subject, search results, sidebar, and whole-card launch flow.

Before finishing:
1. List the exact files changed and explain how existing behavior was preserved.
2. Run `npm run build`.
3. Run `git diff --check`.
4. Report results and any warnings. Do not claim a check passed unless it ran successfully.
```
