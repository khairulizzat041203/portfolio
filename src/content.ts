/**
 * All the words on the site live here. Edit this file to change the text.
 *
 * Missing facts are written as todo("..."). They show on the site as [ADD: ...].
 * Replace the whole todo("...") call with a normal "string" when you have the fact.
 */

export type Placeholder = `[ADD: ${string}]`;
const todo = (what: string): Placeholder => `[ADD: ${what}]`;

export const isPlaceholder = (value: string): value is Placeholder =>
  value.startsWith("[ADD:");

export type SectionId =
  | "projects"
  | "explain"
  | "about"
  | "experience"
  | "skills"
  | "contact";

export interface Section {
  id: SectionId;
  /** Used in the menu and header. */
  label: string;
  /** Used as the heading on the page. */
  heading: string;
  /** Show in the desktop header as well as in the menu. */
  inHeader: boolean;
}

export interface Project {
  slug: string;
  title: string;
  kind: string;
  dates: string;
  summary: string;
  problem: string;
  approach: string[];
  result: string[];
  tools: string[];
  link?: string;
}

export interface Job {
  kind: "Work" | "Education";
  role: string;
  place: string;
  /** YYYY-MM when the month is known, or just YYYY. */
  start: string;
  end: string;
  dates: string;
  points?: string[];
}

export const person = {
  fullName: "Muhammad Khairul Izzat Khalid",
  /** Drawn large in the hero, one word per line on phones. */
  shortName: ["Khairul", "Izzat"],
  role: "AI / machine learning developer",
  location: "Kota Damansara, Selangor",
  availability: "Available full-time from mid-March 2027",
  email: "khairulizzat0412@gmail.com",
  linkedin: "https://www.linkedin.com/in/muhammad-khairul-izzat-khalid",
  github: todo("GitHub URL") as string,
  /** Put the PDF in /public, then write its path here, for example "/resume.pdf". */
  resume: todo("resume PDF file") as string,
};

export const seo = {
  title: "Khairul Izzat, AI / machine learning developer",
  description:
    "Portfolio of Muhammad Khairul Izzat Khalid, an Intelligent Systems Engineering graduate from UiTM who builds machine learning that explains itself.",
};

export const hero = {
  /** The middle part is set wide and in the accent colour. */
  tagline: { before: "Machine learning", wide: "that shows", after: "its working." },
  intro: "Intelligent Systems Engineering graduate, UiTM.",
  primaryAction: "See projects",
  secondaryAction: "Email me",
  /** Shown once person.resume is set. */
  resumeAction: "Resume (PDF)",
  lookInside: "Look inside the name",
};

export const notFoundPage = {
  title: "Page not found",
  text: "The link may be old, or the address may have a typing mistake.",
  lookInside: "Look inside the number",
  home: "Go to the home page",
  projects: "See the projects",
};

/** The order here sets the order and the number keys in the menu. */
export const sections: Section[] = [
  { id: "projects", label: "Projects", heading: "Projects", inHeader: true },
  { id: "explain", label: "Explain a prediction", heading: "Explain a prediction", inHeader: false },
  { id: "about", label: "About", heading: "About", inHeader: true },
  { id: "experience", label: "Experience", heading: "Experience", inHeader: true },
  { id: "skills", label: "Skills", heading: "Skills", inHeader: false },
  { id: "contact", label: "Contact", heading: "Get in touch", inHeader: true },
];

export const about = [
  {
    when: "Past",
    text: "Diploma in Computer Science at UiTM Arau, then a Bachelor of Information Systems (Hons.) in Intelligent Systems Engineering at UiTM Shah Alam. During my diploma I interned at a district education office, where I built a website and helped run STEM workshops.",
  },
  {
    when: "Current",
    text: "Technology & Digital Intern, building dashboards and workflow automation, and exploring PowerApps and Power Automate on my own.",
  },
  {
    when: "Future",
    text: "Starting my career as an AI developer, building practical applications that solve real business problems, and growing in LLMs and AI agents.",
  },
];

