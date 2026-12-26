# GE3791 Human Values and Ethics: course site

Live at https://karthi21c.github.io/GE3791-HVE/

## Files
| File | Purpose |
|---|---|
| `index.html` | Course page: overview, resources, 35-period schedule, assessment, exam banner |
| `revision.html` | Exam revision: 3-day plan, paper pattern, unit tabs, previous-paper questions |
| `site-config.js` | **Cohort settings**: exam date, session, "last updated", paper pattern |
| `past-papers.js` | **Previous papers** and the "topics that came back" list |
| `key-answers.js` | **Model-answer outlines** for the most repeated questions (the "Top repeated" tab) |
| `materials.js` | **Drive links** to class slides and handouts for each unit tab (view-only files in Google Drive) |
| `key-answers-ta.js` | Tamil gist for the Top repeated answers (same order as `key-answers.js`) |
| `practice.html`, `practice-data.js` | 25-question practice quiz and its questions |
| `quiz.html`, `simulation.html`, `agent.html` | Practice tools |
| `style.css`, `assets/` | Look and logo |

## Each new cohort (about 30 minutes)
1. **Settings**: open `site-config.js`. Change `cohort`, `semesterLine`, `teachStart`, `teachEnd`, `teachLabel`, `lectureDays`, `assessWeeks`, `holidayNote`, `nextCohort`, `examDate` (yyyy-mm-dd), `examLabel`, `examSession`, `updated`. The home page text, the banners (before classes start and after the exam), the exam row in the assessment table and the countdown all update. The site address is read from the page itself and needs no edit.
2. **New paper**: when the university paper is out, open `past-papers.js`, copy the last block in `PAPERS`, change the name and code, and type in the questions. Set `u` to the unit number(s). Then update the `REPEATS` list at the bottom, and review `key-answers.js` so the outlines still match what the papers ask.
3. **Schedule**: the 35-period schedule in `index.html` and the assignment dates are fixed to the 2026 calendar. For a new cohort, regenerate them from the course-plan workbook with the new start date and holidays, and replace the schedule rows. Also change "Teaching dates", the assessment weeks and the "Set on" dates.
4. **Agent**: in the CA Register, clear last year's rows in `Agent_Tasks`, `Agent_PINs` and `Agent_Log`, update `Agent_FAQ`, then run Class agent > Make student PINs. Use a fresh roster and Attendance sheet for the new class.
5. **Check**: open the site on a phone. Test the exam banner, the revision tabs, the quiz and the agent.

## If a change does not show
GitHub Pages can take a few minutes, and phones keep old copies. When you change a `.js` file, also change the `?v=` number after its name in `revision.html`, `practice.html` and `index.html` (for example `v=20261111`), then refresh.

## Rules
- Keep question papers, PDFs and slides in Google Drive as view-only. Do not put downloadable files in this repository (it is public).
- Do not reproduce copyrighted textbooks. Use your own notes and summaries.
- Syllabus changes (a new regulation): update the unit text in `index.html` and the `U` array inside `revision.html`.

## Added in round 4
- key-answers-map.js: the 13-mark answer map (suggested mark split, opening line, common mistake) for each repeated topic, same order as key-answers.js. Review it each year.
- Listen buttons on the Top repeated tab use the phone's own text-to-speech. Tamil needs a Tamil voice installed on the phone; if it is missing, the page says so.
- materials.js now lists one Drive folder per unit. Keep each folder shared "Anyone with the link: Viewer" and switch off download on the files. Files can still be listed by name under `files`.
- When you change any data file, change the `?v=` string in the script tags so phones fetch the new copy.

## Added in round 5: banner and visitor counting
- kcet-banner.jpg is the college letterhead, shown at the top of every page.
- One place for the Apps Script web app URL: SITE.analytics.endpoint in site-config.js. The class agent page and the usage counter both read it, so agent.html no longer needs editing.
- track.js counts anonymously (random device code, no names, no registration numbers, no cookies). Learners can stop counting on their device from the footer link.
- Optional GoatCounter: sign up free at goatcounter.com, then put your site code in SITE.analytics.goatcounter.
- Usage analytics in Apps Script: add Analytics.gs to the same project, replace Code.gs and Agent.gs, redeploy the web app as a new version, then use the menu Usage analytics > Refresh usage summary.
- Each new cohort: set cohort in site-config.js. Usage rows carry the cohort label, so years can be compared.

## K-level rule (decided Nov 2026)
- The five course outcomes keep the K levels printed in the syllabus (CO1 K2, CO2 K3, CO3 K4, CO4 K3, CO5 K4). These are the targets.
- Every class activity and assignment is tagged to the outcome it builds, at or below that outcome's level.
- Only exception: the Unit 5 mini-project, pitched at K5 and shown as a stretch task under CO4.
- Each year, when you add or change an activity, check its tag against this rule before publishing.

## Practice quiz: modes, badges, weekly board, question batches
- Modes: Practice (25 questions), Exam mode (20 questions in 20 minutes, answers at the end), Weak-unit set (10 questions from the weakest unit).
- Progress, streak and badges are kept on the learner's phone. The quiz favours questions the learner has not yet seen.
- Weekly board (optional, anonymous): the learner joins with a nickname. Points: 10 for each active day, 5 per attempt (3 a day at most), 10 once a day for a new personal best. It resets every Monday (IST). Needs the web app URL in site-config.js.
- Hide a nickname: Usage analytics > Hide a nickname from the weekly board (adds it to the sheet LB_Hidden; delete the row to show it again).
- Question bank: practice-data.js holds ids 1 to 25. New batches are separate files (practice-data-b1.js has ids 26 to 50). A batch goes live only when its file name is listed in practiceBatches in site-config.js. Never reuse or renumber an id: the "most missed questions" report relies on it.
- Adding a batch next year: copy practice-data-b1.js, give new ids, add the file name to practiceBatches.

