export interface FAQItem {
  question: string;
  answer: string;
}

export interface DataPointRow {
  metric: string;
  value: string;
  benchmarkOrContext: string;
}

export interface CitationSource {
  title: string;
  publisher: string;
  year: string;
  url?: string;
}

export interface BlogArticle {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  publishedAt: string;
  updatedAt: string;
  author: string;
  authorRole: string;
  readingTimeMinutes: number;
  cluster: string;
  clusterLabel: string;
  pillarSlug: string;
  geography: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  fanOutQueries: string[];
  directAnswer: string;
  keyTakeaways: string[];
  heroImage: string;
  heroAlt: string;
  galleryImages?: string[];
  content: string; // Structured Markdown
  dataTable?: {
    caption: string;
    rows: DataPointRow[];
  };
  faqs: FAQItem[];
  relatedProjectIds: string[];
  relatedBlogSlugs: string[];
  relatedNewsSlugs: string[];
  citations: CitationSource[];
  tags: string[];
}

export interface NewsItem {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  dateline: string;
  location: string;
  publishedAt: string;
  updatedAt?: string;
  category: "Press Release" | "Field Dispatch" | "Audit & Governance" | "Partnership" | "Milestone";
  author: string;
  excerpt: string;
  directSummary: string;
  heroImage: string;
  heroAlt: string;
  galleryImages?: string[];
  highlights: string[];
  content: string; // Structured Markdown
  primaryKeyword: string;
  secondaryKeywords: string[];
  relatedProjectIds: string[];
  relatedBlogSlugs: string[];
  pillarSlug: string;
  faqs: FAQItem[];
}

export interface ImpactPillar {
  slug: string;
  title: string;
  shortTitle: string;
  eyebrow: string;
  tagline: string;
  summary: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  heroImage: string;
  heroAlt: string;
  galleryImages: string[];
  metrics: Array<{ label: string; value: string; detail: string }>;
  challengeTitle: string;
  challengeBody: string[];
  approachTitle: string;
  approachSteps: Array<{ title: string; detail: string }>;
  evidenceNote: string;
  projectIds: string[];
  clusterKey: string;
  faqs: FAQItem[];
}
