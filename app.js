/* =========================================================
   Google Antigravity Hebrew Guide — Interactive App Logic
   ========================================================= */

const LESSONS = [
  {
    id: 'lesson-1',
    number: 'שיעור 01',
    duration: '4 דקות קריאה',
    title: 'מה זה Google Antigravity ואיך הוא שונה מצ׳אט רגיל?',
    intro:
      'בניגוד לצ׳אט AI רגיל שרק מציע קטעי קוד להעתקה, Google Antigravity הוא סוכן פיתוח אוטונומי שפועל ישירות בתוך סביבת העבודה: הוא קורא את הפרויקט, מתכנן שינויים, עורך קבצים, מריץ פקודות בטרמינל ובודק את התוצאה בעצמו.',
    points: [
      {
        title: 'גישה מלאה לקודבייס',
        text: 'הסוכן חוקר קבצים, תלויות והיסטוריית Git במקום לנחש מה יש לך בפרויקט.',
      },
      {
        title: 'ביצוע ואימות אמיתי',
        text: 'הוא מריץ build, לינטר ובדיקות אוטומטיות, רואה שגיאות ומתקן אותן לפני שהוא מחזיר תשובה.',
      },
      {
        title: 'עבודה עם דפדפן וטרמינל',
        text: 'מעבר לכתיבת קוד, Antigravity יודע להפעיל שרת מקומי, לבדוק ממשקים בדפדפן ולעבוד עם GitHub.',
      },
    ],
    compare: {
      bad: '״תכתוב לי קוד לדף בית של אתר ב-React״ — תקבל דוגמה גנרית שלא מכירה את המבנה והספריות שלך.',
      good: '״בדוק את המבנה של stock-dashboard/src/App.jsx, הוסף פילטר חיפוש מהיר לטבלה והרץ npm run build לאימות.״',
    },
    codeTitle: 'דוגמה להנחיית פתיחה אפקטיבית',
    code: `בדוק את קבצי הפרויקט בתיקייה הנוכחית, הסבר בקצרה את הארכיטקטורה,
ואז הצע תוכנית עבודה לשיפור ביצועי הטבלה הראשית לפני שאתה עורך קבצים.`,
    tip: 'טיפ מפתח: תחשוב על Antigravity כעל מהנדס תוכנה שעובד איתך ב-Pair Programming — תן לו הקשר, מטרה וקריטריון הצלחה ברור.',
  },
  {
    id: 'lesson-2',
    number: 'שיעור 02',
    duration: '5 דקות קריאה',
    title: 'זרימת עבודה נכונה: תכנון, Artifacts ואימות',
    intro:
      'הסוד לתוצאות מדויקות במשימות גדולות הוא לא לקפוץ מיד לקוד. ב-Antigravity עובדים בשלושה שלבים ברורים: תכנון (Plan), ביצוע מדורג (Execute) ואימות תוצאה (Verify).',
    points: [
      {
        title: 'Implementation Plan',
        text: 'בשינויים מורכבים, בקש מהסוכן להציג תוכנית מסודרת (אילו קבצים ישתנו ומה ההיגיון) לפני הביצוע.',
      },
      {
        title: 'Artifacts מובנים',
        text: 'מסמכי סיכום, דיאגרמות ודוחות שהסוכן מייצר ונשמרים לצד השיחה במקום להיאבד בתוך צ׳אט ארוך.',
      },
      {
        title: 'אימות אוטומטי (Verification)',
        text: 'ודא שהסוכן מריץ בדיקות, קומפילציה או תצוגה חיה לפני שמסמנים משימה כ״הושלמה״.',
      },
    ],
    compare: {
      bad: '״שכתב את כל הבאקנד ותעלה לפרודקשן״ — מסוכן, לא שקוף וקשה לבקרה.',
      good: '״הצג תוכנית לשינוי נתיב /api/rank תוך שמירה על תאימות לאחור, בצע את השינוי, בדוק עם py_compile ועצור לפני push.״',
    },
    codeTitle: 'תבנית עבודה דו-שלבית למשימה גדולה',
    code: `/plan
אני רוצה להוסיף מערכת שמירת רשימות ב-localStorage.
1. הצג קודם אילו קבצים ורכיבים ישתנו.
2. רק לאחר שאאשר — יישם את השינויים ובדוק עם npm run build.`,
    tip: 'תמיד אפשר לעצור, לדייק סעיף בתוכנית ורק אז לאשר ביצוע — זה חוסך 80% מהתיקונים המאוחרים.',
  },
  {
    id: 'lesson-3',
    number: 'שיעור 03',
    duration: '4 דקות קריאה',
    title: 'שליטה בפקודות Slash Commands',
    intro:
      'פקודות Slash הן קיצורי דרך חכמים שמשנים את אופן הפעולה של Antigravity כבר מההודעה הראשונה — החל מתכנון מעמיק, דרך עבודה אוטונומית ממושכת ועד תזמון משימות חוזרות.',
    points: [
      {
        title: '/plan ו-/grill-me',
        text: 'מצוינים כשיש דרישות מורכבות או החלטות עיצוב לא סגורות ורוצים שהסוכן ישאל שאלות ממוקדות לפני הקוד.',
      },
      {
        title: '/goal ו-/teamwork',
        text: 'למשימות ארוכות שדורשות התמדה עד לעמידה מלאה ביעד או חלוקת עבודה בין כמה סוכנים.',
      },
      {
        title: '/browser ו-/schedule',
        text: 'לפעולות אינטראקטיביות בדפדפן (בדיקת UI, טפסים) או תזמון בדיקות ודוחות קבועים.',
      },
    ],
    compare: {
      bad: 'בקשה עמומה למשימה ענקית בלי מסגרת עבודה ברורה.',
      good: 'שימוש ב-/grill-me כדי ליישר קו על כל החלטת ארכיטקטורה תוך 2 דקות, ואז ביצוע נקי.',
    },
    codeTitle: 'דוגמאות לשימוש יומיומי',
    code: `/grill-me אני רוצה לבנות מערכת התראות למניות — שאל אותי את השאלות החשובות לפני שנתחיל.
/browser פתח את האתר המקומי ובדוק שכל הכפתורים עובדים במובייל.`,
    tip: 'גלול מטה לחלק ״פקודות Slash״ כדי לסנן את כל הפקודות ולהעתיק דוגמאות מוכנות.',
  },
  {
    id: 'lesson-4',
    number: 'שיעור 04',
    duration: '5 דקות קריאה',
    title: 'סוכני משנה (Subagents) ו-Skills לשימוש חוזר',
    intro:
      'כשהמשימה דורשת מחקר רחב בקוד, עבודה מול דפדפן או ציות לכללים קבועים של הצוות — Antigravity נעזר בסוכני משנה ייעודיים וב-Skills.',
    points: [
      {
        title: 'סוכן מחקר (Research)',
        text: 'סורק עשרות קבצים ומסכם ממצאים בלי להעמיס על ההקשר של השיחה הראשית.',
      },
      {
        title: 'סוכן דפדפן (Browser)',
        text: 'מנווט באתרים חיים, לוחץ על כפתורים, ממלא טפסים ומאמת שהממשק נראה ועובד נכון.',
      },
      {
        title: 'Skills (קבצי SKILL.md)',
        text: 'מדריכי הנחיות שמורים (כמו עיצוב UI, הגדרת סביבה או עבודה עם GitHub) שהסוכן טוען אוטומטית כשהמשימה רלוונטית.',
      },
    ],
    compare: {
      bad: 'להסביר מחדש בכל שיחה איך להרים את סביבת הפיתוח, איך להריץ טסטים ואיך לעצב קומפוננטות.',
      good: 'לשמור Skill מותאם לפרויקט פעם אחת, ולקבל התנהגות אחידה ועקבית בכל שיחה עתידית.',
    },
    codeTitle: 'מבנה מינימלי של SKILL.md',
    code: `---
name: project-release
description: Run lint, build, and verify deployment checklist before releasing.
---
# Release Checklist
1. Run \`npm run lint\` and \`npm run build\`.
2. Verify RTL alignment on Hebrew labels and LTR on numbers.
3. Summarize modified files before asking to push.`,
    tip: 'Skills הופכים ידע אישי ונהלי צוות ליכולת קבועה של הסוכן.',
  },
  {
    id: 'lesson-5',
    number: 'שיעור 05',
    duration: '5 דקות קריאה',
    title: 'כתיבת פרומפטים מנצחים (Prompt Lab)',
    intro:
      'פרומפט טוב ל-Antigravity לא חייב להיות ארוך — הוא צריך להיות ספציפי. ארבעה מרכיבים קטנים משדרגים כמעט כל בקשה: הקשר, מטרה, אילוצים ואופן בדיקה.',
    points: [
      {
        title: '1. הקשר (Context)',
        text: 'ציין באיזה מאגר, קובץ או מסך מדובר (למשל: ״ב-backend/app.py בנתיב /api/rank״).',
      },
      {
        title: '2. מטרה מדידה (Goal)',
        text: 'הגדר מה בדיוק צריך להשתנות ומה ההתנהגות הרצויה במקרי קצה.',
      },
      {
        title: '3. אילוצים (Constraints)',
        text: 'ציין מה אסור לשבור: תאימות לאחור, עיצוב קיים, RTL או איסור על שינוי תלויות.',
      },
    ],
    compare: {
      bad: '״הטבלה לא נראית טוב בעברית ויש באג בהמלצות, תתקן.״',
      good: '״הוסף dir="ltr" לציונים ולאחוזים, יישר תאים עם align-top כשה-AI נפתח, וכייל את ההמלצות כך שציון מתחת ל-60% לא יסומן כ-Buy.״',
    },
    codeTitle: 'נוסחת 4 השורות לפרומפט חד',
    code: `הקשר: בריפו owner/repo בקובץ src/App.jsx
מטרה: הוסף התראה ברורה כשסימול לא נמצא במקום מסך ריק.
אילוצים: שמור על תאימות לאחור של ה-API ותמיכה מלאה ב-RTL.
אימות: הרץ npm run build וודא שאין שגיאות.`,
    tip: 'כאשר מדווחים על באג, תיאור של ״מה לחצתי -> מה ציפיתי שיקרה -> מה קרה בפועל״ חותך בחצי את זמן האיתור.',
  },
  {
    id: 'lesson-6',
    number: 'שיעור 06',
    duration: '4 דקות קריאה',
    title: 'אינטגרציה עם GitHub, טרמינל ואבטחה',
    intro:
      'Antigravity עובד בצורה טבעית עם Git ו-GitHub: פתיחת מאגרים, יצירת ענפים, Commit/Push, פתיחת PR ופרסום ל-GitHub Pages — תוך הקפדה על כללי אבטחה בסיסיים.',
    points: [
      {
        title: 'שליטה ב-Commit ו-Push',
        text: 'תוכל לבקש מהסוכן להשאיר שינויים מקומית לבדיקה שלך, או לאשר לו לדחוף ישירות לענף.',
      },
      {
        title: 'שמירה על סודות (Secrets)',
        text: 'לעולם אל תדביק מפתחות API או סיסמאות בקוד שנדחף למאגר ציבורי; השתמש במשתני סביבה.',
      },
      {
        title: 'תאימות לפריסות (Vercel / Render / Pages)',
        text: 'שים לב ל-Deployments ולסטטוסים ב-GitHub כדי לוודא שגם ה-Frontend וגם ה-Backend מעודכנים.',
      },
    ],
    compare: {
      bad: 'שמירת סיסמאות ומפתחות API בקובץ קוד ציבורי או דחיפה בלי לבדוק build.',
      good: 'שימוש במשתני סביבה (os.getenv), הרצת build/lint לפני commit, ואימות פריסה לאחר push.',
    },
    codeTitle: 'פקודת עבודה נקייה מול GitHub',
    code: `בדוק git diff, הרץ את הבדיקות וה-build,
צור commit עם הודעה תיאורית ודחוף לענף main.
לאחר מכן בדוק שסטטוס ה-GitHub Pages פעיל.`,
    tip: 'במאגרים עם פריסה אוטומטית (כמו Vercel או GitHub Pages), תמיד כדאי לבדוק את כתובת האתר החי מיד אחרי ה-push.',
  },
];