- Batch 2 (practice-data-b2.js, ids 51 to 75) is ready. To switch both batches on: practiceBatches: ["practice-data-b1.js", "practice-data-b2.js"]. Keep the review workbook for each batch with the course records.
- For each new cohort, a lighter routine works well: read "Most missed practice questions" in Usage_Summary, then replace or reword the five weakest or unclear questions in their batch file and keep every id the same. Add new questions as a new batch with fresh ids.

- Batch 3 (practice-data-b3.js, ids 76 to 100) completes the bank of 100. Full switch-on: practiceBatches: ["practice-data-b1.js", "practice-data-b2.js", "practice-data-b3.js"].

## Concept maps (mindmap.html)
- Hidden by default. In site-config.js set `maps: true` only after you have reviewed GE3791_ConceptMaps_Review.xlsx (Tamil included). The Concept maps link then appears in the home-page menu.
- Content is in mindmap-data.js (five units, groups, words, Tamil gloss, plain meaning, link words). Edit the text there; keep the ids (u1n1, u1b1 ...) unchanged because the usage report uses them.
- Printable PDFs are in maps/ (answer map and blank worksheet for each unit).
- Learner progress is kept only in the browser (key hve_mm). Anonymous events: mmv, mm, mmx. After changing words, regenerate agent/MapLabels.gs so the usage summary names the hardest words.
- Apps Script: replace Analytics.gs and add MapLabels.gs, then Refresh usage summary.

## My passport (added Dec 2026)
- passport.html: private on-phone record. Four stamps per unit (revised key points, explored the map, filled the map, practised the quiz; two stamps if maps are off), ranks Seeker (0-39%), Thinker (40-79%), Changemaker (80%+), and four effort badges. Reads existing keys (hve_p, hve_mm, hve_g, hve_today). Sends nothing, carries no marks.

## Offline copy and notes (added Dec 2026)
- sw.js saves a small core on the first visit; the "Save for offline" button on the home page saves all pages (about 0.4 MB, no PDFs). Online, students always get the latest files. New page or script: add its name to PACK_FILES in sw.js.
- offline.js shows "You said, we did" (fill `youSaid` in site-config.js) and a welcome-back line after 3 days away. Nothing is sent.

## Class vote on dilemmas (added Dec 2026)
- vote.html + vote-data.js: ten dilemmas (two per unit) for the projector or a phone. Read, vote with hand counters, talk for 60 seconds, vote again, then a before/after chart and the syllabus idea. Counts stay on the screen, nothing is sent. Unit IV dilemmas use an eyes-closed vote. Add a dilemma by adding a block to vote-data.js (new id, never reuse). Tamil on/off and big-text buttons are on the page.

## After class: exit ticket and Last week's 3 (added Dec 2026)
- ticket.html: a 60-second exit ticket (how sure, one clear idea, one unclear, one check question from the practice bank) and "Last week's 3" (three questions from units the student has met, chosen by calendar week, no marks). Kept on the phone in hve_exit and hve_l3; nothing is sent. "Copy for my teacher" shares the text if the student wishes. Passport gains the Reflector badge after three tickets. On Fridays the home card links to this page.

## Campus story (added Dec 2026)
- story.html + story-data.js: five episodes on one fictional college campus, one per unit. Read, pause and think, then the syllabus idea is revealed. Listen in English and Tamil, Tamil on/off. Kept on the phone (hve_story); nothing is sent. Edit episodes in story-data.js.

## Unit IV private role-play (added Dec 2026)
- roleplay.html + roleplay-data.js: "The committee hearing", a fictional case. Choose a role, write what that person needs, think as the committee in four steps, tick what a fair process needs, reflect. Kept on the phone only (hve_rp) with a Clear my notes button and a safety note pointing to the Guidance and Counselling Cell. No marks, nothing sent. Linked from Episode 4 of the campus story.

## Grouped menu and unit openers (added Dec 2026)
- The home menu is grouped into Course, Learn, Practise and Exam drop-downs plus My passport. Add a page by adding a link inside the matching group in index.html.
- openers.js + openers-data.js show the approved golden circle opener (hook, why, how, what, remember, reflect, English and Tamil) inside each unit card. Switch off with `openers: false` in site-config.js.

## Course-first structure (added Dec 2026)
- Menu groups: Course, Units, Learn together, Practise, Exam, My passport. The Exam group, the exam section and the exam revision block on the home page show only when `examMode: true` in site-config.js. Switch it on about three weeks before the end-semester exam.
- syllabus.html (R2021 objectives, units, reading texts, outcomes, references) and orientation.html (Day 0 steps and a 10-question starter check, kept on the phone as `hve_diag`).

## Unit pages, shared menu and view options (added Dec 2026)
- unit1.html to unit5.html are thin shells; unit.js builds them from unit-data.js (plain-words topics and reading guides, add Tamil in the `ta` fields after review), openers-data.js, mindmap-data.js (key words with Tamil and Listen), story-data.js, vote-data.js, materials.js and the practice bank. Period ticks are kept on the phone as `hve_up`, unit quiz results as `hve_uq`, reflections as `hve_ur`.
- nav.js is the ONLY place the menu is edited. It builds the menu on every page, the view options (Tamil first, bigger text, high contrast) and the first-visit card.
- `examMode: "auto"` shows the Exam group and exam section 21 days before `examDate`. Use true or false to force it.
- End check: orientation.html?mode=end repeats the Day 0 ten questions and compares with the start (`hve_diag2`).
- The passport has a fifth stamp, "Unit periods done" (6 of 7 ticks).
