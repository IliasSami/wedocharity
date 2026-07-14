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
  id: z.string(),
  project_number: z.number(),
  name: z.string(),
  alias: z.string().optional(),
  date_range: z.string(),
  status: z.string(),
  geography: z.string(),
  beneficiaries: z.string().optional(),
  beneficiary_count: z.union([z.string(), z.number()]).optional(),
  need: z.string().optional(),
  
  target_bdt: z.number().optional(),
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
  id: z.string(),
  slug: z.string(),
  title: z.string(),
  date: z.string(),
  author: z.string(),
  category: z.enum(["Announcements", "Field Report", "Financials", "Milestone"]),
  excerpt: z.string(),
  content: z.string(),
  images: z.array(z.string()).optional(),
  tags: z.array(z.string()).optional(),
  projectId: z.string().optional(),
});