const SLASH_COMMANDS = [
  {
    cmd: '/plan',
    category: 'planning',
    categoryLabel: 'תכנון',
    desc: 'מבקש מהסוכן לגבש תוכנית פעולה מדורגת לפני ביצוע שינויים בקוד מורכב.',
    example: '/plan הוסף מערכת אימות משתמשים והצג תוכנית קבצים לפני היישום.',
  },
  {
    cmd: '/grill-me',
    category: 'planning',
    categoryLabel: 'תכנון',
    desc: 'מפעיל ראיון קצר שבו הסוכן שואל שאלות ממוקדות כדי לסגור החלטות עיצוב וארכיטקטורה.',
    example: '/grill-me אני רוצה לבנות דשבורד מעקב הוצאות — שאל אותי מה שצריך כדי לדייק את התכנון.',
  },
  {
    cmd: '/goal',
    category: 'execution',
    categoryLabel: 'ביצוע ואוטומציה',
    desc: 'מתאים למשימות ארוכות ומעמיקות שבהן הסוכן ממשיך לעבוד ולאמת עד להשגה מלאה של היעד.',
    example: '/goal שדרג את כל הבדיקות בבאקנד עד שכל ה-suite יעבור ב-100%.',
  },
  {
    cmd: '/teamwork',
    category: 'execution',
    categoryLabel: 'ביצוע ואוטומציה',
    desc: 'מפעיל צוות סוכנים מתואם לפרויקטים רחבי היקף שאפשר לחלק למשימות מקבילות.',
    example: '/teamwork בנה אפליקציית פול-סטאק עם API, ממשק משתמש וסט בדיקות.',
  },
  {
    cmd: '/schedule',
    category: 'execution',
    categoryLabel: 'ביצוע ואוטומציה',
    desc: 'מתזמן הרצה חד-פעמית או חוזרת (Cron) של בדיקות, דוחות או תזכורות.',
    example: '/schedule כל יום ראשון ב-09:00 בדוק אם יש PRs פתוחים ודווח לי.',
  },
  {
    cmd: '/browser',
    category: 'browser',
    categoryLabel: 'דפדפן ומחקר',
    desc: 'מפעיל את סוכן הדפדפן לניווט באתרים חיים, בדיקת UI אינטראקטיבית ואימות חזותי.',
    example: '/browser פתח את האתר שלי ובדוק שטופס יצירת הקשר עובד גם במסך צר.',
  },
];

