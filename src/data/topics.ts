export interface Topic {
  id: string;
  title: string;
  description: string;
  href: string;
}

export const topics: Topic[] = [
  {
    id: "ai-engineering",
    title: "AI Engineering",
    description:
      "Building and understanding practical AI systems and applications in high-stakes contexts.",
    href: "/topics/ai-engineering",
  },
  {
    id: "ai-safety",
    title: "AI Safety",
    description:
      "Evaluating robustness, alignment, interpretability, monitoring, control, and failure modes.",
    href: "/topics/ai-safety",
  },
  {
    id: "ai-security",
    title: "AI Security",
    description:
      "Understanding vulnerabilities, attacks, and defenses in AI-powered systems.",
    href: "/topics/ai-security",
  },
  {
    id: "responsible-ai",
    title: "Responsible AI",
    description:
      "Exploring fairness, privacy, explainability, and trustworthy AI.",
    href: "/topics/responsible-ai",
  },
  {
    id: "ai-governance",
    title: "AI Governance",
    description:
      "Translating regulation, standards, audits, and risk frameworks into engineering practice.",
    href: "/topics/ai-governance",
  },
  {
    id: "ai-for-social-good",
    title: "AI for Social Good",
    description:
      "Building AI applications with measurable positive social impact.",
    href: "/topics/ai-for-social-good",
  },
];