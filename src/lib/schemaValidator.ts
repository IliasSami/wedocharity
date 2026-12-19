import { z } from "zod";

export const ExpenseBreakdownSchema = z.record(z.string(), z.union([z.number(), z.string()]));

export const SubProjectSchema = z.object({
  target_bdt: z.number().optional(),
  raised_bdt: z.number().optional(),
  spent_bdt: z.number().optional(),
  families_served: z.string().optional(),
  beneficiaries: z.string().optional(),
  package_contents: z.array(z.string()).optional(),
  cost_per_package_bdt: z.number().optional(),
  expense_breakdown: ExpenseBreakdownSchema.optional(),
  items_given: z.string().optional(),
  cost_bdt: z.number().optional(),
  need: z.string().optional(),
  solution: z.string().optional(),
  cost_per_unit: z.number().optional(),
}).catchall(z.unknown());

export const BeneficiaryStorySchema = z.object({
  name_alias: z.string(),
  type: z.string(),
  age_approx: z.number().optional(),
  story: z.string(),
}).catchall(z.unknown());

export const ProjectSchema = z.object({
  id: z.string().min(1),
  project_number: z.number(),
  name: z.string().min(1),
  alias: z.string().optional(),
  date_range: z.string(),
  status: z.string(),
  geography: z.string(),
  beneficiaries: z.string().optional(),
  beneficiary_count: z.union([z.string(), z.number()]).optional(),
  need: z.string().optional(),
  target_bdt: z.number().nullable().optional(),
  raised_bdt: z.number().optional(),
  spent_bdt: z.number().optional(),
  cost_per_package_bdt: z.number().optional(),
  expense_breakdown: ExpenseBreakdownSchema.optional(),
  outcome: z.string().optional(),
  notes: z.string().optional(),
  sub_projects: z.record(z.string(), SubProjectSchema).optional(),
  url: z.string(),
  images: z.array(z.string()),
  stories: z.array(BeneficiaryStorySchema).optional(),
}).catchall(z.unknown());

export const UpdateSchema = z.object({
  id: z.string().min(1),
  slug: z.string().min(1),
  title: z.string().min(1),
  date: z.string(),
  author: z.string(),
  category: z.enum(["Announcements", "Field Report", "Financials", "Milestone"]),
  excerpt: z.string(),
  content: z.string(),
  images: z.array(z.string()).optional(),
  tags: z.array(z.string()).optional(),
  projectId: z.string().optional(),
});

export const FAQItemSchema = z.object({
  question: z.string().min(3),
  answer: z.string().min(5),
});

export const BlogArticleSchema = z.object({
  id: z.string().min(1),
  slug: z.string().min(1),
  title: z.string().min(5),
  subtitle: z.string(),
  excerpt: z.string().min(10),
  publishedAt: z.string(),
  updatedAt: z.string(),
  author: z.string(),
  authorRole: z.string(),
  readingTimeMinutes: z.number(),
  cluster: z.string(),
  clusterLabel: z.string(),
  pillarSlug: z.string(),
  geography: z.string(),
  primaryKeyword: z.string().min(2),
  secondaryKeywords: z.array(z.string()).min(1).max(6),
  fanOutQueries: z.array(z.string()),
  directAnswer: z.string().min(20),
  keyTakeaways: z.array(z.string()),
  heroImage: z.string().min(1),
  heroAlt: z.string().min(3),
  galleryImages: z.array(z.string()).optional(),
  content: z.string().min(100),
  dataTable: z
    .object({
      caption: z.string(),
      rows: z.array(
        z.object({
          metric: z.string(),
          value: z.string(),
          benchmarkOrContext: z.string(),
        })
      ),
    })
    .optional(),
  faqs: z.array(FAQItemSchema).min(2),
  relatedProjectIds: z.array(z.string()),
  relatedBlogSlugs: z.array(z.string()),
  relatedNewsSlugs: z.array(z.string()),
  citations: z.array(
    z.object({
      title: z.string(),
      publisher: z.string(),
      year: z.string(),
      url: z.string().optional(),
    })
  ),
  tags: z.array(z.string()),
});

export const NewsItemSchema = z.object({
  id: z.string().min(1),
  slug: z.string().min(1),
  title: z.string().min(5),
  subtitle: z.string(),
  dateline: z.string(),
  location: z.string(),
  publishedAt: z.string(),
  updatedAt: z.string().optional(),
  category: z.enum([
    "Press Release",
    "Field Dispatch",
    "Audit & Governance",
    "Partnership",
    "Milestone",
  ]),
  author: z.string(),
  excerpt: z.string().min(10),
  directSummary: z.string().min(20),
  heroImage: z.string().min(1),
  heroAlt: z.string().min(3),
  galleryImages: z.array(z.string()).optional(),
  highlights: z.array(z.string()),
  content: z.string().min(80),
  primaryKeyword: z.string(),
  secondaryKeywords: z.array(z.string()),
  relatedProjectIds: z.array(z.string()),
  relatedBlogSlugs: z.array(z.string()),
  pillarSlug: z.string(),
  faqs: z.array(FAQItemSchema),
});

export const ContactSubmissionSchema = z.object({
  name: z.string().min(2).max(120),
  email: z.string().email().max(160),
  subject: z.string().min(2).max(200),
  message: z.string().min(10).max(5000),
});

export const AidApplicationSchema = z.object({
  applicantName: z.string().min(2).max(120),
  applicantRole: z.enum(["Beneficiary Family", "Community Referrer", "Madrasa / School", "Alumni / Batch Group"]),
  phone: z.string().min(7).max(25),
  email: z.string().email().optional().or(z.literal("")),
  district: z.string().min(2).max(100),
  villageOrUnion: z.string().min(2).max(160),
  track: z.enum([
    "Safe Housing & Roof Repair",
    "Sanitary Latrine & Safe Water",
    "Student Enrollment & Academic Grant",
    "Madrasa Classroom & Library Micro-Grant",
    "Seasonal Food / Winter Mutual Aid",
  ]),
  estimatedNeedBdt: z.number().min(500).max(500000),
  householdSummary: z.string().min(20).max(4000),
});