const QUIZ_QUESTIONS = [
  {
    question: 'אתה עומד לבצע שינוי גדול שנוגע ב-8 קבצים ומשנה את מבנה ה-API. מה הצעד החכם ביותר?',
    options: [
      'לבקש מהסוכן לשכתב הכול מיד ולדחוף ל-main בלי לעצור',
      'להשתמש ב-/plan כדי לאשר קודם תוכנית עבודה ברורה ורק אז ליישם',
      'להעתיק קובץ אחד לצ׳אט ולבקש ניחוש לגבי שאר הקבצים',
    ],
    correct: 1,
    explanation: 'בשינויים נרחבים, תכנון מראש עם /plan מונע אי-הבנות ומאפשר לדייק את הכיוון לפני שהקוד משתנה.',
  },
  {
    question: 'איזה פרומפט יניב תוצאה מדויקת יותר לתיקון באג בממשק עברי?',
    options: [
      '״האתר שבור בעברית, סדר את זה״',
      '״תעשה שהאתר יהיה יפה יותר״',
      '״ב-App.jsx הוסף dir="ltr" לציונים ולאחוזים, ו-align-top לתאי הטבלה כשה-AI נפתח״',
    ],
    correct: 2,
    explanation: 'פרומפט שמציין קובץ, סימפטום מדויק והתנהגות רצויה חוסך סבבי הבהרות ומייצר תיקון מדויק.',
  },
  {
    question: 'מתי כדאי לשמור Skill (קובץ SKILL.md) בפרויקט?',
    options: [
      'כשיש תהליך חוזר (כמו בדיקות, עיצוב או תהליך Release) שרוצים שהסוכן יפעל לפיו בכל שיחה',
      'רק לשמירת סיסמאות ומפתחות API',
      'כדי להחליף את קובץ ה-package.json',
    ],
    correct: 0,
    explanation: 'Skills מרכזים הנחיות עבודה חוזרות וסטנדרטים של הפרויקט כך שהסוכן מיישם אותם בעקביות.',
  },
  {
    question: 'איך מומלץ לטפל במפתח API סודי שהקוד שלך צריך?',
    options: [
      'להדביק אותו ישירות בקוד ולדחוף ל-GitHub ציבורי',
      'להשתמש במשתני סביבה (env) ולא לשתף סודות גלויים בצ׳אט או בקוד',
      'לכתוב אותו בתוך ה-README.md',
    ],
    correct: 1,
    explanation: 'מפתחות API וסיסמאות שייכים למשתני סביבה או למנהל סודות מאובטח — לעולם לא בקוד גלוי.',
  },
  {
    question: 'לאחר ש-Antigravity סיים לערוך קוד ב-React, מה מוודא שהשינוי באמת תקין?',
    options: [
      'להסתפק בקריאה חזותית של הקוד בלי להריץ כלום',
      'הרצת npm run build / lint ובדיקת הפונקציונליות בפועל',
      'מחיקת תיקיית node_modules',
    ],
    correct: 1,
    explanation: 'אימות אוטומטי באמצעות build, לינטר ובדיקות תופס שגיאות תחביר, ייבוא ולוגיקה לפני שהקוד עולה לאוויר.',
  },
  {
    question: 'יש לך משימה שמצריכה פתיחת אתר חי, לחיצה על כפתורים ואימות שהממשק מגיב. באיזה כלי/פקודה תיעזר?',
    options: [
      'בסוכן הדפדפן (/browser)',
      'ב-git status בלבד',
      'בשינוי שם הקובץ README.md',
    ],
    correct: 0,
    explanation: 'סוכן הדפדפן (/browser) מיועד במיוחד לאינטראקציה חיה עם דפי אינטרנט ובדיקת ממשקים.',
  },
];

