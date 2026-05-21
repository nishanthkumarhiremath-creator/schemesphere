import type { EligibilityProfile } from "./user";
import type { Scheme, SchemeSearchResult } from "./scheme";

export type ApiError = {
  error: string;
  details?: string;
};

export type SearchResponse = {
  query: string;
  results: SchemeSearchResult[];
  suggestions: string[];
};

export type EligibilityResponse = {
  profile: EligibilityProfile;
  results: SchemeSearchResult[];
};

export type ChatMessage = {
  role: "user" | "assistant" | "system";
  content: string;
};

export type ChatRequest = {
  message: string;
  language: string;
  history: ChatMessage[];
  profile?: EligibilityProfile;
  currentScheme?: Scheme;
  voice?: boolean;
};

export type ChatResponse = {
  reply: string;
  onTopic: boolean;
};
