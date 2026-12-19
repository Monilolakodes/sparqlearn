export const examTypes = ["WAEC", "JAMB/UTME", "NECO"] as const;

export type Subject = {
  slug: string;
  name: string;
  description: string;
  topics: { slug: string; title: string; summary: string }[];
  color: string;
};

export const subjects: Subject[] = [
  {
    slug: "mathematics",
    name: "Mathematics",
    description: "Numbers, algebra, geometry and the reasoning behind them.",
    color: "#1f4e4a",
    topics: [
      { slug: "quadratic-equations", title: "Quadratic equations", summary: "Solve and graph equations of the form ax² + bx + c = 0, and understand what the roots mean." },
      { slug: "trigonometry", title: "Trigonometry", summary: "Sine, cosine and tangent — how angles relate to sides in right-angled triangles." },
      { slug: "statistics", title: "Statistics and probability", summary: "Collect, describe and reason about data; calculate the chance of events." },
      { slug: "indices-logarithms", title: "Indices and logarithms", summary: "The laws of powers and how logarithms undo them." },
    ],
  },
  {
    slug: "english",
    name: "English Language",
    description: "Reading, writing and the structure of clear expression.",
    color: "#6b5a3a",
    topics: [
      { slug: "comprehension", title: "Comprehension", summary: "Read a passage closely and answer questions from evidence in the text." },
      { slug: "lexis-structure", title: "Lexis and structure", summary: "Vocabulary, grammar and sentence construction for clear writing." },
      { slug: "essay-writing", title: "Essay writing", summary: "Plan and write argumentative, narrative and descriptive essays." },
    ],
  },
  {
    slug: "biology",
    name: "Biology",
    description: "Living things — how they work, interact and change.",
    color: "#3f6a4a",
    topics: [
      { slug: "cell-structure", title: "Cell structure", summary: "The parts of a cell and what each one does." },
      { slug: "photosynthesis", title: "Photosynthesis", summary: "How plants make food from light, water and carbon dioxide." },
      { slug: "genetics", title: "Genetics and heredity", summary: "How traits pass from parents to offspring through genes." },
    ],
  },
  {
    slug: "physics",
    name: "Physics",
    description: "Matter, energy, motion and the rules that connect them.",
    color: "#4a5a7a",
    topics: [
      { slug: "newtons-laws", title: "Newton's laws of motion", summary: "Force, mass and acceleration — why things move the way they do." },
      { slug: "electricity", title: "Electricity", summary: "Current, voltage, resistance and simple circuits." },
      { slug: "waves", title: "Waves and sound", summary: "How energy travels through vibration and oscillation." },
    ],
  },
  {
    slug: "chemistry",
    name: "Chemistry",
    description: "Substances, reactions and what matter is made of.",
    color: "#7a4a3a",
    topics: [
      { slug: "atomic-structure", title: "Atomic structure", summary: "Protons, neutrons, electrons and how atoms are arranged." },
      { slug: "acids-bases", title: "Acids, bases and salts", summary: "pH, neutralisation and the reactions that produce salts." },
      { slug: "chemical-bonding", title: "Chemical bonding", summary: "How atoms join together — ionic, covalent and metallic bonds." },
    ],
  },
  {
    slug: "economics",
    name: "Economics",
    description: "How people, firms and governments make choices about scarce resources.",
    color: "#7a6538",
    topics: [
      { slug: "demand-supply", title: "Demand and supply", summary: "How prices are set by what buyers want and sellers offer." },
      { slug: "inflation", title: "Inflation", summary: "Why prices rise over time and what it means for everyday life." },
    ],
  },
];

export type Question = {
  id: string;
  exam: "WAEC" | "JAMB/UTME" | "NECO";
  subject: string;
  topic: string;
  year: number;
  text: string;
  options: string[];
  answer: number; // index
  explanation: string;
  source: "verified" | "practice";
};

