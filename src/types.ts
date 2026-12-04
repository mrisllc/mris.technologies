export type Language = 'en' | 'bn';

export type NavTab = 
  | 'home'
  | 'services'
  | 'portfolio'
  | 'about'
  | 'team'
  | 'pricing'
  | 'careers'
  | 'blog'
  | 'contact'
  | 'support';

export type CategoryId = 
  | 'help-center'
  | 'faq'
  | 'tutorials'
  | 'report-problem'
  | 'github-page';

export interface ServiceItem {
  id: string;
  icon: string;
  category: string;
  titleEn: string;
  titleBn: string;
  shortDescEn: string;
  shortDescBn: string;
  fullDescEn: string;
  fullDescBn: string;
  featuresEn: string[];
  featuresBn: string[];
  deliverablesEn: string[];
  deliverablesBn: string[];
  technologies: string[];
  startingPriceEn: string;
  startingPriceBn: string;
  timelineEn: string;
  timelineBn: string;
}

export interface PortfolioItem {
  id: string;
  category: 'fintech' | 'healthcare' | 'ecommerce' | 'saas' | 'mobile';
  titleEn: string;
  titleBn: string;
  clientEn: string;
  clientBn: string;
  impactEn: string;
  impactBn: string;
  summaryEn: string;
  summaryBn: string;
  challengeEn: string;
  challengeBn: string;
  solutionEn: string;
  solutionBn: string;
  resultsEn: string[];
  resultsBn: string[];
  tags: string[];
  image: string;
  year: string;
}

export interface TeamMember {
  id: string;
  nameEn: string;
  nameBn: string;
  roleEn: string;
  roleBn: string;
  departmentEn: string;
  departmentBn: string;
  bioEn: string;
  bioBn: string;
  avatar: string;
  experienceEn: string;
  experienceBn: string;
  skills: string[];
  linkedin: string;
  github: string;
}

export interface Testimonial {
  id: string;
  quoteEn: string;
  quoteBn: string;
  authorEn: string;
  authorBn: string;
  roleEn: string;
  roleBn: string;
  company: string;
  avatar: string;
  rating: number;
  projectEn: string;
  projectBn: string;
}

export interface JobOpening {
  id: string;
  titleEn: string;
  titleBn: string;
  departmentEn: string;
  departmentBn: string;
  locationEn: string;
  locationBn: string;
  typeEn: string;
  typeBn: string;
  experienceEn: string;
  experienceBn: string;
  salaryEn: string;
  salaryBn: string;
  descriptionEn: string;
  descriptionBn: string;
  requirementsEn: string[];
  requirementsBn: string[];
  benefitsEn: string[];
  benefitsBn: string[];
}

export interface BlogPost {
  id: string;
  titleEn: string;
  titleBn: string;
  excerptEn: string;
  excerptBn: string;
  contentEn: string[];
  contentBn: string[];
  authorEn: string;
  authorBn: string;
  authorRoleEn: string;
  authorRoleBn: string;
  dateEn: string;
  dateBn: string;
  readTimeEn: string;
  readTimeBn: string;
  categoryEn: string;
  categoryBn: string;
  tags: string[];
}

export interface PricingPlan {
  id: string;
  nameEn: string;
  nameBn: string;
  taglineEn: string;
  taglineBn: string;
  priceEn: string;
  priceBn: string;
  periodEn: string;
  periodBn: string;
  popular?: boolean;
  featuresEn: string[];
  featuresBn: string[];
  buttonTextEn: string;
  buttonTextBn: string;
}

export interface CompanyStat {
  value: string;
  labelEn: string;
  labelBn: string;
  descriptionEn: string;
  descriptionBn: string;
}

export interface Milestone {
  year: string;
  titleEn: string;
  titleBn: string;
  descEn: string;
  descBn: string;
}

export interface HelpArticle {
  id: string;
  category: string;
  titleEn: string;
  titleBn: string;
  summaryEn: string;
  summaryBn: string;
  contentEn: string[];
  contentBn: string[];
  readTime: string;
  updatedAt: string;
  tags: string[];
}

export interface FAQItem {
  id: string;
  category: string;
  questionEn: string;
  questionBn: string;
  answerEn: string;
  answerBn: string;
  helpfulCount: number;
}

export interface Tutorial {
  id: string;
  titleEn: string;
  titleBn: string;
  durationEn: string;
  durationBn: string;
  levelEn: string;
  levelBn: string;
  descriptionEn: string;
  descriptionBn: string;
  stepsEn: { title: string; desc: string }[];
  stepsBn: { title: string; desc: string }[];
  category: string;
}

export interface ProblemTicket {
  id: string;
  subject?: string;
  title?: string;
  category: string;
  priority?: 'low' | 'medium' | 'high' | 'urgent';
  severity?: 'low' | 'medium' | 'high' | 'critical';
  description: string;
  email: string;
  status: 'open' | 'investigating' | 'resolved' | 'closed';
  createdAt: string;
  deviceInfo?: string;
  attachments?: string[];
}