// State
const STORAGE_PROGRESS_KEY = 'agGuideCompletedLessons';
const STORAGE_THEME_KEY = 'agGuideTheme';
const STORAGE_QUIZ_BEST_KEY = 'agGuideQuizBest';

let activeLessonId = LESSONS[0].id;
let completedLessons = loadCompletedLessons();
let activeCommandFilter = 'all';
let commandSearchTerm = '';
let quizIndex = 0;
let quizScore = 0;
let quizAnswered = false;

function loadCompletedLessons() {
  try {
    const raw = localStorage.getItem(STORAGE_PROGRESS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveCompletedLessons() {
  try {
    localStorage.setItem(STORAGE_PROGRESS_KEY, JSON.stringify(completedLessons));
  } catch {}
}

// Theme
function initTheme() {
  let saved = null;
  try {
    saved = localStorage.getItem(STORAGE_THEME_KEY);
  } catch {}
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const theme = saved || (prefersDark ? 'dark' : 'light');
  applyTheme(theme);

  const toggleBtn = document.getElementById('themeToggle');
  toggleBtn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try {
      localStorage.setItem(STORAGE_THEME_KEY, next);
    } catch {}
  });
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const icon = document.getElementById('themeIcon');
  if (icon) {
    icon.textContent = theme === 'dark' ? '☀' : '☾';
  }
}

// Reading Progress Bar
function initReadingProgress() {
  const fill = document.getElementById('readingProgressFill');
  window.addEventListener('scroll', () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
    fill.style.width = `${pct}%`;
  }, { passive: true });
}

