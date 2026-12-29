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
  role: string;
  place: string;
  start: string; // YYYY-MM
  end: string; // YYYY-MM
  dates: string;
  points: string[];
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
  lookInside: "Look inside the name",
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

/** This site is public: keep the Encorp Berhad points generic. */
export const jobs: Job[] = [
  {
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
];

export const education = [
  {
    school: "UiTM Shah Alam",
    award: "Bachelor of Information Systems (Hons.) in Intelligent Systems Engineering",
    dates: "2024 - 2026",
  },
  { school: "UiTM Arau", award: "Diploma in Computer Science", dates: "2022 - 2024" },
];

export const skills = [
  { group: "Programming and web", items: ["Python", "Java", "C++", "C", "R", "PHP", "JavaScript", "HTML", "CSS"] },
  { group: "Data and analytics", items: ["WEKA", "RapidMiner", "Power BI", "Tableau"] },
  { group: "Databases", items: ["MySQL", "Oracle SQL", "MongoDB"] },
  { group: "Currently learning", items: ["LLM applications", "RAG", "AI agents", "PowerApps", "Power Automate"] },
  { group: "Languages", items: ["Malay (native)", "English (intermediate)", "Japanese (basic)"] },
];
