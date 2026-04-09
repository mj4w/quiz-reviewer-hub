export type QuizItem = {
  id: number;
  type: "Identification" | "Multiple Choice";
  question: string;
  answer: string;
  choices?: string[];
};

export const quizItems: QuizItem[] = [
  {
    id: 1,
    type: "Identification",
    question:
      "The course code used for Entrepreneurial Behavior in the PDF module.",
    answer: "ENTR 101",
  },
  {
    id: 2,
    type: "Identification",
    question:
      "The concept broadly defined as people managing a business with the intention of expanding it through innovation and leadership.",
    answer: "Entrepreneurs",
  },
  {
    id: 3,
    type: "Identification",
    question:
      "The concept linked in the preface to successfully exploiting innovative ideas in a commercially competitive market.",
    answer: "Entrepreneurship",
  },
  {
    id: 4,
    type: "Identification",
    question:
      "The field directly concerned with understanding, prediction, and control of human behavior in enterprises and businesses.",
    answer: "Entrepreneurial Behavior",
  },
  {
    id: 5,
    type: "Identification",
    question:
      "The lesson topic that treats organizations as social systems in the module.",
    answer: "The Nature of Organization as a Social System",
  },
  {
    id: 6,
    type: "Identification",
    question:
      "The lesson topic focused on personal patterns, attitudes, and responses at the individual level.",
    answer: "Individual Behavior",
  },
  {
    id: 7,
    type: "Identification",
    question:
      "The lesson in the module that includes communication, rapport, negotiation, persuasion, and team building competencies.",
    answer: "Interpersonal Skills",
  },
  {
    id: 8,
    type: "Identification",
    question:
      "The competency involving the exchange of ideas clearly and effectively with others.",
    answer: "Communication skills",
  },
  {
    id: 9,
    type: "Identification",
    question:
      "The skill of creating trust and positive connection with other people.",
    answer: "Rapport",
  },
  {
    id: 10,
    type: "Identification",
    question:
      "The skill of resolving disagreements constructively to reach a workable outcome.",
    answer: "Conflict resolution",
  },
  {
    id: 11,
    type: "Identification",
    question:
      "The skill of reaching agreement through discussion and compromise.",
    answer: "Negotiation",
  },
  {
    id: 12,
    type: "Identification",
    question:
      "The skill used to influence others to accept an idea, proposal, or action.",
    answer: "Persuasion",
  },
  {
    id: 13,
    type: "Identification",
    question:
      "The competency that helps a person handle pressure and tension effectively.",
    answer: "Personal stress management",
  },
  {
    id: 14,
    type: "Identification",
    question:
      "The ability to work with others toward a shared objective.",
    answer: "Team building",
  },
  {
    id: 15,
    type: "Identification",
    question:
      "The competency that involves seeing long-term direction and aligning actions with goals.",
    answer: "Strategic thinking",
  },
  {
    id: 16,
    type: "Identification",
    question:
      "The lesson centered on speaking before an audience with confidence and structure.",
    answer: "Public Speaking",
  },
  {
    id: 17,
    type: "Identification",
    question:
      "The lesson that combines influence and bargaining in entrepreneurial settings.",
    answer: "Persuasion Negotiating Skills",
  },
  {
    id: 18,
    type: "Identification",
    question:
      "The type of behavior that expresses one’s ideas and rights clearly while respecting others.",
    answer: "Assertive behavior",
  },
  {
    id: 19,
    type: "Identification",
    question:
      "The lesson topic dealing with disagreement and methods for settling it productively.",
    answer: "Resolving Conflict",
  },
  {
    id: 20,
    type: "Identification",
    question:
      "The lesson topic focused on leading, directing, and guiding subordinates.",
    answer: "Supervisory Behavior",
  },
  {
    id: 21,
    type: "Identification",
    question:
      "The lesson topic concerning how organizations respond to external conditions to remain effective.",
    answer: "Environmental Adaptation and Organizational Effectiveness",
  },
  {
    id: 22,
    type: "Identification",
    question:
      "The process described in the module as helping explain why people act the way they do to satisfy needs.",
    answer: "Motivation",
  },
  {
    id: 23,
    type: "Identification",
    question:
      "The motivation theory that arranges human needs from basic to higher-level needs.",
    answer: "Maslow's hierarchy of needs",
  },
  {
    id: 24,
    type: "Identification",
    question:
      "The theorist associated in the module with the hierarchy of needs.",
    answer: "Abraham Maslow",
  },
  {
    id: 25,
    type: "Identification",
    question:
      "The motivation theory by Frederick Herzberg that separates motivators from hygiene factors.",
    answer: "Two-Factor Theory",
  },
  {
    id: 26,
    type: "Identification",
    question:
      "The theorist associated with the Two-Factor Theory.",
    answer: "Frederick Herzberg",
  },
  {
    id: 27,
    type: "Identification",
    question:
      "The process of selecting, organizing, and interpreting stimuli to give them meaning.",
    answer: "Perception",
  },
  {
    id: 28,
    type: "Identification",
    question:
      "The process by which behavior is strengthened through consequences or rewards.",
    answer: "Reinforcement",
  },
  {
    id: 29,
    type: "Identification",
    question:
      "A set of observable actions and responses shown by a person in an organization.",
    answer: "Behavior",
  },
  {
    id: 30,
    type: "Identification",
    question:
      "Relatively enduring qualities or tendencies of a person referred to in the module.",
    answer: "Traits",
  },
  {
    id: 31,
    type: "Identification",
    question:
      "The ability to understand and manage one’s own emotions and relationships with others.",
    answer: "Emotional intelligence",
  },
  {
    id: 32,
    type: "Identification",
    question:
      "A style of communication that attacks or dominates others instead of respecting them.",
    answer: "Aggressive behavior",
  },
  {
    id: 33,
    type: "Identification",
    question:
      "A style of communication where a person avoids expressing wants, ideas, or rights.",
    answer: "Passive behavior",
  },
  {
    id: 34,
    type: "Identification",
    question:
      "The leadership style where managers exchange rewards for performance and compliance.",
    answer: "Transactional leadership",
  },
  {
    id: 35,
    type: "Identification",
    question:
      "The leadership style that inspires followers through vision, communication, and change.",
    answer: "Transformational leadership",
  },
  {
    id: 36,
    type: "Identification",
    question:
      "The leadership style in the module described as moving people toward shared dreams.",
    answer: "Visionary leadership",
  },
  {
    id: 37,
    type: "Identification",
    question:
      "The leadership style that connects what a person wants with organizational goals.",
    answer: "Coaching leadership",
  },
  {
    id: 38,
    type: "Identification",
    question:
      "The leadership style that creates harmony by connecting people to each other.",
    answer: "Affiliative leadership",
  },
  {
    id: 39,
    type: "Identification",
    question:
      "The leadership style that values people’s input and gains commitment through participation.",
    answer: "Democratic leadership",
  },
  {
    id: 40,
    type: "Identification",
    question:
      "The leadership style that meets challenging goals by setting a high standard of performance.",
    answer: "Pacesetting leadership",
  },
  {
    id: 41,
    type: "Identification",
    question:
      "The leadership style that gives clear directions especially in emergencies.",
    answer: "Commanding leadership",
  },
  {
    id: 42,
    type: "Identification",
    question:
      "The concept in the module referring to standards of right and wrong in business behavior.",
    answer: "Ethics",
  },
  {
    id: 43,
    type: "Identification",
    question:
      "The broad concept referring to a favorable set of circumstances that may lead to a business venture.",
    answer: "Opportunity",
  },
  {
    id: 44,
    type: "Identification",
    question:
      "The possibility of loss or uncertainty associated with starting and growing a new venture.",
    answer: "Risk",
  },
  {
    id: 45,
    type: "Identification",
    question:
      "The process of introducing something novel that creates value in the market.",
    answer: "Innovation",
  },
  {
    id: 46,
    type: "Identification",
    question:
      "The mental ability to generate new and useful ideas.",
    answer: "Creativity",
  },
  {
    id: 47,
    type: "Identification",
    question:
      "The act of influencing people to work willingly toward goals.",
    answer: "Leadership",
  },
  {
    id: 48,
    type: "Identification",
    question:
      "The set of expected actions and duties of an entrepreneur discussed in the course description.",
    answer: "Responsibilities",
  },
  {
    id: 49,
    type: "Identification",
    question:
      "The ethical idea that business decisions affect people who have an interest in the business.",
    answer: "Stakeholders",
  },
  {
    id: 50,
    type: "Identification",
    question:
      "The capability to adjust to environmental changes so that the organization remains effective.",
    answer: "Environmental adaptation",
  },
  {
    id: 51,
    type: "Multiple Choice",
    question:
      "According to the module preface, entrepreneurship is linked most directly to:",
    choices: [
      "Memorizing business formulas",
      "Successfully exploiting innovative ideas in a competitive market",
      "Avoiding all uncertainty in business",
      "Managing only nonprofit organizations",
    ],
    answer: "Successfully exploiting innovative ideas in a competitive market",
  },
  {
    id: 52,
    type: "Multiple Choice",
    question:
      "The success of any enterprise primarily depends upon the efficiency and effectiveness of the:",
    choices: [
      "Entrepreneur",
      "Government alone",
      "Competitors",
      "Technology only",
    ],
    answer: "Entrepreneur",
  },
  {
    id: 53,
    type: "Multiple Choice",
    question:
      "Entrepreneurial behavior is directly concerned with understanding, prediction, and control of:",
    choices: [
      "Machine output only",
      "Human behavior in enterprises",
      "Weather conditions",
      "Taxes only",
    ],
    answer: "Human behavior in enterprises",
  },
  {
    id: 54,
    type: "Multiple Choice",
    question:
      "Which of the following is listed in the module as an interpersonal skill competency?",
    choices: [
      "Strategic thinking",
      "Bone repair",
      "Radiology",
      "Pharmacology",
    ],
    answer: "Strategic thinking",
  },
  {
    id: 55,
    type: "Multiple Choice",
    question:
      "Which lesson focuses on speaking effectively before an audience?",
    choices: [
      "Resolving Conflict",
      "Public Speaking",
      "Supervisory Behavior",
      "Environmental Adaptation",
    ],
    answer: "Public Speaking",
  },
  {
    id: 56,
    type: "Multiple Choice",
    question:
      "The lesson titled 'Persuasion Negotiating Skills' is most closely related to:",
    choices: [
      "Influence and bargaining",
      "Skin anatomy",
      "Machine maintenance",
      "Tax accounting only",
    ],
    answer: "Influence and bargaining",
  },
  {
    id: 57,
    type: "Multiple Choice",
    question:
      "Assertive behavior is best described as:",
    choices: [
      "Ignoring your own rights",
      "Attacking others to get compliance",
      "Expressing yourself clearly while respecting others",
      "Avoiding all communication",
    ],
    answer: "Expressing yourself clearly while respecting others",
  },
  {
    id: 58,
    type: "Multiple Choice",
    question:
      "Which communication style attacks or dominates others?",
    choices: [
      "Passive",
      "Assertive",
      "Aggressive",
      "Coaching",
    ],
    answer: "Aggressive",
  },
  {
    id: 59,
    type: "Multiple Choice",
    question:
      "Which communication style avoids expressing needs and opinions?",
    choices: [
      "Passive",
      "Assertive",
      "Democratic",
      "Visionary",
    ],
    answer: "Passive",
  },
  {
    id: 60,
    type: "Multiple Choice",
    question:
      "Maslow's theory is mainly about:",
    choices: [
      "Types of leadership",
      "Hierarchy of human needs",
      "Financial accounting",
      "Conflict arbitration only",
    ],
    answer: "Hierarchy of human needs",
  },
  {
    id: 61,
    type: "Multiple Choice",
    question:
      "Who proposed the hierarchy of needs theory mentioned in the module?",
    choices: [
      "Frederick Herzberg",
      "Abraham Maslow",
      "Max Weber",
      "Peter Drucker",
    ],
    answer: "Abraham Maslow",
  },
  {
    id: 62,
    type: "Multiple Choice",
    question:
      "Herzberg's Two-Factor Theory distinguishes between:",
    choices: [
      "Local and global markets",
      "Motivators and hygiene factors",
      "Revenue and expenses",
      "Traits and genes",
    ],
    answer: "Motivators and hygiene factors",
  },
  {
    id: 63,
    type: "Multiple Choice",
    question:
      "Perception refers to the process of:",
    choices: [
      "Hiring employees",
      "Selecting and interpreting stimuli",
      "Setting tax rates",
      "Eliminating all conflict",
    ],
    answer: "Selecting and interpreting stimuli",
  },
  {
    id: 64,
    type: "Multiple Choice",
    question:
      "Reinforcement is most closely associated with:",
    choices: [
      "Strengthening behavior through consequences",
      "Avoiding communication",
      "Writing a business permit",
      "Measuring inflation",
    ],
    answer: "Strengthening behavior through consequences",
  },
  {
    id: 65,
    type: "Multiple Choice",
    question:
      "Which of the following is listed in the module as a role or importance of entrepreneurial behavior?",
    choices: [
      "Understanding human behavior",
      "Eliminating market competition",
      "Avoiding all stakeholder concerns",
      "Replacing business plans with luck",
    ],
    answer: "Understanding human behavior",
  },
  {
    id: 66,
    type: "Multiple Choice",
    question:
      "Entrepreneurial behavior helps predict future:",
    choices: [
      "Machine breakdown only",
      "Human behavior",
      "Weather patterns only",
      "Election results only",
    ],
    answer: "Human behavior",
  },
  {
    id: 67,
    type: "Multiple Choice",
    question:
      "One importance of entrepreneurial behavior is helping entrepreneurs maintain better:",
    choices: [
      "Human relations",
      "X-ray records",
      "Weather reports",
      "Import tariffs",
    ],
    answer: "Human relations",
  },
  {
    id: 68,
    type: "Multiple Choice",
    question:
      "An ethical climate in an organization is expected to increase the frequency of:",
    choices: [
      "Ethical behaviors",
      "Late arrivals",
      "Machine failure",
      "Inventory shrinkage",
    ],
    answer: "Ethical behaviors",
  },
  {
    id: 69,
    type: "Multiple Choice",
    question:
      "Which lesson most directly deals with disagreement and ways of settling it?",
    choices: [
      "Resolving Conflict",
      "Public Speaking",
      "Individual Behavior",
      "Environmental Adaptation",
    ],
    answer: "Resolving Conflict",
  },
  {
    id: 70,
    type: "Multiple Choice",
    question:
      "Which lesson is most directly about directing and leading subordinates?",
    choices: [
      "Supervisory Behavior",
      "Public Speaking",
      "Persuasion Negotiating Skills",
      "The Nature of Organization as a Social System",
    ],
    answer: "Supervisory Behavior",
  },
  {
    id: 71,
    type: "Multiple Choice",
    question:
      "Transactional leadership is based mainly on:",
    choices: [
      "Reward and exchange",
      "Silence and avoidance",
      "Medical diagnosis",
      "Unplanned improvisation only",
    ],
    answer: "Reward and exchange",
  },
  {
    id: 72,
    type: "Multiple Choice",
    question:
      "Transformational leadership relies heavily on:",
    choices: [
      "High levels of communication and inspiration",
      "Fear only",
      "Ignoring followers",
      "Mechanical procedures",
    ],
    answer: "High levels of communication and inspiration",
  },
  {
    id: 73,
    type: "Multiple Choice",
    question:
      "Which leadership style moves people toward shared dreams?",
    choices: [
      "Visionary leadership",
      "Commanding leadership",
      "Passive leadership",
      "Bureaucratic leadership",
    ],
    answer: "Visionary leadership",
  },
  {
    id: 74,
    type: "Multiple Choice",
    question:
      "Which leadership style connects what a person wants with organizational goals?",
    choices: [
      "Coaching leadership",
      "Pacesetting leadership",
      "Commanding leadership",
      "Aggressive leadership",
    ],
    answer: "Coaching leadership",
  },
  {
    id: 75,
    type: "Multiple Choice",
    question:
      "Which leadership style creates harmony by connecting people to each other?",
    choices: [
      "Affiliative leadership",
      "Commanding leadership",
      "Autocratic leadership",
      "Pacesetting leadership",
    ],
    answer: "Affiliative leadership",
  },
  {
    id: 76,
    type: "Multiple Choice",
    question:
      "Which leadership style values people's input and gets commitment through participation?",
    choices: [
      "Democratic leadership",
      "Commanding leadership",
      "Passive leadership",
      "Autocratic leadership",
    ],
    answer: "Democratic leadership",
  },
  {
    id: 77,
    type: "Multiple Choice",
    question:
      "Which leadership style meets challenging goals by setting high standards?",
    choices: [
      "Pacesetting leadership",
      "Affiliative leadership",
      "Supportive leadership",
      "Laissez-faire leadership",
    ],
    answer: "Pacesetting leadership",
  },
  {
    id: 78,
    type: "Multiple Choice",
    question:
      "Which leadership style soothes fear by giving clear directions in an emergency?",
    choices: [
      "Commanding leadership",
      "Democratic leadership",
      "Visionary leadership",
      "Coaching leadership",
    ],
    answer: "Commanding leadership",
  },
  {
    id: 79,
    type: "Multiple Choice",
    question:
      "The course description says students should be able to identify entrepreneurial:",
    choices: [
      "Traits, behaviors, and competencies",
      "Diseases and procedures",
      "Currencies and tariffs",
      "Laboratory values only",
    ],
    answer: "Traits, behaviors, and competencies",
  },
  {
    id: 80,
    type: "Multiple Choice",
    question:
      "The course also includes management styles, business ethics, and the responsibilities and duties of an:",
    choices: [
      "Entrepreneur",
      "Surgeon",
      "Architect",
      "Chemist",
    ],
    answer: "Entrepreneur",
  },
  {
    id: 81,
    type: "Multiple Choice",
    question:
      "Which of the following is a course learning outcome in the PDF?",
    choices: [
      "Analyze market trends and identify potential business opportunities",
      "Interpret ECG results",
      "Administer injections",
      "Perform surgical procedures",
    ],
    answer: "Analyze market trends and identify potential business opportunities",
  },
  {
    id: 82,
    type: "Multiple Choice",
    question:
      "Which of the following is part of the CLOs in the entrepreneurship PDF?",
    choices: [
      "Develop strategies for mitigating identified risks",
      "Read chest x-rays",
      "Prepare blood smears",
      "Diagnose endocrine disease",
    ],
    answer: "Develop strategies for mitigating identified risks",
  },
  {
    id: 83,
    type: "Multiple Choice",
    question:
      "Which of the following is explicitly listed as a communication outcome?",
    choices: [
      "Craft persuasive written communication materials",
      "Repair office equipment",
      "Operate X-ray machines",
      "Prepare legal briefs only",
    ],
    answer: "Craft persuasive written communication materials",
  },
  {
    id: 84,
    type: "Multiple Choice",
    question:
      "Which of the following is explicitly listed as a teamwork outcome?",
    choices: [
      "Analyze team dynamics and apply leadership principles",
      "Eliminate all differences in personality",
      "Avoid cooperation",
      "Work entirely alone at all times",
    ],
    answer: "Analyze team dynamics and apply leadership principles",
  },
  {
    id: 85,
    type: "Multiple Choice",
    question:
      "Which of the following is explicitly listed as an ethics outcome?",
    choices: [
      "Examine ethical dilemmas commonly faced by entrepreneurs",
      "Ignore stakeholder concerns",
      "Avoid legal compliance",
      "Prioritize deception for growth",
    ],
    answer: "Examine ethical dilemmas commonly faced by entrepreneurs",
  },
  {
    id: 86,
    type: "Multiple Choice",
    question:
      "A stakeholder is best described as:",
    choices: [
      "A person or group affected by business decisions",
      "Only the business owner",
      "Only direct competitors",
      "Only government agencies",
    ],
    answer: "A person or group affected by business decisions",
  },
  {
    id: 87,
    type: "Multiple Choice",
    question:
      "Opportunity in entrepreneurship most nearly refers to:",
    choices: [
      "A favorable market possibility that can be pursued",
      "A guaranteed profit",
      "A conflict between employees",
      "A legal penalty",
    ],
    answer: "A favorable market possibility that can be pursued",
  },
  {
    id: 88,
    type: "Multiple Choice",
    question:
      "Risk in entrepreneurship is best understood as:",
    choices: [
      "The possibility of uncertainty or loss",
      "Guaranteed business failure",
      "A medical emergency",
      "A government subsidy",
    ],
    answer: "The possibility of uncertainty or loss",
  },
  {
    id: 89,
    type: "Multiple Choice",
    question:
      "Innovation is most closely associated with:",
    choices: [
      "Applying new ideas to create value",
      "Repeating old methods without change",
      "Avoiding competition",
      "Copying without adaptation",
    ],
    answer: "Applying new ideas to create value",
  },
  {
    id: 90,
    type: "Multiple Choice",
    question:
      "Creativity is most closely associated with:",
    choices: [
      "Generating original and useful ideas",
      "Avoiding all ambiguity",
      "Filing taxes",
      "Reducing all communication",
    ],
    answer: "Generating original and useful ideas",
  },
  {
    id: 91,
    type: "Multiple Choice",
    question:
      "Which lesson most directly connects organizations and their external conditions?",
    choices: [
      "Environmental Adaptation and Organizational Effectiveness",
      "Public Speaking",
      "Assertive Entrepreneur",
      "Communication Skills",
    ],
    answer: "Environmental Adaptation and Organizational Effectiveness",
  },
  {
    id: 92,
    type: "Multiple Choice",
    question:
      "Organizational effectiveness generally refers to:",
    choices: [
      "The ability of an organization to achieve goals successfully",
      "The ability to avoid all change",
      "The number of employees only",
      "The amount of office furniture",
    ],
    answer: "The ability of an organization to achieve goals successfully",
  },
  {
    id: 93,
    type: "Multiple Choice",
    question:
      "Which of the following was listed as an interpersonal skill competency in the module?",
    choices: [
      "Negotiation skills",
      "Surgical skills",
      "Radiologic skills",
      "Pathology skills",
    ],
    answer: "Negotiation skills",
  },
  {
    id: 94,
    type: "Multiple Choice",
    question:
      "Which of the following was listed as an interpersonal skill competency in the module?",
    choices: [
      "Creative problem solving",
      "Cardiac monitoring",
      "Laboratory sampling",
      "Anatomical dissection",
    ],
    answer: "Creative problem solving",
  },
  {
    id: 95,
    type: "Multiple Choice",
    question:
      "A good entrepreneur in the context of the module should understand the needs and desires of:",
    choices: [
      "People working in the enterprise",
      "Competitors only",
      "Machines only",
      "Suppliers only",
    ],
    answer: "People working in the enterprise",
  },
  {
    id: 96,
    type: "Multiple Choice",
    question:
      "The module treats entrepreneurial behavior as both a science and an art because it is:",
    choices: [
      "Systematic knowledge about human behavior plus practical application",
      "Only artistic expression",
      "Only numerical computation",
      "Only legal compliance",
    ],
    answer: "Systematic knowledge about human behavior plus practical application",
  },
  {
    id: 97,
    type: "Multiple Choice",
    question:
      "One role of entrepreneurial behavior is to help entrepreneurs control and direct:",
    choices: [
      "Behavior",
      "Weather",
      "National elections",
      "Foreign exchange rates",
    ],
    answer: "Behavior",
  },
  {
    id: 98,
    type: "Multiple Choice",
    question:
      "In the module, globalization is described as another threat and opportunity for organizations depending on their ability to:",
    choices: [
      "Adapt",
      "Remain motionless",
      "Ignore markets",
      "Avoid innovation",
    ],
    answer: "Adapt",
  },
  {
    id: 99,
    type: "Multiple Choice",
    question:
      "Which of the following best reflects the module’s idea of leadership?",
    choices: [
      "An exercise of influence and goal achievement",
      "Silence in all situations",
      "A refusal to decide",
      "A purely technical process without people",
    ],
    answer: "An exercise of influence and goal achievement",
  },
  {
    id: 100,
    type: "Multiple Choice",
    question:
      "The lesson sequence in the module includes communication skills, public speaking, persuasion, assertiveness, and conflict because entrepreneurship requires strong:",
    choices: [
      "People and leadership skills",
      "Medical procedures",
      "Laboratory diagnostics",
      "Architectural drafting only",
    ],
    answer: "People and leadership skills",
  },
];
