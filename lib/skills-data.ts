export interface SkillCategory {
  name: string;
  skills: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    name: "Design",
    skills: [
      "UI Design",
      "UX Design",
      "Product Design",
      "Graphic Design",
      "Brand Identity",
      "Motion Graphics",
      "Illustration",
      "Figma",
      "Adobe XD",
      "Photoshop",
      "Illustrator",
      "Logo Design",
    ],
  },
  {
    name: "Engineering",
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Node.js",
      "Python",
      "Django",
      "FastAPI",
      "Go",
      "Rust",
      "Java",
      "Spring Boot",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "AWS",
      "Docker",
      "Kubernetes",
      "iOS Development",
      "Android Development",
      "React Native",
      "Flutter",
    ],
  },
  {
    name: "Marketing",
    skills: [
      "SEO",
      "Content Marketing",
      "Social Media Marketing",
      "Email Marketing",
      "PPC / Google Ads",
      "Meta Ads",
      "Growth Hacking",
      "Copywriting",
      "Brand Strategy",
      "Market Research",
    ],
  },
  {
    name: "Writing",
    skills: [
      "Blog Writing",
      "Technical Writing",
      "Ghostwriting",
      "Editing & Proofreading",
      "UX Writing",
      "Scriptwriting",
      "Grant Writing",
      "Resume Writing",
    ],
  },
  {
    name: "Finance",
    skills: [
      "Bookkeeping",
      "Accounting",
      "Financial Modeling",
      "Tax Preparation",
      "CFO Services",
      "Fundraising",
      "Pitch Deck",
    ],
  },
  {
    name: "Operations",
    skills: [
      "Project Management",
      "Product Management",
      "Agile / Scrum",
      "Business Analysis",
      "Process Improvement",
      "Data Analysis",
      "Excel / Sheets",
      "Tableau",
    ],
  },
  {
    name: "Video & Audio",
    skills: [
      "Video Editing",
      "Video Production",
      "Podcast Editing",
      "Voiceover",
      "Animation",
      "After Effects",
      "Premiere Pro",
    ],
  },
];

export const ALL_SKILLS: string[] = SKILL_CATEGORIES.flatMap((c) => c.skills);