export const projects: Project[] = [
  {
    slug: "renalai",
    title: "RenalAI",
    kind: "Final year project",
    dates: "Oct 2025 - Aug 2026",
    summary:
      "Predicts early renal failure risk in diabetic patients from clinical data and clinical notes, and explains each prediction.",
    problem:
      "Predict early renal failure risk in diabetic patients, using both clinical data and clinical notes.",
    approach: [
      "Random Forest and XGBoost models, with TF-IDF features from the clinical notes.",
      "SMOTE for class imbalance, and RandomizedSearchCV with stratified cross-validation.",
      "Found and fixed two data-leakage issues by moving scaling, TF-IDF and SMOTE into a leakage-safe pipeline.",
      "SHAP explanations, shown in a Streamlit dashboard.",
    ],
    result: [todo("best metric such as recall or ROC-AUC")],
    tools: ["Python", "Random Forest", "XGBoost", "TF-IDF", "SMOTE", "SHAP", "Streamlit"],
    link: todo("RenalAI GitHub link"),
  },
  {
    slug: "covid-dashboard",
    title: "COVID-19 Death Data Visualization Dashboard",
    kind: "Power BI dashboard",
    dates: "Mar - Aug 2025",
    summary:
      "A Power BI dashboard comparing deaths by state, age group, gender and vaccination status.",
    problem:
      "Make Malaysia's Ministry of Health data on COVID-19 deaths easy to compare across groups.",
    approach: [
      "Cleaning, transformation and exploratory analysis of the Ministry of Health data.",
      "KPIs and filters comparing deaths by state, age group, gender and vaccination status.",
    ],
    result: [todo("COVID-19 dashboard result")],
    tools: ["Power BI"],
  },
  {
    slug: "ai-assistant-usage",
    title: "AI Assistant Usage in Student Life",
    kind: "Machine learning model",
    dates: "Oct 2025 - Feb 2026",
    summary: "Predicts whether students keep using AI assistants.",
    problem: "Predict whether students will keep using AI assistants.",
    approach: [
      "Tested several models, including a backpropagation neural network (BPNN).",
      "Handled class imbalance with SMOTE.",
    ],
    result: [todo("AI assistant usage result")],
    tools: ["BPNN", "SMOTE"],
  },
];

/** The "Explain a prediction" demo. The made-up formula itself is in lib/explain.ts. */
export const demo = {
  intro: "Move a slider and watch each feature push the score up or down.",
  notice: "Demonstration with synthetic data. Not medical advice.",
  scoreLabel: "Risk score, out of 100",
  startLabel: "Made-up average",
  endLabel: "This person",
  features: {
    age: { label: "Age", unit: "years" },
    sugar: { label: "Blood sugar", unit: "of 10" },
    pressure: { label: "Blood pressure", unit: "of 10" },
    exercise: { label: "Exercise", unit: "hours a week" },
    sleep: { label: "Sleep", unit: "hours a night" },
  },
  examplesLabel: "Start from",
  examples: [
    { label: "Mixed", person: { age: 62, sugar: 8, pressure: 4, exercise: 6, sleep: 6 } },
    { label: "Mostly low", person: { age: 31, sugar: 3, pressure: 4, exercise: 7, sleep: 8 } },
    { label: "Mostly high", person: { age: 70, sugar: 8, pressure: 8, exercise: 1, sleep: 5 } },
  ],
  tip: "Try this: choose Mixed, then raise blood pressure. The blood sugar bar grows too, although you did not touch it, because this model treats the two together as worse than each alone.",
  how: {
    title: "How the bars are calculated",
    text: [
      "The features, the people and the formula are all invented for this page. The blood sugar and blood pressure scales run from 0 to 10 and do not match real units.",
      "The method is real. For every change, the page tries all 32 combinations of known and unknown features, and shares the score between them. These are exact Shapley values, the idea behind the SHAP explanations in RenalAI.",
      "That is why the bars always add up: start at the average of 64 invented people, follow each push, and you arrive at the score.",
    ],
  },
};

