// ============================================================================
// Centralized Portfolio Data
// Edit this file to update links, add projects, certifications, or CV paths.
// ============================================================================

window.PORTFOLIO_DATA = {
  profile: {
    name: "Abdul Rehman",
    initials: "AR",
    heroLabel: "AI ENTHUSIAST · PYTHON DEVELOPER",
    heroHeading: "Building Intelligent Solutions for Real-World Problems.",
    title: "BS Artificial Intelligence Student · AI/ML & NLP · Python Developer",
    shortIntro:
      "I'm an Artificial Intelligence undergraduate passionate about Machine Learning, Deep Learning, and Natural Language Processing. I enjoy exploring how intelligent systems work and transforming ideas into practical solutions through programming, data, and hardware integration.",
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
    githubUrl: "", // Placeholder: add your GitHub profile URL, e.g. "https://github.com/username"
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
      "I'm currently pursuing my Bachelor's degree in Artificial Intelligence at the University of Engineering and Technology, Lahore. My interests include Machine Learning, Deep Learning, NLP, and emerging AI technologies.",
      "I am particularly interested in understanding how intelligent systems can solve practical problems. Beyond software, I enjoy exploring the integration of AI with hardware to create solutions that interact with the real world.",
      "My long-term goal is to become an AI Engineer capable of developing intelligent applications, integrating APIs and Large Language Models, and building useful AI-powered products.",
      "I believe in continuous learning, experimentation, and turning theoretical knowledge into practical implementations."
    ],
    highlights: [
      {
        title: "AI & Machine Learning",
        icon: "cpu",
        description:
          "Building practical intuition in data preprocessing, classification models, and foundational deep learning & NLP concepts."
      },
      {
        title: "Real-World Problem Solving",
        icon: "target",
        description:
          "Applying structured analytical thinking and Python workflows to turn raw datasets and ideas into measurable outcomes."
      },
      {
        title: "Software + Hardware Integration",
        icon: "circuit",
        description:
          "Bridging intelligent software logic with digital systems and FPGA hardware design to understand computation from RTL up."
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
      note: "Focusing on core AI, programming, data structures, machine learning fundamentals, and digital logic systems."
    },
    {
      institution: "KIPS College",
      degree: "Intermediate (F.Sc. Pre-Medical)",
      campus: null,
      duration: null,
      status: "Completed",
      current: false,
      note: "Built a disciplined analytical foundation in quantitative sciences before transitioning into Artificial Intelligence."
    },
    {
      institution: "Government Atta Muhammad Islamia High School No. 1, Gujranwala",
      degree: "Matriculation",
      campus: null,
      duration: null,
      status: "Completed",
      current: false,
      note: "Completed secondary education with emphasis on science and mathematics."
    }
  ],

  // Honest proficiency tiers without fabricated percentages:
  // "practical"    -> Applied in projects or internship work
  // "foundational" -> Coursework & certified conceptual foundations
  // "learning"     -> Actively studying and deepening capability
  skillCategories: [
    {
      title: "Machine Learning & Data",
      icon: "database",
      description: "Hands-on data workflows applied to real-world classification datasets.",
      skills: [
        { name: "Data Cleaning and Preprocessing", level: "practical" },
        { name: "Feature Engineering", level: "practical" },
        { name: "Exploratory Data Analysis", level: "practical" },
        { name: "Binary Classification", level: "practical" },
        { name: "Model Evaluation", level: "practical" }
      ]
    },
    {
      title: "Programming & Libraries",
      icon: "code",
      description: "Languages and libraries for scripting, data manipulation, and visualization.",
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
      description: "Conceptual grounding and structured study across core AI disciplines.",
      skills: [
        { name: "Artificial Intelligence Fundamentals", level: "foundational" },
        { name: "Machine Learning Fundamentals", level: "foundational" },
        { name: "Natural Language Processing Fundamentals", level: "learning" },
        { name: "Deep Learning Fundamentals", level: "learning" },
        { name: "Prompt Engineering", level: "practical" }
      ]
    },
    {
      title: "Professional Skills",
      icon: "users",
      description: "Communication and collaboration strengthened through teaching and teamwork.",
      skills: [
        { name: "Research and Analysis", level: "practical" },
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
        "Developed a machine learning project to classify global power plants into renewable and non-renewable categories using real-world power generation data.",
      technologies: ["Python", "Pandas", "Matplotlib", "Machine Learning"],
      metrics: [
        { label: "Classification Accuracy", value: "88.9%" },
        { label: "Records Processed", value: "34,934" },
        { label: "Countries Covered", value: "179" }
      ],
      contributions: [
        "Cleaned and preprocessed 34,934 power plant records across 179 countries.",
        "Performed exploratory data analysis.",
        "Applied feature engineering.",
        "Trained and evaluated a binary classification model.",
        "Achieved 88.9% classification accuracy.",
        "Visualized power plant capacity and commissioning trends."
      ],
      caseStudy: {
        problem:
          "Real-world global energy datasets contain missing values, inconsistent fuel metadata, and wide regional variations across thousands of power facilities.",
        approach:
          "Cleaned 34,934 records spanning 179 countries using Pandas, engineered domain-relevant features, explored capacity and commissioning year distributions via Matplotlib, and trained a binary classifier to separate renewable from non-renewable plants.",
        outcome:
          "Reached 88.9% classification accuracy alongside clear visual breakdowns of global capacity and commissioning trends."
      },
      githubUrl: "" // Placeholder: add repository URL when available
    },
    {
      id: "parameterized-nbit-alu",
      variant: "hardware",
      title: "Parameterized N-Bit ALU Design",
      category: "Digital Systems / Hardware Design",
      description:
        "Designed a modular, parameterized Arithmetic Logic Unit for digital systems, supporting 24 different operations.",
      technologies: ["SystemVerilog", "Vivado", "QuestaSim", "Nexys A7 FPGA"],
      metrics: [
        { label: "Supported Operations", value: "24" },
        { label: "Architecture", value: "N-Bit RTL" },
        { label: "Target Platform", value: "Nexys A7" }
      ],
      contributions: [
        "Developed a width-configurable ALU architecture.",
        "Implemented 24 operations.",
        "Designed reusable RTL modules.",
        "Simulated and validated the design.",
        "Worked with status flags and FPGA implementation."
      ],
      caseStudy: {
        problem:
          "Fixed-width arithmetic logic units require rewriting RTL when datapath widths change across different digital subsystems.",
        approach:
          "Structured a parameterized SystemVerilog RTL design supporting arbitrary N-bit widths, 24 distinct arithmetic/logic operations, and status flag outputs, then verified functionality in QuestaSim and synthesized for the Nexys A7 FPGA using Vivado.",
        outcome:
          "Delivered a reusable, simulation-validated modular hardware block ready for FPGA deployment."
      },
      githubUrl: "" // Placeholder: add repository URL when available
    }
  ],

  experience: [
    {
      role: "Python Programming Intern",
      organization: "CodeAlpha",
      period: "10 May 2026 – 10 June 2026",
      type: "Virtual Internship",
      highlights: [
        "Participated in the CodeAlpha Virtual Internship Program.",
        "Focused on Python programming.",
        "Developed practical programming experience through internship activities."
      ]
    },
    {
      role: "Mathematics and Sciences Teacher",
      organization: "Academy of Mathematics and Sciences",
      period: "Sep 2024 – Jan 2025 (~6 months)",
      type: "Teaching Experience",
      highlights: [
        "Worked as a teacher after completing Intermediate education.",
        "Developed communication, explanation, time-management, and interpersonal skills."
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
      date: "Not listed on certificate",
      fileType: "pdf",
      filePath: "assets/certificates/certificate-imay79arroa9-1781468200.pdf",
      fileName: "certificate-imay79arroa9-1781468200.pdf",
      verifyUrl: "",
      verifyNote: "Verification link pending / not listed on certificate.",
      collaborators: null
    },
    {
      id: "ai-fluency",
      title: "AI Fluency: Framework & Foundations",
      issuer: "Anthropic",
      date: "Not listed on certificate",
      fileType: "pdf",
      filePath: "assets/certificates/certificate-jjxbktebhz9v-1781467187.pdf",
      fileName: "certificate-jjxbktebhz9v-1781467187.pdf",
      verifyUrl: "",
      verifyNote: "Verification link pending / not listed on certificate.",
      collaborators: "UCC, Ringling College of Art + Design, and HEA Higher Education Authority / National Forum"
    },
    {
      id: "codealpha-internship",
      title: "Python Programming Internship",
      issuer: "CodeAlpha",
      date: "10 May 2026 – 10 June 2026",
      fileType: "pdf",
      filePath: "assets/certificates/Abdul Rehman.pdf",
      fileName: "Abdul Rehman.pdf",
      verifyUrl: "",
      verifyNote: "Student ID: CA/DF1/67802 · Issued 27th June 2026",
      collaborators: null
    }
  ],

  services: [
    {
      title: "Machine Learning Development",
      icon: "cpu",
      items: [
        "Developing classification models",
        "Model training and evaluation",
        "Practical ML experimentation"
      ]
    },
    {
      title: "Data Cleaning & Analysis",
      icon: "barChart",
      items: [
        "Data preprocessing",
        "Exploratory data analysis",
        "Feature engineering and visualization"
      ]
    },
    {
      title: "Prompt Engineering",
      icon: "sparkles",
      items: [
        "Designing effective prompts",
        "Improving AI interaction workflows",
        "Structuring prompts for productivity"
      ]
    },
    {
      title: "Python Programming & Automation",
      icon: "terminal",
      items: [
        "Python scripting",
        "Repetitive task automation",
        "Data processing solutions"
      ]
    }
  ],

  careerInterests: {
    heading: "Where I'm Heading",
    disclaimer:
      "Active learning tracks and long-term engineering interests I am currently exploring alongside my BS in Artificial Intelligence.",
    topics: [
      {
        name: "Large Language Models (LLMs)",
        tag: "01",
        summary: "Understanding transformer architectures, context orchestration, and applied LLM workflows."
      },
      {
        name: "API Integration",
        tag: "02",
        summary: "Connecting AI models and Python backends to external services and real user applications."
      },
      {
        name: "Generative AI",
        tag: "03",
        summary: "Exploring structured generation, prompt frameworks, and responsible creative tooling."
      },
      {
        name: "Advanced Machine Learning",
        tag: "04",
        summary: "Deepening model selection, validation rigor, and feature engineering beyond baseline classifiers."
      },
      {
        name: "Deep Learning",
        tag: "05",
        summary: "Studying neural architectures, representation learning, and training fundamentals."
      },
      {
        name: "NLP Applications",
        tag: "06",
        summary: "Building text understanding, semantic workflows, and language-driven utilities."
      },
      {
        name: "AI + Hardware Integration",
        tag: "07",
        summary: "Combining intelligent software with digital systems and embedded/FPGA hardware."
      }
    ]
  }
};
