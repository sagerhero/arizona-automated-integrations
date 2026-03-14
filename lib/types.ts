export interface Service {
  id: string;
  title: string;
  shortDescription: string;
  description: string;
  benefits: string[];
  icon: string;
  beforeAfter: {
    before: string;
    after: string;
  };
}

export interface Stat {
  label: string;
  value: number;
  suffix: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
}

export interface ContactFormData {
  fullName: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}