/** Words around the interactive drawing on each case-study page. */
export const drawings = {
  renalai: {
    slider: "Compare before and after the leakage fix",
    before: {
      title: "Before.",
      text: "Scaling, TF-IDF and SMOTE learn from all the data, so the held-out fold (pink) has already influenced the model that it is meant to test.",
    },
    after: {
      title: "After.",
      text: "The same steps sit inside the pipeline and learn from the training folds only. The held-out fold (hollow) stays unseen.",
    },
    note: "Drag across the drawing. Five folds are drawn as an example.",
  },
  "covid-dashboard": {
    prompt: "Group the blocks by",
    filters: ["State", "Age group", "Gender", "Vaccination status"],
    note: "Illustration only, not real figures. The pink blocks are the same ones each time: a filter regroups the same records.",
  },
  "ai-assistant-usage": {
    button: "Run one training step",
    captions: {
      idle: "Press to send a signal through the network.",
      forward: "Forward: the inputs become a prediction.",
      back: "Back: the error adjusts each connection.",
    },
    note: "Illustration of backpropagation, not the real network size.",
  },
};

/**
 * Newest first. The timeline draws each entry to scale from start and end.
 * This site is public: keep the Encorp Berhad points generic.
 */
export const experience: Job[] = [
  {
    kind: "Work",
    role: "Technology & Digital Intern",
    place: "Encorp Berhad",
    start: "2026-09",
    end: "2027-03",
    dates: "Sep 2026 - Mar 2027",
    points: [
      "Business dashboards in Power BI",
      "Workflow automation",
      "User acceptance testing",
      "Root-cause analysis of defects",
    ],
  },
  {
    kind: "Education",
    role: "Bachelor of Information Systems (Hons.) in Intelligent Systems Engineering",
    place: "UiTM Shah Alam",
    start: "2024",
    end: "2026",
    dates: "2024 - 2026",
  },
  {
    kind: "Work",
    role: "Intern",
    place: "District education office, Kota Setar",
    start: "2024-03",
    end: "2024-08",
    dates: "Mar - Aug 2024",
    points: [
      "Built a staff management website with HTML, CSS, PHP and MySQL",
      "Helped run STEM workshops on Arduino, robotics, 3D printing and VR",
    ],
  },
  {
    kind: "Education",
    role: "Diploma in Computer Science",
    place: "UiTM Arau",
    start: "2022",
    end: "2024",
    dates: "2022 - 2024",
  },
];

/** Used in the data for search engines. */
export const education = ["UiTM Shah Alam", "UiTM Arau"];

export const experienceNote =
  "Bars are drawn to scale. Hollow ends mark years where only the year is given, not the month.";

export interface Skill {
  name: string;
  /** Where it was used, or the level, shown beside the skill. Leave out if there is nothing to show. */
  usedIn?: string;
}

export const skills: { group: string; items: Skill[] }[] = [
  {
    group: "Programming and web",
    items: [
      { name: "Python", usedIn: "RenalAI" },
      { name: "Java" },
      { name: "C++" },
      { name: "C" },
      { name: "R" },
      { name: "PHP", usedIn: "2024 internship" },
      { name: "JavaScript" },
      { name: "HTML", usedIn: "2024 internship" },
      { name: "CSS", usedIn: "2024 internship" },
    ],
  },
  {
    group: "Data and analytics",
    items: [
      { name: "Power BI", usedIn: "COVID-19 dashboard, 2026 internship" },
      { name: "Tableau" },
      { name: "WEKA" },
      { name: "RapidMiner" },
    ],
  },
  {
    group: "Databases",
    items: [{ name: "MySQL", usedIn: "2024 internship" }, { name: "Oracle SQL" }, { name: "MongoDB" }],
  },
  {
    group: "Currently learning",
    items: [
      { name: "LLM applications" },
      { name: "RAG" },
      { name: "AI agents" },
      { name: "PowerApps" },
      { name: "Power Automate" },
    ],
  },
  {
    group: "Languages",
    items: [
      { name: "Malay", usedIn: "native" },
      { name: "English", usedIn: "intermediate" },
      { name: "Japanese", usedIn: "basic" },
    ],
  },
];
