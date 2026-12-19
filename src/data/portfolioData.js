// ============================================================================
// Centralized Portfolio Data
// ============================================================================

window.PORTFOLIO_DATA = {
  profile: {
    name: "Abdul Rehman",
    initials: "AR",
    heroLabel: "AI ENTHUSIAST · PYTHON DEVELOPER",
    heroHeading: "Building Intelligent Solutions for Real-World Problems.",
    title: "BS Artificial Intelligence Student · AI/ML & NLP · Python Developer",
    shortIntro:
      "AI undergraduate at UET Lahore focused on Machine Learning, Deep Learning, NLP, Python, and software–hardware integration.",
    photoCandidates: [
      "assets/profile-studio.jpg",
      "assets/Professional Outdoor Portrait (1).png",
      "assets/profile.jpg",
      "assets/profile.jpeg",
      "assets/profile.png",
      "assets/profile.webp"
    ],
    photoFallback: "assets/profile-placeholder.svg",
    cvUrl: "assets/Abdul-Rehman-CV.pdf",
    email: "reabdul162@gmail.com",
    phone: "+92 321 0000951",
    phoneHref: "tel:+923210000951",
    linkedinUrl: "https://linkedin.com/in/abdulrehman-5a5739375",
    githubUrl: "",
    location: "Lahore, Pakistan"
  },

  navLinks: [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "education", label: "Education" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "experience", label: "Experience" },
    { id: "certifications", label: "Certifications" },
    { id: "services", label: "Services" },
    { id: "contact", label: "Contact" }
  ],

  about: {
    heading: "Curiosity Drives Innovation.",
    paragraphs: [
      "Pursuing a BS in Artificial Intelligence at UET Lahore with focus on Machine Learning, Deep Learning, NLP, and emerging AI.",
      "Focused on turning theory into practical AI applications, LLM/API workflows, and software–hardware systems."
    ],
    highlights: [
      {
        title: "AI & Machine Learning",
        icon: "cpu",
        description: "Data preprocessing, classification models, and DL/NLP foundations."
      },
      {
        title: "Real-World Problem Solving",
        icon: "target",
        description: "Python data workflows delivering clear, measurable results."
      },
      {
        title: "Software + Hardware Integration",
        icon: "circuit",
        description: "Connecting intelligent software with SystemVerilog & FPGA logic."
      }
    ]
  },

  education: [
    {
      institution: "University of Engineering and Technology (UET), Lahore",
      degree: "Bachelor of Science in Artificial Intelligence",
      campus: "Main Campus",
      duration: "2025–2029",
      status: "Currently Pursuing",
      current: true,
      note: "Core focus: Artificial Intelligence, Python, Data Structures, ML Fundamentals, and Digital Logic Design."
    }
  ],

  skillCategories: [
    {
      title: "Machine Learning & Data",
      icon: "database",
      description: "Applied data & classification workflows.",
      skills: [
        { name: "Data Cleaning & Preprocessing", level: "practical" },
        { name: "Feature Engineering", level: "practical" },
        { name: "Exploratory Data Analysis", level: "practical" },
        { name: "Binary Classification", level: "practical" },
        { name: "Model Evaluation", level: "practical" }
      ]
    },
    {
      title: "Programming & Libraries",
      icon: "code",
      description: "Core languages, data libraries, and version control.",
      skills: [
        { name: "Python", level: "practical" },
        { name: "Pandas & NumPy", level: "practical" },
        { name: "Matplotlib & Scikit-learn", level: "practical" },
        { name: "C++ & Data Structures", level: "foundational" },
        { name: "Git & GitHub", level: "foundational" }
      ]
    },
    {
      title: "AI Foundations",
      icon: "brain",
      description: "Core AI disciplines and prompt design.",
      skills: [
        { name: "AI & ML Fundamentals", level: "foundational" },
        { name: "NLP Fundamentals", level: "learning" },
        { name: "Deep Learning Fundamentals", level: "learning" },
        { name: "Prompt Engineering", level: "practical" }
      ]
    },
    {
      title: "Professional Skills",
      icon: "users",
      description: "Communication, documentation, and teamwork.",
      skills: [
        { name: "Research & Analysis", level: "practical" },
        { name: "Technical Documentation", level: "practical" },
        { name: "Team Collaboration", level: "practical" },
        { name: "Written Communication", level: "practical" }
      ]
    }
  ],

  projects: [
    {
      id: "global-power-plants",
      variant: "ml",
      title: "Global Power Plants — Renewable vs. Non-Renewable Classification",
      category: "Machine Learning / Data Analysis",
      description:
        "Binary classification model categorizing global power plants using real-world generation data.",
      technologies: ["Python", "Pandas", "Matplotlib", "Machine Learning"],
      metrics: [
        { label: "Accuracy", value: "88.9%" },
        { label: "Records", value: "34,934" },
        { label: "Countries", value: "179" }
      ],
      contributions: [
        "Cleaned 34,934 records across 179 countries.",
        "Performed EDA and feature engineering.",
        "Trained & evaluated classifier (88.9% accuracy).",
        "Visualized capacity and commissioning trends."
      ],
      caseStudy: {
        problem: "Global energy data contained missing fields and wide regional inconsistencies.",
        approach: "Cleaned 34,934 records with Pandas, engineered features, visualized trends, and trained a binary classifier.",
        outcome: "Achieved 88.9% classification accuracy across 179 countries."
      },
      githubUrl: ""
    },
    {
      id: "parameterized-nbit-alu",
      variant: "hardware",
      title: "Parameterized N-Bit ALU Design",
      category: "Digital Systems / Hardware Design",
      description:
        "Modular, width-configurable SystemVerilog ALU supporting 24 operations for FPGA.",
      technologies: ["SystemVerilog", "Vivado", "QuestaSim", "Nexys A7 FPGA"],
      metrics: [
        { label: "Operations", value: "24" },
        { label: "Architecture", value: "N-Bit RTL" },
        { label: "Platform", value: "Nexys A7" }
      ],
      contributions: [
        "Parameterized N-bit reusable RTL architecture.",
        "Implemented 24 operations with status flags.",
        "Simulated in QuestaSim & synthesized in Vivado (Nexys A7)."
      ],
      caseStudy: {
        problem: "Fixed-width ALUs require RTL rewrites across varying datapath widths.",
        approach: "Built parameterized SystemVerilog RTL with 24 operations and status flags; verified via QuestaSim and Vivado.",
        outcome: "Reusable, simulation-validated hardware block ready for Nexys A7 FPGA."
      },
      githubUrl: ""
    }
  ],

  experience: [
    {
      role: "Python Programming Intern",
      organization: "CodeAlpha",
      period: "May 2026 – June 2026",
      type: "Virtual Internship",
      highlights: [
        "Built practical Python scripts and solved programming tasks."
      ]
    },
    {
      role: "Mathematics & Sciences Teacher",
      organization: "Academy of Mathematics and Sciences",
      period: "Sep 2024 – Jan 2025",
      type: "Teaching (~6 months)",
      highlights: [
        "Taught Mathematics & Sciences; strengthened communication and clarity."
      ]
    }
  ],

  certifications: [
    {
      id: "ai-fundamentals",
      title: "AI Fundamentals",
      issuer: "Google (via Coursera)",
      date: "July 24, 2026",
      fileType: "pdf",
      filePath: "assets/certificates/AI Fundamentals.pdf",
      fileName: "AI Fundamentals.pdf",
      verifyUrl: "https://coursera.org/verify/9N2GKXBKKKWF",
      verifyNote: null,
      collaborators: null
    },
    {
      id: "ai-brainstorming",
      title: "AI for Brainstorming and Planning",
      issuer: "Google (via Coursera)",
      date: "July 24, 2026",
      fileType: "pdf",
      filePath: "assets/certificates/AI Brainstrominig.pdf",
      fileName: "AI Brainstrominig.pdf",
      verifyUrl: "https://coursera.org/verify/W0U0VUWD3DCJ",
      verifyNote: null,
      collaborators: null
    },
    {
      id: "ai-research-insights",
      title: "AI for Research and Insights",
      issuer: "Google (via Coursera)",
      date: "August 2, 2026",
      fileType: "pdf",
      filePath: "assets/certificates/AI Research and Insight.pdf",
      fileName: "AI Research and Insight.pdf",
      verifyUrl: "https://coursera.org/verify/S8K8KNW1RHZE",
      verifyNote: null,
      collaborators: null
    },
    {
      id: "claude-101",
      title: "Claude 101",
      issuer: "Anthropic",
      date: "Completed",
      fileType: "pdf",
      filePath: "assets/certificates/certificate-imay79arroa9-1781468200.pdf",
      fileName: "certificate-imay79arroa9-1781468200.pdf",
      verifyUrl: "",
      verifyNote: null,
      collaborators: null
    },
    {
      id: "ai-fluency",
      title: "AI Fluency: Framework & Foundations",
      issuer: "Anthropic",
      date: "Completed",
      fileType: "pdf",
      filePath: "assets/certificates/certificate-jjxbktebhz9v-1781467187.pdf",
      fileName: "certificate-jjxbktebhz9v-1781467187.pdf",
      verifyUrl: "",
      verifyNote: null,
      collaborators: "UCC, Ringling College of Art + Design, HEA"
    },
    {
      id: "codealpha-internship",
      title: "Python Programming Internship",
      issuer: "CodeAlpha",
      date: "May 2026 – June 2026",
      fileType: "pdf",
      filePath: "assets/certificates/Abdul Rehman.pdf",
      fileName: "Abdul Rehman.pdf",
      verifyUrl: "",
      verifyNote: "ID: CA/DF1/67802",
      collaborators: null
    }
  ],

  services: [
    {
      title: "Machine Learning",
      icon: "cpu",
      items: ["Classification models", "Training & evaluation", "ML experimentation"]
    },
    {
      title: "Data Analysis",
      icon: "barChart",
      items: ["Data cleaning", "Exploratory analysis", "Feature engineering & plots"]
    },
    {
      title: "Prompt Engineering",
      icon: "sparkles",
      items: ["Effective prompt design", "AI workflow optimization", "Structured prompting"]
    },
    {
      title: "Python & Automation",
      icon: "terminal",
      items: ["Python scripting", "Task automation", "Data processing"]
    }
  ],

  careerInterests: {
    heading: "Where I'm Heading",
    disclaimer: "Active learning tracks alongside my BS in Artificial Intelligence.",
    topics: [
      {
        name: "Large Language Models (LLMs)",
        tag: "01",
        summary: "Transformer workflows and context orchestration."
      },
      {
        name: "API Integration",
        tag: "02",
        summary: "Connecting AI models and Python backends to applications."
      },
      {
        name: "Generative AI",
        tag: "03",
        summary: "Structured generation and applied prompt systems."
      },
      {
        name: "Advanced Machine Learning",
        tag: "04",
        summary: "Model selection, validation, and feature engineering."
      },
      {
        name: "Deep Learning",
        tag: "05",
        summary: "Neural architectures and representation learning."
      },
      {
        name: "NLP Applications",
        tag: "06",
        summary: "Text understanding and language-driven tools."
      },
      {
        name: "AI + Hardware Integration",
        tag: "07",
        summary: "Intelligent software paired with embedded & FPGA systems."
      }
    ]
  }
};
