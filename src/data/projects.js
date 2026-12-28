/**
 * Modular Project & Profile Registry
 *
 * To rotate a project off the homepage into the Archive:
 * move its object from `featuredProjects` into `archivedProjects`.
 */

export const profile = {
  name: 'Chase Carstensen',
  roleLine1: 'ML Engineering · Combinatorial Optimization',
  roleLine2: "BU M.S. AI · WPI '26 CS & Math",
  location: 'Boston, MA',
  coords: '42.35°N 71.06°W',
  email: 'chase.carstensen@outlook.com',
  github: 'https://github.com/chase12803',
  scholar: 'https://scholar.google.com/citations?user=4dIfHmwAAAAJ',
  resumePath: 'files/Resume.pdf',
  cvPath: 'files/CV.pdf',
  about: {
    tag: 'ABOUT / CHASE CARSTENSEN',
    title: 'Engineering Grounded in Mathematics',
    metric: "M.S. AI, BOSTON UNIVERSITY  |  B.S. CS & MATH, WPI (HIGH DISTINCTION)",
    paragraphs: [
      'I build machine learning, reinforcement learning, and combinatorial optimization systems grounded in mathematics. Currently completing my M.S. in Artificial Intelligence at Boston University after graduating from WPI with High Distinction in Computer Science and Mathematics.',
      'Targeting ML engineering, high-agency startups, and quantitative roles where rigor, speed, and taste actually matter.'
    ],
    tags: ['PyTorch', 'Reinforcement Learning', 'LLM Systems', 'Combinatorial Search', 'Graph Theory', 'Python / C++'],
    links: [
      { label: 'Resume (PDF) ↗', href: 'files/Resume.pdf' },
      { label: 'CV (PDF) ↗', href: 'files/CV.pdf' },
      { label: 'GitHub ↗', href: 'https://github.com/chase12803' },
      { label: 'Google Scholar ↗', href: 'https://scholar.google.com/citations?user=4dIfHmwAAAAJ' },
      { label: 'Email ↗', href: 'mailto:chase.carstensen@outlook.com' }
    ]
  }
};

