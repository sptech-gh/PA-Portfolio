import { CVExperience, CVEducation } from '@/types'

// Professional Summary
export const cvProfile = `
Full-Stack Software Developer designing, building, and deploying production web applications,
management systems, and applied machine learning solutions since 2021. Founder and Software
Developer at Apexkensa, delivering full-lifecycle software across healthcare, education,
logistics, agriculture, and commerce using TypeScript, JavaScript, Python, PHP, React,
Next.js, Node.js, and relational/NoSQL databases. Leverages AI-assisted engineering tools
(Claude, Codex, Antigravity) to accelerate architecture, implementation, and debugging while
maintaining high standards for code quality, performance, and reliability.
`.trim()

// Core Competencies
export const coreSkills = [
  'Full-Stack Web Application Development',
  'Software Architecture & System Design',
  'AI-Assisted Development & Generative AI',
  'Applied Machine Learning & Data Analysis',
  'End-to-End Product Development',
  'Technical Leadership & Project Delivery',
]

// Professional Experience
export const experience: CVExperience[] = [
  {
    title: 'Founder & Software Developer',
    organization: 'Apexkensa',
    period: 'September 2021 – Present',
    description:
      'Design, build, and ship custom web applications and operational platforms for SMEs and corporate organizations across Ghana.',
    highlights: [
      'Architected and developed scalable production platforms—including hospital management, school management, and digital marketplace systems—serving organizations across healthcare, education, logistics, agriculture, and commerce',
      'Owned the full software development lifecycle (SDLC) from requirements analysis and system design through deployment, maintaining technical quality and user-centered design',
      'Led and mentored junior developers while introducing optimization practices that improved application performance by 25%',
      'Integrated AI development tools (Claude, Codex, Antigravity) into daily engineering workflows to accelerate prototyping, refactoring, and debugging while maintaining production code quality',
      'Partnered with business and organizational stakeholders to translate complex operational workflows into maintainable web software',
    ],
  },
  {
    title: 'Team Lead',
    organization: 'SolveIT Ghana',
    period: 'May 2018 – March 2020',
    description:
      'Supervised IT support operations and coordinated technical service delivery for client organizations.',
    highlights: [
      'Streamlined support workflows and operational processes, increasing team efficiency by 30%',
      'Trained and onboarded technical staff on IT systems, structured troubleshooting, and client support standards',
      'Administered system backup schedules and data recovery protocols to safeguard business continuity and data integrity',
    ],
  },
  {
    title: 'Administrator & ICT Educator',
    organization: 'The Rohi School',
    period: 'January 2016 – April 2018',
    description:
      'Directed school administrative operations and delivered ICT curriculum instruction to junior students.',
    highlights: [
      'Introduced digital tools for attendance tracking and academic reporting, reducing manual administrative errors by 40%',
      'Managed core administrative functions including budgeting and staff supervision',
      'Instructed and mentored 30+ students in ICT fundamentals, supporting strong outcomes in final examinations',
      'Awarded Best ICT Educator (2018) for instructional excellence',
    ],
  },
]

// Education
export const education: CVEducation[] = [
  {
    qualification: 'Bachelor of Science in Computer Science and Information Systems',
    institution: 'Data Link Institute, Tema',
    year: 'April 2022',
    notes:
      'Relevant Coursework: Database Systems, Software Engineering, Data Structures, Artificial Intelligence Concepts',
  },
  {
    qualification: 'Certificate of Higher Education in System Support and Analysis',
    institution: 'Data Link Institute, Tema',
    year: 'December 2007',
  },
  {
    qualification: 'Certificate in General Science',
    institution: 'Tema Methodist Day Secondary School',
    year: 'September 2002',
  },
]

// Certifications
export const certifications: CVEducation[] = [
  {
    qualification: 'Generative AI & Advanced Prompt Engineering',
    institution: 'Thrive Africa EduTech',
    year: 'June 2026',
    notes:
      '12-week professional program (36 hours; Credential ID: TA/GA/25/504). Completed all modules and final project covering Generative AI Fundamentals, Text Generation with GPT Models, Prompt Engineering, Advanced Prompting Techniques, Image Generation (GAN, Stable Diffusion, DALL·E), Multimodal Generative AI, Model Fine-Tuning, Evaluation, and Deployment Strategies.',
  },
  {
    qualification: 'Machine Learning & AI',
    institution: 'Thrive Africa',
    year: 'April 2025',
    notes:
      'Applied machine learning training including an end-to-end customer support ticket classification project built with Python and Scikit-learn.',
  },
]

// Technical Skills by Category
export const technicalSkills = {
  languages: ['Python', 'JavaScript', 'TypeScript', 'PHP', 'SQL', 'HTML', 'CSS'],
  frameworks: ['Next.js', 'React', 'Node.js', 'Express.js', 'CodeIgniter', 'Bootstrap'],
  databases: ['MySQL', 'MongoDB', 'PostgreSQL'],
  tools: ['Git', 'GitHub', 'Vercel', 'WordPress', 'Claude', 'Codex', 'Antigravity'],
  aiml: [
    'AI-Assisted Development',
    'Machine Learning',
    'Natural Language Processing (NLP)',
    'Scikit-learn',
    'NLTK',
    'Generative AI',
    'Prompt Engineering',
    'Data Analysis',
  ],
  other: ['REST API Design', 'API Integration', 'System Architecture', 'Full-Stack Development'],
}

// Research & ML Projects
export const researchProjects = [
  {
    title: 'Customer Ticket Classification Model',
    context: 'Thrive Africa Internship — April 2025',
    description:
      'Developed and optimized a supervised machine learning classification model in Python and Scikit-learn to automate customer support ticket categorization and helpdesk routing; contributed to feature engineering and model evaluation pipelines.',
    url: 'https://github.com/sptech-gh/Thrive_Internship_ML_A',
  },
  {
    title: 'Hotel Recommendation System',
    context: 'Personal Project',
    description:
      'Built a natural language processing (NLP) recommendation system using Python, NLTK, and Scikit-learn to extract structured hotel insights from unstructured customer review data.',
    url: 'https://github.com/sptech-gh/Hotel-Recommendation-System-NLP',
  },
]
