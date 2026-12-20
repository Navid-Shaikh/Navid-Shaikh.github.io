// Portfolio configuration for Naveed Mohd Hanif Shaikh
// Edit this file to update your bio, experience, projects, skills, or roadmap.

const PORTFOLIO_DATA = {
  profile: {
    name: "Naveed Shaikh",
    fullName: "Naveed Mohd Hanif Shaikh",
    handle: "Navid-Shaikh",
    role: "Data Analyst & Project Manager",
    tagline:
      "B.Tech AI & Data Science graduate (Aug 2026, 7.0 CGPA) and Project Manager at Infostack Software Development Training and Research Centre — turning raw data into clear decisions while building my Cybersecurity foundation.",
    statusBadge: "Project Manager @ Infostack • Open to Data Analyst Roles",
    location: "Solapur, Maharashtra, India",
    avatarUrl: "https://avatars.githubusercontent.com/u/176488640?v=4",
    email: "shaikhnavid244@gmail.com",
    github: "https://github.com/Navid-Shaikh",
    linkedin: "https://www.linkedin.com/in/naveed-shaikh-a25aa225b"
  },

  metrics: [
    { value: "7.0", suffix: "", label: "B.Tech CGPA", sub: "AI & Data Science • Aug 2026" },
    { value: "1", suffix: "+", label: "Leadership Role", sub: "PM @ Infostack Centre" },
    { value: "4", suffix: "", label: "Core Builds", sub: "Data, AI, CV & Security" },
    { value: "8", suffix: "W", label: "Cyber Roadmap", sub: "Web Pentesting Track" }
  ],

  experience: [
    {
      title: "Project Manager",
      org: "Infostack Software Development Training and Research Centre",
      period: "Present • Solapur",
      badge: "Current Role",
      description:
        "Leading technical project delivery and hands-on IT training operations at Infostack — coordinating software development workflows, guiding trainee builds, and aligning research/client deliverables.",
      highlights: [
        "End-to-end project planning, milestone tracking, and team coordination",
        "Mentoring students & trainees on Python, SQL, and practical software builds",
        "Bridging technical execution with real-world training & outsourcing goals"
      ]
    }
  ],

  education: [
    {
      degree: "B.Tech in Artificial Intelligence & Data Science",
      institution: "N.K. Orchid College of Engineering & Technology, Solapur",
      period: "Completed August 2026",
      score: "7.0 CGPA",
      highlights: [
        "Core focus on Data Science, Machine Learning, Computer Vision, and NLP",
        "Capstone Project: AI-Based Diabetes Risk Prediction"
      ]
    }
  ],

  projects: [
    {
      id: "diabetes-ai",
      title: "AI-Based Diabetes Risk Prediction",
      category: "AI / Healthcare",
      filter: "data-ai",
      status: "Completed",
      visualType: "ml-curve",
      description:
        "Final-year B.Tech capstone predicting diabetes risk using supervised ML classification models and a clean web interface.",
      overview:
        "Built as my final-year B.Tech AI & Data Science capstone, this system preprocesses clinical health indicators and applies trained ML classifiers to output early diabetes risk assessments through an accessible web front end.",
      impact: [
        "Structured feature preprocessing & model evaluation pipeline",
        "Web-based input interface for instant risk prediction",
        "Demonstrates end-to-end ML-to-web deployment"
      ],
      tech: ["Python", "Machine Learning", "HTML/CSS", "Data Preprocessing"],
      repoUrl: "https://github.com/Navid-Shaikh/AI-Based-Diabetes-Risk-Prediction"
    },
    {
      id: "powerbi-sql",
      title: "Power BI Dashboard & SQL Analysis",
      category: "Data Analytics • BI",
      filter: "data-ai",
      status: "Completed",
      visualType: "bi-chart",
      description:
        "End-to-end data analytics showcase featuring raw data cleaning, structured SQL queries, and interactive Power BI dashboards.",
      overview:
        "Designed to demonstrate core Data Analyst workflows: querying and aggregating raw datasets in SQL, transforming tables, and surfacing KPIs through interactive Power BI visuals for executive decision-making.",
      impact: [
        "Raw-to-clean SQL querying & aggregation scripts",
        "Interactive KPI cards, trend lines, and sliceable visuals",
        "Actionable business insights from unstructured datasets"
      ],
      tech: ["Power BI", "SQL", "Data Cleaning", "Data Visualization"],
      repoUrl: "https://github.com/Navid-Shaikh/Power_BI_Dashboard"
    },
    {
      id: "pose-estimation",
      title: "Human Pose Estimation Project",
      category: "Computer Vision • Python",
      filter: "data-ai",
      status: "Completed",
      visualType: "pose-mesh",
      description:
        "Real-time exercise tracking and posture analysis system built with Python and Computer Vision to evaluate form accuracy.",
      overview:
        "Applies real-time keypoint detection in Python to track body joint angles during workouts, providing live posture feedback and repetition counting.",
      impact: [
        "Real-time frame-by-frame joint angle geometry",
        "Automated posture & exercise form evaluation",
        "Built on Python, NumPy, and Computer Vision pipelines"
      ],
      tech: ["Python", "Computer Vision", "Deep Learning", "NumPy"],
      repoUrl: "https://github.com/Navid-Shaikh/Human-Pose-Estimation-Project"
    },
    {
      id: "log-analyzer",
      title: "Python Security Log Analyzer",
      category: "Cybersecurity • Upcoming",
      filter: "security",
      status: "Planned",
      visualType: "sec-logs",
      description:
        "Upcoming Python CLI tool to parse web/auth server logs, detect brute-force attempts, and flag anomalous IP patterns.",
      overview:
        "Part of my 8-week Cybersecurity learning roadmap: combining my Python & Data Analytics background to build a fast log-parsing utility that flags suspicious HTTP status spikes and brute-force login bursts.",
      impact: [
        "Automated parsing of Apache/Nginx & auth logs",
        "Brute-force & anomalous request threshold alerts",
        "Bridges Data Analytics with Defensive/Offensive Security"
      ],
      tech: ["Python", "Regex", "Log Parsing", "Security Analytics"],
      repoUrl: null
    }
  ],

  skills: {
    "Data Analytics & BI": {
      summary: "Turning messy tables into clear, decision-ready metrics and dashboards.",
      items: ["Python", "Pandas", "NumPy", "Matplotlib", "SQL (MySQL)", "Power BI", "Excel", "EDA"]
    },
    "AI & Software Dev": {
      summary: "Engineering ML models, computer vision pipelines, and cross-platform apps.",
      items: ["Machine Learning", "Deep Learning", "Computer Vision", "NLP", "Flutter", ".NET", "C", "HTML/CSS/JS"]
    },
    "Project Management": {
      summary: "Leading teams, scoping deliverables, and mentoring technical talent at Infostack.",
      items: ["Project Planning", "Team Coordination", "Milestone Delivery", "Technical Mentoring", "Git & GitHub"]
    },
    "Cybersecurity (Learning)": {
      summary: "Actively building hands-on web security skills through an 8-week lab roadmap.",
      items: ["HTTP & Web Foundations", "Burp Suite", "Nmap", "Wireshark", "OWASP Top 10", "Ubuntu WSL"]
    }
  },

  goals: {
    primaryTrack: {
      title: "Career in Data Analytics",
      subtitle: "Primary Focus",
      items: [
        "Apply Python, SQL, and Power BI to solve real-world business and operational problems.",
        "Build end-to-end data pipelines, KPI dashboards, and reproducible EDA case studies.",
        "Grow into Data Analyst / BI Analyst roles leveraging my AI & Data Science degree and PM experience."
      ]
    },
    secondaryTrack: {
      title: "Cybersecurity Learning Track",
      subtitle: "Eager to Learn • 8-Week Roadmap",
      items: [
        "Weeks 1–2: Web Security Foundations (HTTP, DevTools, Burp Suite Community, Recon).",
        "Weeks 3–5: Core Vulnerabilities (SQL Injection, XSS, Authentication, Access Control / IDOR).",
        "Weeks 6–8: OWASP Juice Shop local assessment, Python Log Analyzer, & Pentest Reporting."
      ]
    }
  }
};
