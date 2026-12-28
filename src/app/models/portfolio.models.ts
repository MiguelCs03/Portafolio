export type Locale = 'es' | 'en';
export type ThemeMode = 'light' | 'dark';

export interface LocalizedText {
  es: string;
  en: string;
}

export interface NavItem {
  id: string;
  label: LocalizedText;
}

export interface FocusArea {
  index: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: LocalizedText;
  period: LocalizedText;
  location: string;
  current?: boolean;
  summary: LocalizedText;
  ownershipNote?: LocalizedText;
  highlights: LocalizedText[];
  technologies: string[];
}

export type ProjectCategory = 'production' | 'mobile' | 'ai-academic';
export type ProjectVisualKind = 'architecture' | 'mobile-suite' | 'pose-ai' | 'enterprise-ops' | 'polyglot-mesh';

export interface ProjectLink {
  label: LocalizedText;
  url: string;
  kind: 'primary' | 'store-play' | 'store-apple' | 'demo' | 'web';
}

export interface ProjectCaseStudy {
  id: string;
  index: string;
  title: string;
  subtitle: LocalizedText;
  category: ProjectCategory;
  categoryLabel: LocalizedText;
  featured: boolean;
  year: string;
  scopeBadge: LocalizedText;
  context: LocalizedText;
  problem: LocalizedText;
  responsibility: LocalizedText;
  solution: LocalizedText;
  technicalDecisions: LocalizedText[];
  impact: LocalizedText;
  technologies: string[];
  visualKind: ProjectVisualKind;
  visualCaption: LocalizedText;
  isPrivate?: boolean;
  privateNote?: LocalizedText;
  links: ProjectLink[];
}

export interface AiWorkflowStage {
  id: string;
  step: string;
  shortTitle: LocalizedText;
  title: LocalizedText;
  role: LocalizedText;
  description: LocalizedText;
  tools: string[];
  practices: LocalizedText[];
}

export type TechProficiencyTier = 'production' | 'applied';

export interface TechItem {
  name: string;
  tier: TechProficiencyTier;
  iconClass?: string;
}

export interface TechCategory {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  items: TechItem[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: LocalizedText;
  status: LocalizedText;
  period: LocalizedText;
  focus: LocalizedText;
}

export interface ProfileMetadata {
  fullName: string;
  brandName: string;
  role: LocalizedText;
  specialization: LocalizedText;
  location: string;
  coordinates: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  websiteUrl: string;
  portraitPath: string;
  cvPath: string;
}