export const featuredProjects = [
  {
    id: 'shannon',
    planeClass: 'p-shannon',
    artKey: 'shannon',
    kicker: '01 / arXiv 2026',
    shortTitle: 'Shannon Capacity of Odd Cycles',
    shortDesc: 'New lower bounds for Θ(C₇), Θ(C₁₁), Θ(C₁₃), Θ(C₁₅) via LLM-guided combinatorial search.',
    tag: '01 / COMBINATORICS & LLMS · 2026',
    title: 'Improved Lower Bounds for the Shannon Capacity of Odd Cycles',
    metric: 'α(C₁₅⁸) ≥ 8,076,974  |  Θ(C₇) > 3.258020  |  arXiv:2607.21517',
    paragraphs: [
      'The Shannon capacity Θ(G) quantifies the maximum zero-error transmission rate over a noisy channel. By constructing explicit independent sets in high-dimensional strong graph products—up to 8,076,974 vertices in C₁₅⁸—we improved the best-known lower bounds for C₇, C₁₁, C₁₃, and C₁₅.',
      'The constructions were discovered through iterative interactions with a Large Language Model paired with exact combinatorial verification, demonstrating where LLMs genuinely accelerate explicit mathematical construction.'
    ],
    tags: ['Combinatorial Optimization', 'LLM-in-the-Loop', 'Graph Theory', 'Explicit Constructions'],
    links: [
      { label: 'Read on arXiv ↗', href: 'https://arxiv.org/abs/2607.21517' },
      { label: 'PDF ↗', href: 'files/papers/shannon-paper.pdf' }
    ]
  },
  {
    id: 'mqp',
    planeClass: 'p-mqp',
    artKey: 'mqp',
    kicker: '02 / MQP 2025–26',
    shortTitle: 'AI-in-the-Box:\nHypercube Paths',
    shortDesc: 'Deep RL for snake-in-the-box induced paths in high-dimensional hypercubes.',
    tag: '02 / DEEP RL · PROVOST HON. MENTION · 2025–2026',
    title: 'AI-in-the-Box: Finding Long Induced Paths in the Hypercube',
    metric: "HONORABLE MENTION — PROVOST'S AWARD FOR BEST CS MQP (WPI)",
    paragraphs: [
      'Studied the classic snake-in-the-box problem: finding the longest induced path in an n-dimensional hypercube, where the valid search space grows double-exponentially and local greedy choices dead-end quickly.',
      'Trained neural network policies via deep reinforcement learning paired with fast combinatorial constraint checks to discover long induced paths across high-dimensional instances.'
    ],
    tags: ['Deep RL', 'Neural Networks', 'Hypercube Search', 'PyTorch'],
    links: [
      { label: 'MQP Report (PDF) ↗', href: 'files/papers/mqp_report.pdf' }
    ]
  },
  {
    id: 'uccs',
    planeClass: 'p-uccs',
    artKey: 'uccs',
    kicker: "03 / UCCS REU '25",
    shortTitle: 'Graph Theory Counterexamples',
    shortDesc: 'LLM falsification benchmarks & the verification bottleneck.',
    tag: '03 / UCCS NLP REU · SUMMER 2025',
    title: 'Using Large Language Models to Generate Counterexamples in Graph Theory',
    metric: 'GPT-4.1: 85% SIMPLE / 39.5% CHALLENGE  |  QWEN-7B: <5%',
    paragraphs: [
      'Constructed two datasets—one simple and one challenging—of false graph-theoretic claims to evaluate LLM counterexample generation, an overlooked counterpart to automated theorem proving.',
      'Found sharp capability cliffs between frontier and open-weight models, showed that guided evolutionary and cross-entropy search struggled to scale, and isolated claim verification as the primary bottleneck in synthetic math benchmarks.'
    ],
    tags: ['LLM Evaluation', 'Automated Reasoning', 'Graph Theory', 'Evolutionary Search'],
    links: [
      { label: 'Manuscript (PDF) ↗', href: 'files/papers/uccs-paper.pdf' }
    ]
  },
  {
    id: 'minds',
    planeClass: 'p-minds',
    artKey: 'minds',
    kicker: "04 / WPI REU '24",
    shortTitle: 'MInDS Pipeline',
    shortDesc: 'Parallel LLM screening & 2× greedy transcript compression.',
    tag: '04 / WPI DATA SCIENCE REU · IEEE MIT URTC 2024',
    title: 'MInDS: Scalable LLM Inference & Transcript Compression',
    metric: '0.80 BALANCED ACCURACY  |  ~50% CONTEXT REDUCTION',
    paragraphs: [
      'Engineered MInDS, a modular, parallelized inference pipeline to systematically benchmark LLMs (Llama 3, Gemma 2) on clinical depression screening transcripts (E-DAIC) under controlled conditions.',
      'Designed a greedy recursive question-selection algorithm that compresses transcripts to roughly half their original length while preserving 0.80 balanced accuracy and cutting inference latency.'
    ],
    tags: ['Inference Systems', 'Llama 3 / Gemma 2', 'Greedy Compression', 'IEEE MIT URTC'],
    links: [
      { label: 'IEEE Xplore ↗', href: 'https://ieeexplore.ieee.org/document/10937571' },
      { label: 'Paper (PDF) ↗', href: 'files/papers/llms_for_depression_paper.pdf' }
    ]
  }
];

export const archivedProjects = [
  {
    year: '2025 — 2026',
    context: 'TrustAI Lab · WPI',
    title: 'Minimally Invasive Debiasing for Pre-Trained Models',
    summary: 'Investigated lightweight, targeted debiasing methods for large pre-trained models with Prof. Walter Gerych’s lab, focusing on preserving base capability while reducing representational bias.',
    links: []
  },
  {
    year: 'Fall 2024',
    context: 'IQP · Prague, Czechia',
    title: 'AI-Powered Geographical Labeling of Historical Testimonies',
    summary: 'Built an LLM-assisted extraction and geographical labeling workflow for archival oral histories in the Memory of Nations database during an 8-week project in Prague.',
    links: [
      { label: 'Memory of Nations Archive ↗', href: 'https://www.memoryofnations.eu/en/archive' }
    ]
  },
  {
    year: 'Fall 2024',
    context: 'Independent Study · WPI',
    title: 'To Summarize or Not to Summarize: Fine-Tuned vs. Zero-Shot Screening',
    summary: 'Extended the MInDS pipeline with Prof. Elke Rundensteiner and Avantika Shrestha to compare zero-shot pretrained LLMs against fine-tuned models and summarization preprocessing.',
    links: []
  }
];