export const sampleQuestions: Question[] = [
  {
    id: "q1",
    exam: "WAEC",
    subject: "Mathematics",
    topic: "Quadratic equations",
    year: 2023,
    text: "Solve the equation: x² − 5x + 6 = 0.",
    options: ["x = 1 or x = 6", "x = 2 or x = 3", "x = −2 or x = −3", "x = −1 or x = 6"],
    answer: 1,
    explanation: "Factorise: find two numbers that multiply to 6 and add to −5. Those are −2 and −3. So (x − 2)(x − 3) = 0, which gives x = 2 or x = 3.",
    source: "practice",
  },
  {
    id: "q2",
    exam: "JAMB/UTME",
    subject: "Biology",
    topic: "Photosynthesis",
    year: 2022,
    text: "Which of the following is the primary product of photosynthesis?",
    options: ["Carbon dioxide", "Oxygen", "Glucose", "Water"],
    answer: 2,
    explanation: "Photosynthesis uses light energy to convert carbon dioxide and water into glucose (a sugar the plant uses for energy) and oxygen. Glucose is the primary product; oxygen is a by-product.",
    source: "practice",
  },
  {
    id: "q3",
    exam: "NECO",
    subject: "Physics",
    topic: "Newton's laws of motion",
    year: 2021,
    text: "A body of mass 5 kg is acted upon by a force of 20 N. What is its acceleration?",
    options: ["2 m/s²", "4 m/s²", "10 m/s²", "100 m/s²"],
    answer: 1,
    explanation: "Newton's second law: F = ma, so a = F/m = 20 / 5 = 4 m/s².",
    source: "practice",
  },
  {
    id: "q4",
    exam: "WAEC",
    subject: "Chemistry",
    topic: "Acids, bases and salts",
    year: 2023,
    text: "Which indicator turns pink in an alkaline solution?",
    options: ["Methyl orange", "Litmus", "Phenolphthalein", "Universal indicator"],
    answer: 2,
    explanation: "Phenolphthalein is colourless in acidic and neutral solutions but turns pink in alkaline (basic) solutions. This makes it useful for detecting bases.",
    source: "practice",
  },
  {
    id: "q5",
    exam: "JAMB/UTME",
    subject: "Economics",
    topic: "Demand and supply",
    year: 2022,
    text: "When the price of a good rises and quantity demanded falls, this illustrates the:",
    options: ["Law of supply", "Law of demand", "Law of diminishing returns", "Price ceiling effect"],
    answer: 1,
    explanation: "The law of demand states that, all else being equal, as the price of a good increases, the quantity demanded decreases — and vice versa.",
    source: "practice",
  },
  {
    id: "q6",
    exam: "WAEC",
    subject: "English Language",
    topic: "Lexis and structure",
    year: 2021,
    text: "Choose the option nearest in meaning to the underlined word: The manager was reluctant to approve the request.",
    options: ["Eager", "Unwilling", "Happy", "Ready"],
    answer: 1,
    explanation: "'Reluctant' means unwilling or hesitant. The manager did not want to approve the request.",
    source: "practice",
  },
];

export type Simulation = {
  slug: string;
  subject: string;
  title: string;
  objective: string;
  description: string;
  duration: string;
  status: "available" | "coming-soon";
};

export const simulations: Simulation[] = [
  {
    slug: "ohms-law",
    subject: "Physics",
    title: "Ohm's law: voltage, current and resistance",
    objective: "See how changing voltage or resistance affects the current in a simple circuit.",
    description: "Adjust the voltage and resistance of a simple circuit and observe how the current responds. A live reading and graph show the relationship V = IR.",
    duration: "10–15 min",
    status: "available",
  },
  {
    slug: "projectile-motion",
    subject: "Physics",
    title: "Projectile motion",
    objective: "Understand how launch angle and speed affect the path of a projectile.",
    description: "Set the launch angle and initial speed, then watch the projectile's path. Read off the range, maximum height and time of flight.",
    duration: "10–15 min",
    status: "available",
  },
  {
    slug: "photosynthesis-lab",
    subject: "Biology",
    title: "Photosynthesis: light intensity",
    objective: "Observe how light intensity affects the rate of photosynthesis.",
    description: "Change the distance of a light source from a water plant and count the bubbles of oxygen produced per minute.",
    duration: "10 min",
    status: "coming-soon",
  },
  {
    slug: "acid-base-titration",
    subject: "Chemistry",
    title: "Acid-base titration",
    objective: "Find the concentration of an acid by neutralising it with a base of known concentration.",
    description: "Add base drop by drop to an acid solution and watch the indicator change colour at the end point.",
    duration: "15 min",
    status: "coming-soon",
  },
];