// Progress Indicators
function updateProgressUI() {
  const count = completedLessons.length;
  const total = LESSONS.length;
  const pct = Math.round((count / total) * 100);

  const headerText = document.getElementById('headerProgressText');
  const heroLabel = document.getElementById('heroProgressLabel');
  const heroFill = document.getElementById('heroProgressFill');

  if (headerText) headerText.textContent = `${count}/${total}`;
  if (heroLabel) heroLabel.textContent = `${pct}%`;
  if (heroFill) heroFill.style.width = `${pct}%`;
}

// Copy helper
async function copyText(text, buttonEl, defaultLabel = 'העתק') {
  try {
    await navigator.clipboard.writeText(text);
    if (buttonEl) {
      buttonEl.textContent = 'הועתק ✓';
      setTimeout(() => {
        buttonEl.textContent = defaultLabel;
      }, 1800);
    }
    return true;
  } catch {
    return false;
  }
}

// Curriculum Rendering
function renderLessonNav() {
  const nav = document.getElementById('lessonNav');
  nav.innerHTML = '';

  LESSONS.forEach((lesson) => {
    const isCompleted = completedLessons.includes(lesson.id);
    const isActive = lesson.id === activeLessonId;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `lesson-tab${isActive ? ' active' : ''}${isCompleted ? ' completed' : ''}`;
    btn.innerHTML = `
      <span class="lesson-tab-title">
        <span class="lesson-tab-num">${lesson.number} · ${lesson.duration}</span>
        <span class="lesson-tab-name">${lesson.title}</span>
      </span>
      <span class="lesson-status" aria-hidden="true">${isCompleted ? '✓' : ''}</span>
    `;
    btn.addEventListener('click', () => {
      activeLessonId = lesson.id;
      renderLessonNav();
      renderLessonStage();
    });
    nav.appendChild(btn);
  });
}

