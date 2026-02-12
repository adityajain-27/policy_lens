export interface Policy {
  id: string;
  title: string;
  summary: string;
  tags: string[];
  lastUpdated: string;
  category: string;
  overview: string;
  eligibility: string[];
  benefits: string[];
  documentsRequired: string[];
  applicationProcess: string[];
  officialLink: string;
  source: string;
  amendments?: Amendment[];
}

export interface Amendment {
  id: string;
  date: string;
  title: string;
  changes: string[];
}

export interface Update {
  id: string;
  title: string;
  source: string;
  date: string;
  summary: string;
  tag: 'New Policy' | 'Amendment' | 'Notice';
  policyId?: string;
}

export interface UserProfile {
  name: string;
  age: number;
  occupation: string;
  state: string;
  interests: string[];
}
