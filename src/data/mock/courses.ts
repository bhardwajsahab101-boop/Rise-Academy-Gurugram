import type { Course } from "@/types";

export interface CourseCategory {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  badge: string;
  accentColor: "navy" | "orange" | "green";
  programs: CourseProgramItem[];
}

export interface CourseProgramItem {
  id: string;
  title: string;
  wingOrType?: string;
  classes?: string;
  imagePath: string;
  imageAlt: string;
  subjectsOrModules: string[];
  description: string;
  highlights: string[];
}

/**
 * Official Rise Academy Courses & Programs
 * Sourced directly from authentic academy banners and course materials:
 * 1. School and Academic Coaching (Classes 1–12 with Junior, Middle, and Senior Wings)
 * 2. Spoken English and Personal Growth
 * 3. Computer and Digital Skills
 */
export const RISE_ACADEMY_COURSE_CATEGORIES: CourseCategory[] = [
  {
    id: "school-academics",
    name: "School & Academic Coaching",
    subtitle: "Classes 1st to 12th — All Major Subjects",
    description: "Rigorous concept-driven foundation coaching aligned with CBSE and state curricula, structured into dedicated age-appropriate wings.",
    badge: "Academic Excellence",
    accentColor: "navy",
    programs: [
      {
        id: "junior-wing",
        title: "Junior Wing",
        wingOrType: "Primary Foundation",
        classes: "Classes 1 – 5",
        imagePath: "/images/courses/junior-wing.jpg",
        imageAlt: "Junior Wing Primary Foundation Coaching for Classes 1 to 5",
        subjectsOrModules: ["Mathematics", "General Science", "English Language & Grammar", "Social Studies"],
        description: "Focus on curiosity, strong foundational numeracy, language articulation, and joyful concept-based understanding.",
        highlights: [
          "Small batch sizes with personalized attention",
          "Concept building through interactive exercises",
          "Regular homework assistance and weekly assessments",
          "Continuous parent-mentor feedback loops",
        ],
      },
      {
        id: "middle-wing",
        title: "Middle Wing",
        wingOrType: "Preparatory Core",
        classes: "Classes 6 – 8",
        imagePath: "/images/courses/middle-wing.jpg",
        imageAlt: "Middle Wing Preparatory Core Coaching for Classes 6 to 8",
        subjectsOrModules: ["Mathematics", "Integrated Science (Physics, Chemistry, Biology)", "English Literature & Grammar", "Social Science"],
        description: "Bridging core elementary knowledge with analytical problem-solving and rigorous exam readiness.",
        highlights: [
          "Chapter-wise diagnostic tests and error analysis",
          "Step-by-step mathematical reasoning drills",
          "Scientific experiment explanations and diagram workshops",
          "Structured doubt-clearing sessions",
        ],
      },
      {
        id: "senior-wing",
        title: "Senior Wing",
        wingOrType: "Board & Competitive Mastery",
        classes: "Classes 9 – 12",
        imagePath: "/images/courses/senior-wing.jpg",
        imageAlt: "Senior Wing Board and Commerce Coaching for Classes 9 to 12",
        subjectsOrModules: [
          "Mathematics",
          "Science (Physics, Chemistry, Biology)",
          "English Core & Elective",
          "Social Science (9–10)",
          "Accountancy (11–12)",
          "Economics (11–12)",
          "Business Studies (11–12)",
        ],
        description: "Specialized board examination preparation, conceptual depth, high-yield practice, and dedicated Commerce stream faculty.",
        highlights: [
          "Full syllabus coverage well ahead of board timetables",
          "Comprehensive past-year board question banks",
          "Regular timed mock tests with detailed grading",
          "Expert commerce guidance for Accounts, Economics & BST",
        ],
      },
    ],
  },
  {
    id: "spoken-english",
    name: "Spoken English & Personal Growth",
    subtitle: "Fluency, Confidence & International Test Prep",
    description: "Practical communication and international exam preparation programs mentored by Founder Ravil Sir (8.5 IELTS scorer).",
    badge: "Communication & Careers",
    accentColor: "orange",
    programs: [
      {
        id: "spoken-english-core",
        title: "Spoken English & Fluency",
        wingOrType: "Interactive Communication",
        imagePath: "/images/courses/spoken-english.jpg",
        imageAlt: "Spoken English and Communication Fluency Program",
        subjectsOrModules: ["Spoken English", "Daily Conversation Drills", "Pronunciation & Phonetics", "Vocabulary Expansion"],
        description: "Overcome hesitation, master natural conversational English, and communicate with clarity in social and academic environments.",
        highlights: [
          "Daily active speaking and debate sessions",
          "Hesitation removal and stage confidence drills",
          "Grammar foundations applied to real-world dialogues",
          "Audio-visual listening practice and pronunciation clinics",
        ],
      },
      {
        id: "personality-interview",
        title: "Personality Development & Interview Preparation",
        wingOrType: "Career Readiness",
        imagePath: "/images/courses/personality-interview.jpg",
        imageAlt: "Personality Development and Job Interview Preparation",
        subjectsOrModules: ["Personality Development", "Job Interview Preparation", "Body Language & Etiquette", "Public Speaking"],
        description: "Comprehensive personality grooming, HR and technical mock interviews, and confident self-presentation for career aspirants.",
        highlights: [
          "Mock interview simulations with video feedback",
          "Resume building and professional etiquette coaching",
          "Extempore and group discussion masterclasses",
          "Real-world corporate & competitive interview readiness",
        ],
      },
      {
        id: "ielts-pte",
        title: "IELTS & PTE International Preparation",
        wingOrType: "Study & Work Abroad",
        imagePath: "/images/courses/ielts-pte.jpg",
        imageAlt: "IELTS and PTE Academic International Test Preparation",
        subjectsOrModules: ["IELTS (Academic & General)", "PTE Academic", "Speaking & Writing Modules", "Listening & Reading Strategies"],
        description: "Targeted band-score achievement strategies guided by 8.5 IELTS alumni mentorship with authentic evaluation benchmarks.",
        highlights: [
          "Personalized essay evaluation and band scoring",
          "One-on-one speaking interview drills",
          "Computer-based PTE practice modules",
          "High-scoring templates and vocabulary banks",
        ],
      },
    ],
  },
  {
    id: "computer-digital",
    name: "Computer & Digital Skills",
    subtitle: "Job-Ready Tech, Office Productivity & Practical Tools",
    description: "Hands-on, practical computer training tailored for students, job seekers, and working professionals seeking career advancement.",
    badge: "Practical Skills",
    accentColor: "green",
    programs: [
      {
        id: "computer-office",
        title: "Computer Basics & MS Office Suite",
        wingOrType: "Foundational IT",
        imagePath: "/images/courses/computer-office.jpg",
        imageAlt: "Computer Basics and Microsoft Office Suite Practical Training",
        subjectsOrModules: ["Computer Fundamentals", "Windows OS", "Microsoft Word", "Microsoft PowerPoint", "Email & Internet"],
        description: "Essential computer literacy and office automation skills required across modern educational and corporate workspaces.",
        highlights: [
          "Hands-on PC lab practice for every student",
          "Professional document formatting and presentations",
          "Internet research, file organization, and data safety",
          "Certificate of completion upon evaluation",
        ],
      },
      {
        id: "excel-tally",
        title: "Advanced Excel & Tally ERP",
        wingOrType: "Finance & Accounting",
        imagePath: "/images/courses/excel-tally.jpg",
        imageAlt: "Advanced Excel and Tally Prime GST Accounting Training",
        subjectsOrModules: ["Advanced Excel (VLOOKUP, XLOOKUP, Pivot Tables, Macros)", "Tally Prime & ERP 9", "GST Accounting & Billing", "Financial Reporting"],
        description: "Industry-standard financial accounting, spreadsheet modeling, and business transaction management.",
        highlights: [
          "Real company ledger creation and GST invoices",
          "Data analysis, dashboards, and advanced Excel formulas",
          "Inventory management and bank reconciliation in Tally",
          "Practical accounting case studies",
        ],
      },
      {
        id: "digital-marketing-web",
        title: "Digital Marketing & Website Designing",
        wingOrType: "Modern Web & Growth",
        imagePath: "/images/courses/digital-marketing-web.jpg",
        imageAlt: "Digital Marketing, SEO, and Website Designing Training",
        subjectsOrModules: ["Digital Marketing Fundamentals", "Social Media Marketing", "SEO Essentials", "Website Designing", "WordPress & CMS"],
        description: "Learn how to build modern websites and drive online growth through digital marketing strategies.",
        highlights: [
          "Live website layout and responsive web design",
          "Social media campaign strategy and content planning",
          "Search engine optimization (SEO) best practices",
          "Portfolio project creation for employment",
        ],
      },
    ],
  },
];