function renderLessonStage() {
  const stage = document.getElementById('lessonStage');
  const idx = LESSONS.findIndex((l) => l.id === activeLessonId);
  const lesson = LESSONS[idx] || LESSONS[0];
  const isCompleted = completedLessons.includes(lesson.id);
  const nextLesson = LESSONS[idx + 1];

  const pointsHtml = lesson.points
    .map(
      (p) => `
      <div class="point-card">
        <h4>${p.title}</h4>
        <p>${p.text}</p>
      </div>
    `
    )
    .join('');

  stage.innerHTML = `
    <div class="lesson-meta-bar">
      <span class="lesson-badge">${lesson.number} · ${lesson.duration}</span>
      <button id="toggleCompleteBtn" type="button" class="btn btn-sm ${isCompleted ? 'btn-success' : 'btn-secondary'}">
        ${isCompleted ? '✓ השיעור הושלם' : 'סמן שיעור כהושלם'}
      </button>
    </div>

    <h3>${lesson.title}</h3>
    <p class="lesson-intro">${lesson.intro}</p>

    <div class="lesson-points">${pointsHtml}</div>

    <div class="compare-grid">
      <div class="compare-box bad">
        <div class="compare-label">פחות מומלץ</div>
        <p class="compare-text">${lesson.compare.bad}</p>
      </div>
      <div class="compare-box good">
        <div class="compare-label">כך עושים זאת נכון</div>
        <p class="compare-text">${lesson.compare.good}</p>
      </div>
    </div>

    <div class="code-block">
      <div class="code-header">
        <span>${lesson.codeTitle}</span>
        <button id="copyLessonCodeBtn" type="button" class="copy-btn">העתק</button>
      </div>
      <pre>${escapeHtml(lesson.code)}</pre>
    </div>

    <div class="callout">${lesson.tip}</div>

    <div class="lesson-footer">
      <span style="font-size:0.86rem; color: var(--text-muted);">
        שיעור <span dir="ltr">${idx + 1}/${LESSONS.length}</span>
      </span>
      <div style="display:flex; gap:10px; flex-wrap:wrap;">
        ${
          idx > 0
            ? `<button id="prevLessonBtn" type="button" class="btn btn-secondary btn-sm">לשיעור הקודם</button>`
            : ''
        }
        ${
          nextLesson
            ? `<button id="nextLessonBtn" type="button" class="btn btn-primary btn-sm">לשיעור הבא: ${nextLesson.number}</button>`
            : `<a href="#quiz" class="btn btn-primary btn-sm">עבור לבוחן הידע</a>`
        }
      </div>
    </div>
  `;

  document.getElementById('toggleCompleteBtn').addEventListener('click', () => {
    if (completedLessons.includes(lesson.id)) {
      completedLessons = completedLessons.filter((id) => id !== lesson.id);
    } else {
      completedLessons.push(lesson.id);
    }
    saveCompletedLessons();
    updateProgressUI();
    renderLessonNav();
    renderLessonStage();
  });

  const copyBtn = document.getElementById('copyLessonCodeBtn');
  copyBtn.addEventListener('click', () => copyText(lesson.code, copyBtn, 'העתק'));

  const prevBtn = document.getElementById('prevLessonBtn');
  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      activeLessonId = LESSONS[idx - 1].id;
      renderLessonNav();
      renderLessonStage();
    });
  }

  const nextBtn = document.getElementById('nextLessonBtn');
  if (nextBtn && nextLesson) {
    nextBtn.addEventListener('click', () => {
      if (!completedLessons.includes(lesson.id)) {
        completedLessons.push(lesson.id);
        saveCompletedLessons();
        updateProgressUI();
      }
      activeLessonId = nextLesson.id;
      renderLessonNav();
      renderLessonStage();
    });
  }
}

