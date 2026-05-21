export type CategoryConfig = {
  name: string;
  slug: string;
  icon: string;
  description: string;
};

export const categories: CategoryConfig[] = [
  {
    name: "Education",
    slug: "education",
    icon: "GraduationCap",
    description: "Scholarships, fellowships, fee support, and student aid."
  },
  {
    name: "Agriculture",
    slug: "agriculture",
    icon: "Wheat",
    description: "Farmer income support, equipment subsidy, irrigation, and market access."
  },
  {
    name: "Women & Social Welfare",
    slug: "women-social-welfare",
    icon: "HeartHandshake",
    description: "Women, child, minority, senior citizen, disability, and social justice schemes."
  },
  {
    name: "Startup & Business",
    slug: "startup-business",
    icon: "Rocket",
    description: "Startup grants, credit guarantee, incubation, tax support, and entrepreneurship."
  },
  {
    name: "Health & Insurance",
    slug: "health-insurance",
    icon: "ShieldPlus",
    description: "Health coverage, maternity benefit, accident insurance, and wellness programmes."
  }
];
