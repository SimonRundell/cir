# Unit 11 Cyber Lab

A gamified revision site for Pearson BTEC IT **Unit 11 — Cyber Security & Incident Management**. Students read short notes, then revise actively through six games, a 100-question auto-marked Score Check, and 14 written exam-style questions with a point-by-point answer checker. Progress (XP, level, daily missions) is remembered per device via the browser's local storage — there are no accounts and no server-side data.

Built with React + Vite (JavaScript, no TypeScript), React Router, one plain CSS stylesheet. No backend — the whole thing is a static site.

## Running it

```bash
npm install
npm run dev      # local dev server (Vite's own port)
npm run build    # production build, output in dist/
npm run preview  # serve the production build locally
npm run lint      # oxlint
npm run doctor    # react-doctor diagnostics
```

Deploys as plain static files (e.g. Hostinger). The root `.htaccess` includes the rewrite rule needed so a hard refresh on any page (e.g. `/practice`) still works.

## Project structure

```
src/
  pages/            One component per site section: Home, Learn, Response,
                     Play (games hub), Practice (Score Check + written),
                     Tips, Glossary
  pages/games/       The six revision games (quiz, flashcards, order game,
                     scenario challenge, risk assessor, explain-the-threat)
  pages/practice/    Score Check (100-Q bank) and WrittenPractice (14-Q
                     bank + answer checker)
  data/              All question banks, the glossary, level thresholds
                     and mission list, as plain exported arrays — edit
                     these to change content, no component changes needed
  context/           ProgressContext (XP/levels/localStorage) and
                     ToastContext (the small pop-up confirmations)
  components/        Shared chrome: header/nav, ticker, page tabs, footer
```

Content lives entirely in `src/data/*.js` as plain arrays of objects. Adding, editing or removing a question is a data change only.

## How the levelling system works

Students earn XP from every game, flashcard and exam-practice attempt. XP maps to a Level (1–12, named Cyber Recruit through Cyber Master), and after Level 12 it keeps going forever as "Cyber Legend" ranks, 850 XP apart — there's always a next level to chase. Higher levels unlock longer quizzes and bigger flashcard decks; the Score Check (10/20/30/50/100 questions) and the written-practice bank are **never level-locked** — any student can attempt the full set at any level.

All of this — name, XP, level, best Score Check percentage, which daily mission tasks are done — is stored in the browser's `localStorage` under one key. It is **per device and per browser**, not a login. See the Teaching Notes below for what this means in practice.

---

## Teaching notes (for teachers newer to this unit or this tool)

### What this actually is
A self-marking revision tool, not a teaching sequence on its own. It assumes some prior input from you (a lesson, a video, a textbook chapter) and gives students a way to drill and self-test afterwards. Treat it like a very thorough set of past-paper questions and flashcards, not a replacement for direct teaching of Learning Aims A–D.

