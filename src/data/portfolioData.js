/**
 * Central Portfolio Data File
 * ---------------------------
 * All website sections render exclusively from this data structure.
 * You can update any field here directly, or use the built-in Edit Mode
 * in the navigation bar to edit, add, remove, or reorder entries in-browser.
 */

export const portfolioData = {
  personal: {
    name: "Elecombadu Roshinipriya",
    initials: "ER",
    title: "Computer Science Undergraduate | Aspiring Software Developer",
    tagline:
      "Motivated Computer Science undergraduate with hands-on experience in Python, web technologies, and full-stack application development.",
    summary:
      "Motivated Computer Science undergraduate with hands-on experience in Python, web technologies, and full-stack application development. Possesses a strong foundation in problem solving, database management, and building practical applications through academic projects, internships, and hackathons. Eager to begin a software development career, learn new technologies, and contribute effectively to a professional team.",
    location: "Tirupati",
    quickFacts: [
      {
        id: "fact-degree",
        label: "Degree",
        value: "B.Tech in CSE"
      },
      {
        id: "fact-cgpa",
        label: "Academic Standing",
        value: "CGPA: 8.67/10"
      },
      {
        id: "fact-location",
        label: "Location",
        value: "Tirupati"
      }
    ]
  },

  contact: {
    email: "roshinipriyaelecombadu@gmail.com",
    mobile: "9032260657",
    linkedin: "https://linkedin.com/in/roshinipriya-elecombadu-134443332",
    github: "https://github.com/roshinipriya-cloud"
  },

  strengths: [
    "Analytical Thinking",
    "Self-Motivated",
    "Problem Solving",
    "Team Player",
    "Willingness to Learn",
    "Attention to Detail",
    "Adaptability",
    "Positive Attitude"
  ],

  skills: [
    {
      id: "skill-programming",
      category: "Programming Languages",
      items: ["Python", "SQL"]
    },
    {
      id: "skill-web",
      category: "Web Technologies",
      items: ["HTML"]
    },
    {
      id: "skill-core",
      category: "Core Concepts",
      items: ["Problem Solving", "Database Management"]
    },
    {
      id: "skill-internship",
      category: "Internship Stack",
      items: [
        "MongoDB",
        "Express.js",
        "React.js",
        "Node.js",
        "JavaScript",
        "CSS",
        "RESTful APIs",
        "Git",
        "GitHub"
      ]
    }
  ],

  projects: [
    {
      id: "project-book-a-doctor",
      title: "Book-a-Doctor",
      description:
        "A healthcare appointment platform connecting patients, doctors, and administrators through a centralized application. Includes doctor discovery, appointment scheduling and management, and medical document upload functionality.",
      tagLabel: "Focus",
      tags: [
        "Healthcare Technology",
        "Appointment Management",
        "Web Application Development"
      ],
      githubUrl: "https://github.com/roshinipriya-cloud"
    },
    {
      id: "project-price-scraper",
      title: "Competitive Price Scraper",
      description:
        "A Python-based application that collects product information and pricing data from online sources. Automates data extraction to make product price comparison faster and more convenient.",
      tagLabel: "Technologies",
      tags: ["Python", "Web Scraping"],
      githubUrl: ""
    }
  ],

  education: [
    {
      id: "edu-btech",
      degree: "B.Tech in Computer Science and Engineering",
      institution: "Annamacharya Institute of Technology and Sciences, Tirupati",
      period: "2023–2027",
      score: "CGPA: 8.67/10"
    },
    {
      id: "edu-intermediate",
      degree: "Intermediate (MPC)",
      institution: "Sri Chaitanya Junior College",
      period: "2021–2023",
      score: "Percentage: 89"
    },
    {
      id: "edu-ssc",
      degree: "Secondary Education (SSC)",
      institution: "Oxford English Medium School",
      period: "2020–2021",
      score: "CGPA: 10/10"
    }
  ],

  experience: [
    {
      id: "exp-smartbridge",
      role: "Full Stack Developer Intern",
      organization: "SmartBridge",
      period: "May 2026 – July 2026",
      highlights: [
        "Developed and enhanced full-stack web applications using the MERN stack (MongoDB, Express.js, React.js, Node.js).",
        "Built responsive, user-friendly interfaces using React.js, HTML, CSS, and JavaScript.",
        "Integrated frontend components with RESTful APIs and backend services to support application functionality.",
        "Worked on database operations, application integration, debugging, and feature development in a collaborative environment.",
        "Used Git and GitHub for version control, code management, and collaborative development."
      ]
    }
  ],

  certifications: [
    {
      id: "cert-quantum-valley",
      title: "Quantum Valley Hackathon",
      recognition: "Finalist"
    },
    {
      id: "cert-genai-workshop",
      title: "Generative AI Workshop with Hackathon",
      recognition: "Second Prize"
    }
  ],

  achievements: [
    {
      id: "ach-quantum-finalist",
      title: "Finalist, Quantum Valley Hackathon",
      category: "Hackathon"
    },
    {
      id: "ach-genai-second",
      title: "Second Prize, Generative AI Workshop with Hackathon",
      category: "Hackathon"
    }
  ]
};
