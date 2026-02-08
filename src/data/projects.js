export const projects = [
  {
    id: "esmodel",
    title: "ESM2 Prognosis Project",
    date: "2026",
    summary: "Compared PLM embeddings vs. binary mutation features for survival prediction.",
    bullets: [
      "Generated ESM2 embeddings for mutated protein sequences.",
      "Trained Cox models; evaluated with C-index and time-dependent AUC.",
      "Interpreted signals with permutation importance / SHAP-style analysis."
    ],
    tech: ["Python", "PyTorch", "Lifelines", "scikit-learn"],
    links: [
      { label: "GitHub", href: "https://github.com" },
    ],
  },
];