### No accounts — what that means for your classroom
There's no login and no central gradebook. A student's progress is saved only in that specific browser, on that specific device. Practically:
- If a student always uses the same college PC/Chromebook (or their own laptop), their Level and XP will be there next time.
- If they move between machines — a different PC room, a shared device, home vs college — **they start again at Level 1** on the new device. This is normal, not a bug. Tell students up front to stick to one device if they want their level to build up, and that it's fine if it doesn't (the content doesn't change).
- You cannot see a class dashboard of who's done what. If you need evidence of revision for tracking purposes, use the "Best Score Check" figure shown on a student's own screen (Home page, under "Your Journey") as a self-reported checkpoint, or set the Score Check/written practice as a task with a screenshot hand-in.
- "Reset my progress" on the Home page wipes a student's saved level/XP on that device (two taps, to avoid accidents). Useful if a shared college machine's saved progress belongs to last year's class.

### No student data leaves the browser
Nothing is sent to a server — there's no backend at all. The only thing stored is a first name (if the student types one in, purely so the page can say "Welcome back, Alex"), their XP/level, and their quiz/mission state. This is a reasonable thing to say to students or parents if asked: no personal data is collected or transmitted.

### Suggested lesson flow
The seven pages are designed to be used roughly in this order per topic, not all at once:
1. **Learn** — short notes, split into the same four tabs as the specification's learning aims (A: Threats & Malware, B: Defences, C: Incident Response, D: Law, Impact & Forensics). Good as homework reading or a starter.
2. **Response** — the six incident-response stages (Preparation → Detection & Analysis → Containment → Eradication → Recovery → Lessons Learned) as a standalone reference. This sequence recurs constantly in the unit's assessment, so it's worth a lesson of its own.
3. **Games** — six short games for active recall. Game 5 (Risk Assessor) and Game 6 (Explain the Threat) are the most exam-technique-focused: they force students into the same reasoning chain (asset → threat → vulnerability → likelihood × impact → control) and the "What → How → Damage → Stop" structure that the mark schemes reward.
4. **Exam Practice** — two different things on one page:
   - **Score Check**: 100 multiple-choice questions across all four aims, instantly marked, any size from 10 to the full 100. Good for a quick low-stakes check at the end of a topic.
   - **Written practice**: 14 scenario-based questions (2 to 8 marks, covering Identify/Describe/Explain/Discuss/Evaluate command words). Students write an answer, the site flags in red what's missing or wrong against the marking points, they fix it, then compare with the model answer. This rewrite step is where the learning happens — encourage students not to skip straight to the model answer.
5. **Tips** — command words, timing, common mistakes, and a 7-day revision sprint plan. Good to point anxious students at directly before an assessment.
6. **Glossary** — a searchable reference of ~27 key terms. Useful as a standing resource rather than something to "teach" directly.

### A caution about the automatic answer-checker
The written-practice checker looks for keywords and phrases in a student's answer (e.g. does their answer on ransomware mention "contain"/"isolate" before "restore"?). It's a useful nudge, not a real examiner: it can be fooled by an answer that uses the right words without real understanding, and it can under-credit a correct answer phrased in an unusual way. Make sure students (and you, if you ever spot-check) understand the model answer and marking points are the actual authority — the red/green checker is just a first pass to help them see gaps before they commit to a final version.

### Common misconceptions this tool targets
If you're newer to teaching this unit, these are the mix-ups the content and games are deliberately built around, because they're the most common exam losses:
- **Virus vs worm vs trojan vs ransomware** — what spreads itself vs what needs a human action vs what encrypts for payment. Game 1 and the flashcards drill this directly.
- **"Install antivirus" as a whole answer** — the site repeatedly pushes layered defences (e.g. filtering + training + MFA for phishing) because a single named control rarely scores well alone.
- **Confusing the CIA triad** — Confidentiality/Integrity/Availability as the lens for "what did this attack actually damage?", used throughout Games 4–6 and the exam practice.
- **Jumping to "restore from backup" first** — exam scenarios almost always want *containment* before recovery; several games and the written-answer checker specifically flag this ordering mistake.
- **Treating recovery as the end of the story** — Lessons Learned is a full, markable stage, not an optional extra, and so is the legal/reporting side (ICO within 72 hours for a personal data breach, Computer Misuse Act 1990 for the attacker).

### If you want to change or add content
No coding knowledge is needed to see what exists — open any file in `src/data/` in a text editor; each is a plain list of questions/terms in a readable format. Editing one safely (matching brackets and quote marks) does need some care, so it's worth asking whoever maintains the code (or a confident colleague) to make the change and test it rather than editing it live. All question banks, the glossary, the mission list and the level thresholds live there, separate from the page layout.

---

## Licence

Released under **Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International (CC BY-NC-SA 4.0)**. In short: you may share and adapt this for non-commercial use, with credit, and anything you build from it must carry the same licence. Full terms: https://creativecommons.org/licenses/by-nc-sa/4.0/

[![CC BY-NC-SA 4.0](https://licensebuttons.net/l/by-nc-sa/4.0/88x31.png)](https://creativecommons.org/licenses/by-nc-sa/4.0/)

Content for Pearson BTEC IT Unit 11. Always check the current Pearson specification and your own teaching materials against this site's notes before relying on them for assessment — this is a revision aid, not a substitute for the specification.
