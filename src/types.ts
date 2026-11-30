export interface Opportunity {
  id: string;
  company: string;
  role: string;
  eligibility: string;
  deadline: string;
  deadlineDate?: string;
  link: string;
  sourceType: 'screenshot' | 'text' | 'manual' | 'chat';
  rawContent?: string;
  createdAt: number;
  safetyScore: number;
  safetyReasoning: string;
  verificationStatus?: 'unverified' | 'verified' | 'suspicious' | 'fraud';
  verificationReport?: string;
  verifiedAt?: number;
}
