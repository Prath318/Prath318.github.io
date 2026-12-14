/**
 * Structured portfolio data for Prathamesh Mandhane.
 * Update repository URLs, live demo links, or newly earned certifications here
 * without touching layout markup.
 */
window.PORTFOLIO_DATA = {
  typewriterPhrases: [
    "intelligent AI solutions and transform data into meaningful insights.",
    "multimodal ML pipelines for Aditya-L1 CME detection.",
    "AI-powered environmental monitoring and forecasting tools.",
    "offline multilingual voice systems across 10 Indian languages.",
    "exploratory analyses and clear data-driven stories."
  ],

  trackSubtitles: {
    ai: "Intelligent AI, machine learning, and interdisciplinary systems built to solve real-world problems.",
    data: "Exploratory data analysis, SQL querying, and visual insights across real-world datasets."
  },

  projects: {
    ai: [
      {
        title: "Multimodal Analysis of Aditya-L1 Satellite Data for CME Detection",
        description:
          "Developed a multimodal machine learning approach for Coronal Mass Ejection (CME) detection using Aditya-L1 satellite observations across VELC, PAPA, ASPEX, and MAG datasets, achieving 87% accuracy with a 20% reduction in false positives.",
        technologies: [
          "Python",
          "PyTorch",
          "CNN",
          "LSTM",
          "Pandas",
          "NumPy",
          "Data Visualization"
        ],
        icon: "i-orbit",
        gradient: ["#8f9bdc", "#6c76c4"],
        repoUrl: "",
        demoUrl: ""
      },
      {
        title: "HaritPath – AI-Based Environmental Monitoring and Analysis",
        description:
          "Developed an AI-powered environmental monitoring solution analyzing large-scale environmental datasets. Processed more than 5,000 data points per session and achieved approximately 90% CO₂ estimation accuracy.",
        technologies: [
          "Python",
          "AI/ML",
          "Data Analytics",
          "Data Visualization"
        ],
        icon: "i-leaf",
        gradient: ["#8fb79c", "#5e9376"],
        repoUrl: "",
        demoUrl: ""
      },
      {
        title: "SIH ISRO 26173 – Offline Multilingual Voice Communication System",
        description:
          "Built an offline multilingual voice communication solution enabling communication across 10 Indian languages without relying on cloud APIs, combining local Speech-to-Text, NLP, and Text-to-Speech pipelines.",
        technologies: [
          "AI",
          "Python",
          "Speech-to-Text",
          "Text-to-Speech",
          "NLP"
        ],
        icon: "i-mic",
        gradient: ["#a98fd6", "#7f6cc0"],
        repoUrl: "",
        demoUrl: ""
      },
      {
        title: "LaunchX – Startup & Investor Discovery Platform",
        description:
          "Developed a startup and investor discovery platform featuring startup browsing, investor profiles, and an R Shiny recommendation engine ranking startups by industry, valuation, and growth rate.",
        technologies: [
          "HTML",
          "CSS",
          "JavaScript",
          "R Shiny"
        ],
        icon: "i-rocket",
        gradient: ["#78b0c8", "#5c8fb3"],
        repoUrl: "",
        demoUrl: ""
      }
    ],

    data: [
      {
        title: "Netflix Movies and TV Shows Analysis",
        description:
          "Performed exploratory data analysis on Netflix movies and TV shows to uncover content mix trends, release patterns, and audience insights using Python data cleaning and SQL queries (JOINs, GROUP BY, subqueries).",
        technologies: [
          "Python",
          "SQL",
          "Pandas",
          "NumPy",
          "Matplotlib"
        ],
        icon: "i-chart",
        gradient: ["#93bfae", "#609683"],
        repoUrl: "",
        demoUrl: ""
      },
      {
        title: "Data Visualization and Exploratory Data Analysis Projects",
        description:
          "Cleaned, preprocessed, and analyzed retail sales and housing price datasets to surface actionable business insights, paired with Linear Regression predictive modeling and analytical visualizations.",
        technologies: [
          "Python",
          "Pandas",
          "NumPy",
          "Seaborn",
          "Matplotlib",
          "Scikit-learn"
        ],
        icon: "i-trend",
        gradient: ["#e2c07d", "#c1984d"],
        repoUrl: "",
        demoUrl: ""
      }
    ]
  },

  achievements: [
    {
      title: "TGPC National Hackathon Winner",
      meta: "National-Level Hackathon",
      description:
        "Winner at the TGPCET National-Level Hackathon, building and presenting an end-to-end technical solution under competition constraints.",
      featured: true,
      icon: "i-trophy",
      gradient: ["#e7c77a", "#c9a24f"]
    },
    {
      title: "IIIT Gwalior – Top 20 Teams",
      meta: "National Competition",
      description:
        "Selected among the top 20 teams at the IIIT Gwalior hackathon across competing engineering teams.",
      featured: false,
      icon: "i-trophy",
      gradient: ["#8f9bdc", "#6c76c4"]
    },
    {
      title: "Consistent National Hackathon Record",
      meta: "~12 Hackathons · ~9 Top-10 · 3 Runner-Up",
      description:
        "Participated in approximately 12 hackathons, securing around 9 top-10 finishes and 3 runner-up positions.",
      featured: false,
      icon: "i-award",
      gradient: ["#93bfae", "#609683"]
    },
    {
      title: "Department Medals – 2024 & 2025",
      meta: "YCCE · Head of Department Recognition",
      description:
        "Recipient of Departmental Awards and Medals in both 2024 and 2025, presented by the Head of Department.",
      featured: false,
      icon: "i-award",
      gradient: ["#a98fd6", "#7f6cc0"]
    },
    {
      title: "Hackathon Organizer & Judge",
      meta: "HackML – CompuFest 2026 Organizer",
      description:
        "Served as Hackathon Organizer and Judge, including leading organization for HackML at CompuFest 2026.",
      featured: false,
      icon: "i-award",
      gradient: ["#78b0c8", "#5c8fb3"]
    },
    {
      title: "Technical Community Leadership",
      meta: "ACM YCCE · CTSC · YASH-YCCE",
      description:
        "Database Lead at ACM Community (YCCE), alongside Technical Co-Head at CTSC and Technical Member at YASH-YCCE.",
      featured: false,
      icon: "i-award",
      gradient: ["#8fb7c0", "#6a98a6"]
    }
  ],

  /**
   * Add completed certifications here.
   * Optional fields: `date` (e.g. "2025"), `credentialUrl` (verified link).
   * Omit or leave empty if unavailable — empty values are never rendered.
   */
  certifications: [
    {
      title: "Business Analytics & Data Mining Modelling using R",
      issuer: "IIT Ropar · NPTEL",
      description:
        "Completed coursework covering statistical analytics, data mining workflows, and predictive modelling in R.",
      date: "",
      credentialUrl: "",
      featured: true
    },
    {
      title: "Data Analysis and Decision Making",
      issuer: "NPTEL",
      description:
        "Studied quantitative data analysis methods and structured decision-making frameworks.",
      date: "",
      credentialUrl: "",
      featured: false
    },
    {
      title: "Data Analysis Certification",
      issuer: "LinkedIn Learning",
      description:
        "Completed foundational training in practical data analysis, interpretation, and reporting workflows.",
      date: "",
      credentialUrl: "",
      featured: false
    }
  ],

  skills: [
    {
      category: "Programming Languages",
      items: ["Python", "Java", "C", "SQL"]
    },
    {
      category: "AI & Machine Learning",
      items: [
        "Machine Learning",
        "Deep Learning",
        "CNN",
        "LSTM",
        "Scikit-learn",
        "PyTorch",
        "Generative AI"
      ]
    },
    {
      category: "Data Analytics",
      items: [
        "Pandas",
        "NumPy",
        "Matplotlib",
        "Seaborn",
        "Exploratory Data Analysis",
        "Statistical Analysis",
        "Data Visualization"
      ]
    },
    {
      category: "Databases",
      items: ["MySQL", "PostgreSQL", "Oracle SQL"]
    },
    {
      category: "Visualization & Tools",
      items: [
        "Power BI",
        "Microsoft Excel",
        "Jupyter Notebook",
        "Git",
        "GitHub",
        "VS Code"
      ]
    },
    {
      category: "Fundamentals",
      items: [
        "Data Structures and Algorithms",
        "Object-Oriented Programming",
        "DBMS",
        "Operating Systems",
        "Computer Networks"
      ]
    }
  ]
};