/**
 * Standard Course array conforming to Course interface for backward compatibility
 */
export const MOCK_COURSES: Course[] = [
  {
    id: "crs-school-senior",
    title: "Senior School Academic Program (Classes 9–12)",
    targetExamOrClass: "Classes 9th to 12th (CBSE / State Boards)",
    duration: "Full Academic Year",
    description: "Board-focused coaching in Mathematics, Science (Physics, Chemistry, Biology), English, Accountancy, Economics, and Business Studies.",
    features: [
      "Rigorous concept building by experienced faculty",
      "Past 10 years board paper solving & chapter tests",
      "Specialized Commerce stream coaching (Accounts, Eco, BST)",
      "Weekly performance tracking & parent updates",
    ],
    isFeatured: true,
  },
  {
    id: "crs-spoken-ielts",
    title: "Spoken English, IELTS & Interview Prep",
    targetExamOrClass: "Students, Job Aspirants & Overseas Candidates",
    duration: "2 to 3 Months Intensive Modules",
    description: "Mentored by Founder Ravil Sir (8.5 IELTS). Fluency drills, hesitation removal, mock job interviews, and band-score training.",
    features: [
      "Daily active conversational English practice",
      "Mock interviews with personalized video analysis",
      "IELTS & PTE band-oriented strategies and mock tests",
      "Confidence building & personality transformation",
    ],
    isFeatured: true,
  },
  {
    id: "crs-computer-tech",
    title: "Advanced Excel, Tally & Digital Skills",
    targetExamOrClass: "College Students, Accountants & Job Seekers",
    duration: "2 to 4 Months Practical Lab Training",
    description: "Industry-ready training in MS Office, Advanced Excel, Tally Prime, GST Accounting, Website Designing, and Digital Marketing.",
    features: [
      "Hands-on computer lab training on real case studies",
      "Live accounting in Tally with GST reconciliation",
      "Advanced spreadsheets, pivot dashboards & automation",
      "Industry-recognized practical skill certification",
    ],
    isFeatured: true,
  },
];