// Slash Commands Explorer
function initCommandsExplorer() {
  const filters = document.getElementById('commandFilters');
  const searchInput = document.getElementById('commandSearch');

  filters.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-pill');
    if (!btn) return;
    activeCommandFilter = btn.dataset.filter;
    filters.querySelectorAll('.filter-pill').forEach((el) => el.classList.remove('active'));
    btn.classList.add('active');
    renderCommands();
  });

  searchInput.addEventListener('input', (e) => {
    commandSearchTerm = e.target.value.trim().toLowerCase();
    renderCommands();
  });

  renderCommands();
}

function renderCommands() {
  const grid = document.getElementById('commandsGrid');
  const filtered = SLASH_COMMANDS.filter((item) => {
    const matchesFilter = activeCommandFilter === 'all' || item.category === activeCommandFilter;
    const matchesSearch =
      !commandSearchTerm ||
      item.cmd.toLowerCase().includes(commandSearchTerm) ||
      item.desc.toLowerCase().includes(commandSearchTerm) ||
      item.example.toLowerCase().includes(commandSearchTerm);
    return matchesFilter && matchesSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<p style="color: var(--text-muted);">לא נמצאו פקודות התואמות לחיפוש.</p>`;
    return;
  }

  grid.innerHTML = '';
  filtered.forEach((item) => {
    const card = document.createElement('div');
    card.className = 'command-card';
    card.innerHTML = `
      <div>
        <div class="command-top">
          <span class="command-code" dir="ltr">${item.cmd}</span>
          <span class="command-tag">${item.categoryLabel}</span>
        </div>
        <p class="command-desc" style="margin-top: 12px;">${item.desc}</p>
      </div>
      <div>
        <div class="command-example">${escapeHtml(item.example)}</div>
        <button type="button" class="btn btn-secondary btn-sm" style="margin-top: 10px; width: 100%;">העתק דוגמה</button>
      </div>
    `;
    const btn = card.querySelector('button');
    btn.addEventListener('click', () => copyText(item.example, btn, 'העתק דוגמה'));
    grid.appendChild(card);
  });
}

// Interactive Prompt Builder
function initPromptBuilder() {
  const taskType = document.getElementById('pbTaskType');
  const repo = document.getElementById('pbRepo');
  const goal = document.getElementById('pbGoal');
  const optPlan = document.getElementById('optPlan');
  const optVerify = document.getElementById('optVerify');
  const optRtl = document.getElementById('optRtl');
  const optCommit = document.getElementById('optCommit');
  const preview = document.getElementById('promptPreview');
  const copyBtn = document.getElementById('copyPromptBtn');
  const feedback = document.getElementById('copyPromptFeedback');

  const TASK_LABELS = {
    feature: 'יישום פיצ׳ר חדש',
    bug: 'איתור ותיקון באג',
    ui: 'שיפור עיצוב וממשק משתמש (UI/UX)',
    refactor: 'רפקטורינג ושיפור ביצועים',
    tests: 'כתיבה והרחבה של בדיקות אוטומטיות',
  };

  function updatePrompt() {
    const prefix = optPlan.checked ? '/plan\n' : '';
    const lines = [
      `${prefix}סוג משימה: ${TASK_LABELS[taskType.value]}`,
      `סביבה / ריפו: ${repo.value.trim() || 'הפרויקט הנוכחי'}`,
      `מטרה: ${goal.value.trim() || 'תאר כאן את המטרה המדויקת'}`,
    ];

    const rules = [];
    if (optPlan.checked) rules.push('הצג תוכנית עבודה קצרה (קבצים ושינויים) לפני כתיבת הקוד.');
    if (optRtl.checked) rules.push('שמור על תמיכה מלאה בעברית ו-RTL, עם dir="ltr" למספרים, אחוזים וקוד.');
    if (optVerify.checked) rules.push('אמת את השינויים באמצעות build / lint / בדיקות ודווח על התוצאות.');
    if (optCommit.checked) rules.push('השאר את השינויים מקומית ואל תבצע push ללא אישור מפורש.');

    if (rules.length > 0) {
      lines.push('', 'דרישות וכללי עבודה:');
      rules.forEach((r, i) => lines.push(`${i + 1}. ${r}`));
    }

    preview.textContent = lines.join('\n');
  }

  [taskType, repo, goal, optPlan, optVerify, optRtl, optCommit].forEach((el) => {
    el.addEventListener('input', updatePrompt);
    el.addEventListener('change', updatePrompt);
  });

  copyBtn.addEventListener('click', async () => {
    const ok = await copyText(preview.textContent, copyBtn, 'העתק פרומפט');
    feedback.textContent = ok ? 'הפרומפט הועתק ללוח — הדבק אותו ישירות ב-Google Antigravity.' : 'לא ניתן להעתיק אוטומטית; סמן והעתק ידנית.';
    setTimeout(() => {
      feedback.textContent = '';
    }, 3000);
  });

  updatePrompt();
}

// Quiz
function renderQuiz() {
  const container = document.getElementById('quizCard');
  if (quizIndex >= QUIZ_QUESTIONS.length) {
    const pct = Math.round((quizScore / QUIZ_QUESTIONS.length) * 100);
    let best = 0;
    try {
      best = Math.max(Number(localStorage.getItem(STORAGE_QUIZ_BEST_KEY) || 0), pct);
      localStorage.setItem(STORAGE_QUIZ_BEST_KEY, String(best));
    } catch {}

    const verdict =
      pct >= 80
        ? 'מצוין! יש לך שליטה מעולה בשיטות העבודה עם Google Antigravity.'
        : pct >= 50
        ? 'יפה מאוד! שווה לעבור שוב על שיעורים 2 ו-5 כדי לחדד את הניואנסים.'
        : 'התחלה טובה — מומלץ לעבור על 6 השיעורים למעלה ולנסות שוב.';

    container.innerHTML = `
      <div class="quiz-top">
        <span>הבוחן הושלם</span>
        <span dir="ltr">שיא אישי: ${best}%</span>
      </div>
      <h3 class="quiz-question">הציון שלך: <span dir="ltr">${quizScore}/${QUIZ_QUESTIONS.length} (${pct}%)</span></h3>
      <p style="color: var(--text-secondary); margin-bottom: 20px;">${verdict}</p>
      <button id="restartQuizBtn" type="button" class="btn btn-primary">נסה את הבוחן שוב</button>
    `;
    document.getElementById('restartQuizBtn').addEventListener('click', () => {
      quizIndex = 0;
      quizScore = 0;
      quizAnswered = false;
      renderQuiz();
    });
    return;
  }

  const q = QUIZ_QUESTIONS[quizIndex];
  container.innerHTML = `
    <div class="quiz-top">
      <span>שאלה <span dir="ltr">${quizIndex + 1}/${QUIZ_QUESTIONS.length}</span></span>
      <span>ניקוד נוכחי: <strong dir="ltr">${quizScore}</strong></span>
    </div>
    <h3 class="quiz-question">${q.question}</h3>
    <div id="quizOptions" class="quiz-options"></div>
    <div id="quizExplanation" class="quiz-explanation" hidden></div>
    <div class="quiz-actions">
      <span style="font-size:0.84rem; color: var(--text-muted);">בחר תשובה אחת כדי לקבל הסבר מיידי</span>
      <button id="nextQuizBtn" type="button" class="btn btn-primary btn-sm" hidden>
        ${quizIndex + 1 < QUIZ_QUESTIONS.length ? 'לשאלה הבאה' : 'הצג ציון סופי'}
      </button>
    </div>
  `;

  const optionsEl = document.getElementById('quizOptions');
  const expEl = document.getElementById('quizExplanation');
  const nextBtn = document.getElementById('nextQuizBtn');

  q.options.forEach((opt, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'quiz-option';
    btn.textContent = opt;
    btn.addEventListener('click', () => {
      if (quizAnswered) return;
      quizAnswered = true;
      const isRight = idx === q.correct;
      if (isRight) quizScore += 1;

      optionsEl.querySelectorAll('.quiz-option').forEach((b, i) => {
        b.disabled = true;
        if (i === q.correct) b.classList.add('correct');
        else if (i === idx) b.classList.add('wrong');
      });

      expEl.hidden = false;
      expEl.textContent = `${isRight ? 'נכון! ' : 'לא מדויק. '}${q.explanation}`;
      nextBtn.hidden = false;
    });
    optionsEl.appendChild(btn);
  });

  nextBtn.addEventListener('click', () => {
    quizIndex += 1;
    quizAnswered = false;
    renderQuiz();
  });
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

// Init
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initReadingProgress();
  updateProgressUI();
  renderLessonNav();
  renderLessonStage();
  initCommandsExplorer();
  initPromptBuilder();
  renderQuiz();
});
