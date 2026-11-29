export const profile = {
  seoDescription: " Software engineer from Sri Lanka. Full-stack and AI projects with Python, React and Node.js. Open to Associate Software Engineer roles.",
  name: "Nadun Wickramanayake",
  initials: "NW",
  photos: ["/me.png", "/me2.png"] as string[],
  email: "nadun.wic@gmail.com",
  github: "https://github.com/NadunWickramanayake",
  linkedin: "https://www.linkedin.com/in/nadun-wickramanayake",
  resume: "resume.pdf",
  status: "Open to Associate Software Engineer roles",
  greeting: "Hi, Nadun here.",
  subtitle: "23yo software engineer from Sri Lanka \u{1F1F1}\u{1F1F0}  ",
  bio: "Full-stack by profession, problem-solver by passion. Calm when things break thanks to my internship.",
  joke: "For questions, email me. For escalations, email me faster.",
  contactText:
    "I’m looking for an Associate Software Engineer role in Colombo, Katunayake or remote. If you have an opening or just want to chat about code, send me a message.",
};

export type Role = {
  title: string;
  period: string;
  points: string[];
  link?: { label: string; href: string };
};

export type Entry = {
  badge: string;
  org: string;
  logo?: string;
  roles: Role[];
};

export const work: Entry[] = [
  {
    badge: "A",
    org: "ATG Ceylon (Pvt) Ltd",
    logo: "/Atg.png",
    roles: [
      {
        title: "IT Systems & Operations Intern",
        period: "Jan 2026 - Jul 2026",
        points: [
          "Sole on-site technical responder on 12-hour shifts for a facility of 2,000+ employees.",
          "Fixed Windows, Active Directory login and Office issues without waiting for escalation.",
          "Helped deploy and maintain an IP-based CCTV network and resolved connectivity and software faults.",
          "Found and fixed hardware and network bottlenecks that threatened manufacturing downtime.",
        ],
        link: { label: "View Certificate", href: "https://drive.google.com/file/d/1EUrPWpDQWe5PJurc0-UflEs5MyzZOuHf/view?usp=drive_link" },
      },
    ],

  },
];

export const education: Entry[] = [
  {
    badge: "W",
    org: "University of Westminster",
    logo: "/University_of_Westminster.webp",
    roles: [
      {
        title: "BEng (Hons) Software Engineering, Upper Second Class",
        period: "Graduated Nov 2025",
        points: [
          "Studied at the Informatics Institute of Technology, Colombo (affiliated with University of Westminster).",
          "Concentrations: Cybersecurity, Artificial Intelligence, Software Modelling and Simulation.",
          "Coursework: algorithms, machine learning, concurrent programming, formal methods, database systems, web development.",
        ],
        link: { label: "View Certificate", href: "https://drive.google.com/file/d/1l4BAy6IDm-NOzvq0R0ThWgU9h78UiuFB/view?usp=drive_link" },
      },
    ],
  },
  {
    badge: "I",
    org: "Informatics Institute of Technology",
    logo: "/IIT.jfif",
    roles: [
      {
        title: "Foundation Certificate in Higher Education",
        period: "Jan 2021 - Sep 2021",
        points: [
          "Covered programming, mathematics for computing, working with data, designing innovative solutions and academic skills."
        ],
        link: { label: "View Certificate", href: "https://drive.google.com/file/d/1hwvJKsdAf8-wQ0PYE0BpoPdhxsOXY1fe/view?usp=sharing" },
      },
    ],
  }
];
export const achievements: Entry[] = [
  {
    badge: "C",
    org: "Cutting Edge 2023",
    logo: "/IIT.jfif",
    roles: [
      {
        title: "Team lead, MindGuard",
        period: "May 2023",
        points: [
          "My team (SE-87) was chosen as one of the top Software Engineering teams to present MindGuard at this innovation showcase linked to NBQSA and APICTA.",
          "Led the team in project development, coordination and presentation.",
        ],
      },
    ],
  },
];

export type Project = {
  title: string;
  description: string;
  tags: string[];
  gradient: string;
  image?: string;
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    image: "/Mindbeats.png",
    title: "MindBeats",
    description:
      "An AI chatbot that detects how you feel with 96.09% accuracy and builds a matching Spotify playlist through the Gemini API.",
    tags: ["Python", "Flask", "React", "CNN", "BiGRU", "Gemini API"],
    gradient: "linear-gradient(135deg,#4F46E5,#8E5CF7)",
    links: [
      { label: "Website", href: "https://mindbeats.vercel.app/" },
      { label: "Source", href: "https://github.com/NadunWickramanayake/MindBeats-AI-Mood-Assistant-FYP" }],

  },
  {
    title: "MindGuard",
    image: "/MindGuard.jfif",
    description:
      "A depression screening web app with PHQ-9 and an AI chatbot that makes early mental health support easier to reach. I led the team.",
    tags: ["Python", "Flask", "Firebase", "Logistic Regression"],
    gradient: "linear-gradient(135deg,#0E9F8E,#2563EB)",
    links: [
      { label: "Demo video", href: "https://drive.google.com/file/d/1afc-eqlu4i52AdmrSFLzjB0txcxEcGyl/view" },],
  },
  {
    image: "/Hometeq.png",
    title: "Hometeq",
    description:
      "A smart-home store that automates inventory management and processes orders in real time.",
    tags: ["Node.js", "PHP", "MySQL"],
    gradient: "linear-gradient(135deg,#E8453C,#F59E0B)",
    links: [
      { label: "Website", href: "https://hometeq.42web.io/index.php" },
      { label: "Source", href: "https://github.com/NadunWickramanayake/SmartHome-Retail-Core-hometeq" }],

  },
];
