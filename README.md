**English** | [Bahasa Indonesia](README.id.md)

# Economy Adventure

Economy Adventure is a browser-based educational simulation game for fifth-grade elementary school students (about 10 to 12 years old). Its full project title is "Development of a Web-Based Simulation Game Media 'Economy Adventure' to Improve Fifth-Grade Students' Concept Understanding". It teaches the three economic activities (production, distribution, and consumption) from the Indonesian IPAS curriculum, Phase C learning outcome: applying economic activities in the surrounding community.

The game is played in the first person. The student is Zara, who helps Pak Ali and the residents of Desa Sejahtera prepare a Local Products Festival. The economics material is not lectured at the start. Students learn by doing missions, and each mission ends with a short confirmation of the concept. Understanding is assessed inside the game itself, not in a separate test.

Everything runs in the browser. There is no backend and no login, and progress is stored locally on each device.

## Game structure

The game is one continuous story with seven levels.

| Level | Mission | What the student does | Indicator assessed |
|---|---|---|---|
| 1 | Misi Pengamatan | Click village characters to observe what each one does, then answer multiple-choice questions | Interpreting, giving examples |
| 2 | Misi Klasifikasi | Fill in a crossword (TTS), then drag cards into Production, Distribution, or Consumption | Classifying |
| 3 | Petualangan Produksi | Follow how bread is made: order the process steps, then explain in own words | Explaining |
| 4 | Jalur Distribusi | Multi-select questions about similarities and differences | Comparing |
| 5 | Misi Detektif Distribusi | Analyze a case of goods that did not arrive, then draw a conclusion | Concluding |
| 6 | Misi Pasar | Choose needed goods within a limited budget, then summarize | Summarizing |
| 7 | Misi Akhir | Integration mission ("save the festival", 100 loaves of bread) reusing the earlier mechanics | No new indicator |

After level 7 an ending scene shows the total score, a score breakdown for the seven indicators, and, in a collapsible section for teachers and parents, the free-text reflections the student wrote.

### Scoring

Each scored question gives 10 points for a correct answer on the first attempt, 5 points for a correct answer after feedback and a retry, and 0 if the student never gets it right. Reflection text fields are saved but do not affect the score.

## Tech stack

| Part | Technology |
|---|---|
| Game core | Phaser 3 (scenes, drag and drop, scale manager) |
| UI overlay | Svelte 5 (menu, HUD, modals, orientation overlay, quiz, crossword, and reflection panels) |
| Local storage | Dexie (IndexedDB) |
| Build | Vite, Bun |
| Fonts | Fredoka and Nunito via `@fontsource` |
| Hosting plan | Vercel (static) |

Phaser and the Svelte UI communicate through an event emitter in `src/game/eventBridge.js`. Level content is kept in `src/data/`, separate from the game logic.

## Project structure

```
src/
├── game/            # Phaser config, event bridge, scenes (Boot, Preload, Menu, Level1 to Level7, Ending), reusable objects
├── components/      # Svelte UI: HUD, dialog box, quiz, crossword, reflection, summary panels
├── services/        # db.js (Dexie) and progress.js (progress and scoring)
├── data/            # Content per level, indicators, design tokens
└── styles/tokens.css
public/assets/       # Asset folders (characters, ui, bg, level1 to level4, audio)
docs/                # project.md (brief), design.md (design system), task.md (phase checklist)
```

## Getting started

Prerequisite: [Bun](https://bun.sh).

```bash
bun install
bun run dev        # development server
bun run build      # output to dist/
bun run preview    # preview the build
```

No environment variables are needed.

## Status

According to `docs/task.md`, all seven levels, the ending scene, and the score summary are implemented and were tested by automated full playthroughs in Chromium. The asset folders in `public/assets/` are currently empty, so the game uses placeholder graphics. Audio, testing on other browsers and real mid-range phones, and the Vercel deployment are still open items.

## Context

Built for a client, following a written brief and design system kept in `docs/`. See `docs/project.md`, `docs/design.md`, and `docs/task.md` for the full specification.
