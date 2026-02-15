export type AssessmentType = "Homework" | "Quiz" | "Test" | "Exam" | "Project" | "SAT Practice" | "Study Session";

export interface ClassInfo {
  id: string;
  name: string;
  color: string; // HSL values like "0 60% 45%"
}

export interface Task {
  id: string;
  className: string;
  type: AssessmentType;
  topic: string;
  date: string; // YYYY-MM-DD
}

export interface Podcast {
  id: string;
  title: string;
  category: string;
  description: string;
  publishDate: string;
}

export const defaultClasses: ClassInfo[] = [
  { id: "c1", name: "AP World", color: "0 60% 45%" },
  { id: "c2", name: "AP Statistics", color: "160 60% 40%" },
  { id: "c3", name: "AP PreCalc", color: "225 70% 50%" },
  { id: "c4", name: "AP Physics", color: "270 55% 55%" },
  { id: "c5", name: "AP CSA", color: "187 70% 50%" },
  { id: "c6", name: "SAT", color: "43 80% 55%" },
];

export const assessmentTypes: AssessmentType[] = ["Homework", "Quiz", "Test", "Exam", "Project", "SAT Practice"];
export const allAssessmentTypes: AssessmentType[] = [...assessmentTypes, "Study Session"];

export const presetColorOptions = [
  "0 60% 45%", "15 70% 50%", "30 80% 50%", "43 80% 55%",
  "120 50% 40%", "160 60% 40%", "187 70% 50%", "210 70% 50%",
  "225 70% 50%", "250 60% 55%", "270 55% 55%", "300 50% 50%",
  "330 60% 50%", "0 0% 50%",
];

export const podcasts: Podcast[] = [
  { id: "p1", title: "ApexPlanner × Angels Among Us Rescue", category: "Partner Series", description: "Exploring the intersection of community service and academic excellence through animal rescue initiatives.", publishDate: "2025-11-15" },
  { id: "p2", title: "ApexPlanner × Beyond the Mind HOSA", category: "Wellbeing", description: "Mental health strategies for high-performing students, featuring HOSA health professionals.", publishDate: "2025-12-30" },
  { id: "p3", title: "ApexPlanner × Kabilesh Yuvaraj", category: "Computer Science", description: "Deep dive into competitive programming and AP CSA strategies with tech prodigy Kabilesh.", publishDate: "2026-01-07" },
  { id: "p4", title: "ApexPlanner × Peach State Hacks", category: "Hackathon", description: "Behind the scenes of organizing Georgia's premier high school hackathon.", publishDate: "2026-01-18" },
  { id: "p5", title: "ApexPlanner Finale", category: "Final Episode", description: "The culmination of the ApexPlanner journey — reflections, lessons, and what's next.", publishDate: "2026-02-28" },
];

const homeworkTopics: Record<string, string[]> = {
  "AP World": ["Document Analysis", "DBQ Practice", "Unit Review Notes", "Timeline Project", "Map Activity", "Source Evaluation", "Essay Outline", "Vocab Review", "Reading Notes Ch.", "Comparative Essay"],
  "AP Statistics": ["Probability Set", "Distribution Problems", "Regression Analysis", "Sampling Methods", "Confidence Intervals", "Hypothesis Testing", "Chi-Square Practice", "Normal Curve Work", "Data Collection Lab", "Inference Review"],
  "AP PreCalc": ["Trig Identities", "Polynomial Functions", "Rational Functions", "Logarithms Practice", "Sequences & Series", "Conic Sections", "Vectors Problems", "Parametric Equations", "Polar Coordinates", "Limits Introduction"],
  "AP Physics": ["Kinematics Problems", "Force Diagrams", "Energy Conservation", "Momentum Lab Report", "Wave Properties", "Circuit Analysis", "Magnetic Fields", "Optics Problems", "Thermodynamics Set", "Rotational Motion"],
  "AP CSA": ["Array Practice", "String Methods Lab", "OOP Design Exercise", "Recursion Problem Set", "ArrayList Problems", "2D Arrays Lab", "Sorting Algorithms", "Searching Algorithms", "Inheritance Lab", "Interface Design"],
  "SAT": ["Math Section Practice", "Reading Comprehension", "Writing & Language", "No Calculator Drill", "Data Analysis", "Passport to Adv Math", "Evidence-Based Reading", "Grammar Rules Review", "Timed Practice Set", "Vocab in Context"],
};

