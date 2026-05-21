export type UserRole = "USER" | "ADMIN" | "MODERATOR" | "DATA_MANAGER";

export type EligibilityProfile = {
  age?: number;
  income?: string;
  casteCategory?: string;
  gender?: string;
  disability?: string;
  education?: string;
  occupation?: string;
  state?: string;
  areaType?: string;
  minority?: string;
  bplCard?: boolean;
  aadhaarLinked?: boolean;
  firstGenLearner?: boolean;
};

export type DashboardUser = {
  id: string;
  name: string;
  email: string;
  language: string;
  role: UserRole;
  profileComplete: boolean;
  eligibilityProfile?: EligibilityProfile;
};
