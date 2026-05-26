export type Subject = "prob" | "la" | "calc" | "prog" | "db" | "ml" | "ai" | "buffer"

export interface Week {
  week: number
  dates: string
  subject: Subject
  topics: string[]
}

export const SUBJECT_META: Record<Subject, { label: string; color: string; bg: string }> = {
  prob:   { label: "Prob & Stats",     color: "#5346B0", bg: "#EEEDFE" },
  la:     { label: "Linear Algebra",   color: "#0F6E56", bg: "#E1F5EE" },
  calc:   { label: "Calculus & Opt",   color: "#854F0B", bg: "#FAEEDA" },
  prog:   { label: "Programming & DSA",color: "#185FA5", bg: "#E6F1FB" },
  db:     { label: "DBMS",             color: "#712B13", bg: "#FAECE7" },
  ml:     { label: "Machine Learning", color: "#A32D2D", bg: "#FCEBEB" },
  ai:     { label: "AI",               color: "#993556", bg: "#FBEAF0" },
  buffer: { label: "Buffer",           color: "#5F5E5A", bg: "#F1EFE8" },
}

export const SYLLABUS: Week[] = [
  {
    week: 1, dates: "May 26 – Jun 1", subject: "prob",
    topics: ["Counting: permutations & combinations", "Probability axioms & sample space", "Events: independent & mutually exclusive"]
  },
  {
    week: 2, dates: "Jun 2 – 8", subject: "prob",
    topics: ["Marginal, conditional & joint probability", "Bayes theorem", "Mean, median, mode, SD, correlation, covariance"]
  },
  {
    week: 3, dates: "Jun 9 – 15", subject: "prob",
    topics: ["Discrete RVs & PMF", "Uniform, Bernoulli, Binomial distributions", "Continuous RVs & PDF, Exponential, Poisson"]
  },
  {
    week: 4, dates: "Jun 16 – 22", subject: "prob",
    topics: ["Normal & standard normal distribution", "t-distribution & chi-squared distribution", "CDF & Conditional PDF, Central Limit Theorem"]
  },
  {
    week: 5, dates: "Jun 23 – 29", subject: "prob",
    topics: ["Confidence intervals", "z-test, t-test", "Chi-squared test + full PYQ revision"]
  },
  {
    week: 6, dates: "Jun 30 – Jul 6", subject: "la",
    topics: ["Vector spaces & subspaces", "Linear dependence & independence", "Matrices: projection, orthogonal, idempotent"]
  },
  {
    week: 7, dates: "Jul 7 – 13", subject: "la",
    topics: ["Partition matrix & quadratic forms", "Systems of linear equations & Gaussian elimination", "Eigenvalues & eigenvectors"]
  },
  {
    week: 8, dates: "Jul 14 – 20", subject: "la",
    topics: ["Determinant, rank, nullity, projections", "LU decomposition", "SVD + LA PYQ revision"]
  },
  {
    week: 9, dates: "Jul 21 – 27", subject: "calc",
    topics: ["Limits, continuity & differentiability", "Taylor series, maxima & minima", "Optimization (single variable) + PYQ"]
  },
  {
    week: 10, dates: "Jul 28 – Aug 3", subject: "prog",
    topics: ["Python basics", "Stacks, queues & linked lists", "Trees & hash tables"]
  },
  {
    week: 11, dates: "Aug 4 – 10", subject: "prog",
    topics: ["Linear & binary search", "Selection, bubble & insertion sort", "Mergesort & quicksort"]
  },
  {
    week: 12, dates: "Aug 11 – 17", subject: "prog",
    topics: ["Graph theory introduction", "BFS & DFS traversals", "Shortest path algorithms + PYQ"]
  },
  {
    week: 13, dates: "Aug 18 – 24", subject: "db",
    topics: ["ER model & relational model", "Relational algebra & tuple calculus, SQL", "Integrity constraints & normal forms"]
  },
  {
    week: 14, dates: "Aug 25 – 31", subject: "db",
    topics: ["File organization & indexing", "Data transformation: normalization, discretization, sampling", "Data warehouse modelling + PYQ"]
  },
  {
    week: 15, dates: "Sep 1 – 7", subject: "ml",
    topics: ["Simple & multiple linear regression", "Ridge & logistic regression", "KNN & Naive Bayes"]
  },
  {
    week: 16, dates: "Sep 8 – 14", subject: "ml",
    topics: ["LDA & SVM", "Decision trees", "Bias-variance tradeoff, LOO & k-fold CV, MLP & feedforward NN"]
  },
  {
    week: 17, dates: "Sep 15 – 21", subject: "ml",
    topics: ["k-means & k-medoid clustering", "Hierarchical clustering (single & multiple linkage)", "Dimensionality reduction & PCA + AI: uninformed & informed search"]
  },
  {
    week: 18, dates: "Sep 22 – 28", subject: "ai",
    topics: ["Adversarial search: minimax, alpha-beta", "Propositional & predicate logic", "Conditional independence, variable elimination, approximate inference"]
  },
  {
    week: 19, dates: "Sep 29 – 30", subject: "buffer",
    topics: ["Catch up on weak topics", "First full mock test", "Identify gaps before October revision phase"]
  },
]

export function getSubjectWeeks(subject: Subject) {
  return SYLLABUS.filter(w => w.subject === subject)
}

export function totalTopics() {
  return SYLLABUS.reduce((acc, w) => acc + w.topics.length, 0)
}