const examTopics: Record<string, string[]> = {
  "AP World": ["Units 1-2: Ancient Civilizations", "Units 3-4: Post-Classical Era", "Midterm: Units 1-5", "Units 6-7: Industrialization", "Final Review: Comprehensive"],
  "AP Statistics": ["Exploring Data Exam", "Sampling & Experimentation", "Midterm: Probability", "Inference Exam", "Final: Comprehensive"],
  "AP PreCalc": ["Functions & Graphs", "Trigonometry Exam", "Midterm: Units 1-4", "Advanced Functions", "Final: Comprehensive"],
  "AP Physics": ["Mechanics Exam", "Energy & Momentum Test", "Midterm: Mechanics", "Waves & Optics Test", "Final: Comprehensive"],
  "AP CSA": ["Primitive Types & Control", "Objects & Arrays Test", "Midterm: Units 1-5", "Collections & Recursion", "Final: Comprehensive"],
  "SAT": ["Practice Test 1", "Practice Test 2", "Practice Test 3", "Practice Test 4", "Practice Test 5"],
};

export function generatePresetData(classes: ClassInfo[]): Task[] {
  const tasks: Task[] = [];
  let id = 1;

  for (let month = 0; month < 12; month++) {
    const year = 2026;
    for (const cls of classes) {
      if (cls.name === "SAT") continue;
      const hw = homeworkTopics[cls.name] || homeworkTopics["AP World"];
      const ex = examTopics[cls.name] || examTopics["AP World"];

      // 4 homework per class per month
      for (let h = 0; h < 4; h++) {
        const day = Math.min(4 + h * 7, 28);
        tasks.push({ id: String(id++), className: cls.name, type: "Homework", topic: hw[(month * 4 + h) % hw.length], date: `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}` });
      }

      // 2 quizzes
      for (let q = 0; q < 2; q++) {
        const day = Math.min(10 + q * 11, 28);
        tasks.push({ id: String(id++), className: cls.name, type: "Quiz", topic: hw[(month * 2 + q + 5) % hw.length], date: `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}` });
      }

      // 1 major exam
      const examDay = Math.min(20 + (month % 5), 28);
      const examType = month % 4 === 3 ? "Exam" : "Test";
      tasks.push({ id: String(id++), className: cls.name, type: examType as AssessmentType, topic: ex[month % ex.length], date: `${year}-${String(month + 1).padStart(2, "0")}-${String(examDay).padStart(2, "0")}` });

      // Study sessions before exam
      const prepDays = examType === "Exam" ? 6 : 4;
      for (let s = 1; s <= Math.min(prepDays, 3); s++) {
        const studyDay = Math.max(examDay - s * 2, 1);
        tasks.push({ id: String(id++), className: cls.name, type: "Study Session", topic: `Prep: ${ex[month % ex.length]}`, date: `${year}-${String(month + 1).padStart(2, "0")}-${String(studyDay).padStart(2, "0")}` });
      }
    }

    // SAT practice every 2 weeks
    const satHw = homeworkTopics["SAT"] || [];
    for (let s = 0; s < 2; s++) {
      const day = Math.min(7 + s * 14, 28);
      tasks.push({ id: String(id++), className: "SAT", type: "SAT Practice", topic: satHw[(month * 2 + s) % satHw.length], date: `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}` });
    }
  }

  return tasks;
}

export function calculateBurnout(tasks: Task[], refDate: string): { level: string; percentage: number; message: string } {
  const ref = new Date(refDate);
  const next7 = new Date(ref); next7.setDate(next7.getDate() + 7);
  const next14 = new Date(ref); next14.setDate(next14.getDate() + 14);

  const tasksIn7 = tasks.filter(t => { const d = new Date(t.date); return d >= ref && d <= next7; });
  const examsIn14 = tasks.filter(t => { const d = new Date(t.date); return d >= ref && d <= next14 && ["Exam", "Test"].includes(t.type); });

  const count = tasksIn7.length;
  const examCount = examsIn14.length;

  if (examCount >= 2 && count > 12) return { level: "Extreme", percentage: 92, message: `${examCount} major exams within 14 days and ${count} tasks this week. Immediate schedule adjustment needed.` };
  if (count > 18) return { level: "High", percentage: 78, message: `${count} tasks in the next 7 days. Consider deferring non-essential assignments.` };
  if (count > 12) return { level: "Moderate", percentage: 55, message: `${count} tasks this week with ${examCount} upcoming exams. Plan prep days carefully.` };
  return { level: "Low", percentage: 25, message: "Workload is manageable. Good time to get ahead on upcoming material." };
}

export function getRecommendedPodcast(burnoutLevel: string): Podcast {
  switch (burnoutLevel) {
    case "Low": return podcasts[2];
    case "Moderate": return podcasts[0];
    case "High": return podcasts[1];
    case "Extreme": return podcasts[4];
    default: return podcasts[2];
  }
}

export function getClassColor(classes: ClassInfo[], className: string): string {
  return classes.find(c => c.name === className)?.color || "0 0% 50%";
}
