export type SchemeType = "CENTRAL" | "STATE" | "PRIVATE" | "CORPORATE_CSR";

export type EligibilityCriteria = {
  age?: string;
  income?: string;
  caste?: string[];
  gender?: string;
  state?: string;
  occupation?: string[];
  education?: string[];
  disability?: string;
  areaType?: string;
  minority?: string;
  bplCard?: boolean;
  aadhaarLinked?: boolean;
};

export type Scheme = {
  id: string;
  slug: string;
  name: string;
  description: string;
  summary: string;
  benefits: string[];
  eligibilityCriteria: EligibilityCriteria;
  requiredDocuments: string[];
  applicationProcess: string[];
  deadline: string | null;
  benefitAmount: number | null;
  schemeType: SchemeType;
  category: string;
  state: string | null;
  gender: string | null;
  minAge: number | null;
  maxAge: number | null;
  minIncome: number | null;
  maxIncome: number | null;
  casteCategories: string[];
  source: string;
  sourceUrl: string;
  officialLink: string;
  verified: boolean;
  active: boolean;
  lastSynced: string | null;
  tags: string[];
};

export type RawScheme = Record<string, unknown>;

export type SchemeSearchResult = Scheme & {
  score?: number;
  reason?: string;
};

export type AdapterSyncResult = {
  source: string;
  status: "SUCCESS" | "FAILED";
  schemes: Scheme[];
  errorMessage?: string;
};
