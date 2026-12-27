/* GE3791 site settings. EACH NEW COHORT: edit only this file (see README.md). */
window.SITE = {
  siteUrl: location.origin + "/" + location.pathname.split("/")[1] + "/",   /* read from the address the page is opened at, so the same file works on every copy */
  cohort: "2027–28",
  notice: { en: "", ta: "", until: "" },   // announcement banner on every page. Write the English line and the Tamil line yourself; until = last day to show (yyyy-mm-dd). Leave en blank for no banner.
  examDate: "2027-11-18",          // yyyy-mm-dd
  examLabel: "November 2027 (tentative)",
  tentative: true,                 // true until the approved academic calendar is published: shows "tentative" beside dates; set false then
  examSession: "FN",
  semesterLine: "B.E. Mechanical Engineering, Semester VII, 2027–2028",
  teachStart: "2027-07-02",        // yyyy-mm-dd, first lecture
  teachEnd: "2027-10-04",          // yyyy-mm-dd, last lecture
  teachLabel: "02 Jul 2027 to 04 Oct 2027",
  lectureDays: "Monday, Wednesday and Friday",
  assessWeeks: "09–15 Aug and 13–19 Sep",
  holidayNote: "Holidays will be added from the approved academic calendar.",
  youSaid: [],                     // faculty edits: [{said:"Slides too fast", did:"Added a 2-minute recap each class"}]  (shows up to two on the home page)
  nextCohort: "July 2028",         // shown in the banner between cohorts
  updated: "26 Dec 2026",
  practiceBatches: ["practice-data-b1.js","practice-data-b2.js","practice-data-b3.js"],            // add "practice-data-b1.js" etc. to switch on each reviewed question batch
  examMode: "auto",               // "auto" = the Exam group and exam section appear 21 days before the exam date; true = always on; false = always off
  openers: true,                  // set true to show the golden circle opener (why, how, what) inside each unit card
  maps: true,                     // set true to show the Concept Maps tab (after the content is approved)
  analytics: {                     // anonymous usage counting; leave blank to switch off
    endpoint: "https://script.google.com/macros/s/AKfycbzOJKFQZ0BxcsktswV_71nMJOWoMm_Oenfh5G_RRF2q3USmfxXFD-FewJYxObEYMWBCKg/exec",                  // the same web app URL used in agent.html
    goatcounter: "karthi21c",               // optional: your GoatCounter code, e.g. "ge3791-kcet"
    showCounter: true,             // show "N learners have used this site" on the home page
    counterMin: 25                 // show it only after this many devices
  },
  pattern: [
    ["Time and marks", "3 hours, 100 marks, answer all questions."],
    ["Part A", "10 questions × 2 marks = 20. Two from each unit, in unit order (Q1–2 Unit I, Q3–4 Unit II, Q5–6 Unit III, Q7–8 Unit IV, Q9–10 Unit V)."],
    ["Part B", "5 questions × 13 marks = 65. One either/or question per unit, in unit order (Q11 Unit I … Q15 Unit V). Both choices come from the same unit."],
    ["Part C", "1 question × 15 marks, either/or. It has been a unit essay (Apr 2025, 2026), a long cross-unit question (2024) or a three-part case of 5 marks each (Nov 2025). Unit IV (gender and social discrimination) came in Part C in three of the four papers. Prepare all five units."]
  ]
};
/* Is exam mode on today? Used by the menu, the home page and the unit pages. */
window.hveExamOn=function(){var S=window.SITE||{};if(S.examMode===true)return true;if(S.examMode!=="auto")return false;var d=new Date(S.examDate+"T00:00:00"),t=new Date();t.setHours(0,0,0,0);var n=Math.round((d-t)/864e5);return n<=21&&n>=-1};
