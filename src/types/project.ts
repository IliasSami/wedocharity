export interface BeneficiaryStory {
  name_alias: string;
  type: string;
  age_approx?: number;
  story: string;
  [key: string]: unknown;
}

export interface ExpenseBreakdown {
  [item: string]: number | string;
}

export interface SubProject {
  target_bdt?: number;
  raised_bdt?: number;
  spent_bdt?: number;
  families_served?: string;
  beneficiaries?: string;
  package_contents?: string[];
  cost_per_package_bdt?: number;
  expense_breakdown?: ExpenseBreakdown;
  items_given?: string;
  cost_bdt?: number;
  need?: string;
  solution?: string;
  cost_per_unit?: number;
  [key: string]: unknown;
}

export interface Project {
  id: string;
  project_number: number;
  name: string;
  alias?: string;
  date_range: string;
  status: "COMPLETED" | "ACTIVE" | "FUNDRAISING" | string;
  geography: string;
  beneficiaries?: string;
  beneficiary_count?: string | number;
  need?: string;
  
  target_bdt?: number;
  raised_bdt?: number;
  spent_bdt?: number;
  cost_per_package_bdt?: number;
  expense_breakdown?: ExpenseBreakdown;
  
  outcome?: string;
  notes?: string;
  
  // Specific complex projects might have sub-projects
  sub_projects?: Record<string, SubProject>;
  
  // Custom fields
  url: string;
  images: string[];
  
  // Joined stories
  stories?: BeneficiaryStory[];
  
  // Allow any other fields from the brain JSON
  [key: string]: unknown;
}
