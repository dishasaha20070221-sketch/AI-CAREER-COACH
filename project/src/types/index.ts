export type UserRole = 'student' | 'parent' | 'mentor' | 'recruiter' | 'admin';

export type Theme = 'light' | 'dark';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  joinedAt: string;
  bio?: string;
  // contact
  phone?: string;
  dob?: string;
  gender?: 'male' | 'female' | 'other' | '';
  // education
  classLevel?: string;
  stream?: string;
  college?: string;
  education?: string;
  // career
  targetCareer?: string;
  location?: string;
  careerInterests?: string[];
  skills?: string[];
  // social links
  linkedin?: string;
  github?: string;
  portfolio?: string;
  resumeUploaded?: boolean;
  // mentor / recruiter
  company?: string;
  expertise?: string[];
  studentsCount?: number;
  // parent
  childName?: string;
}

export interface AssessmentQuestion {
  id: string;
  text: string;
  dimension: 'aptitude' | 'interest' | 'personality';
  options: { id: string; text: string; weights: Record<string, number> }[];
}

export interface StreamRecommendation {
  stream: string;
  matchPercent: number;
  description: string;
  careers: string[];
  subjects: string[];
  color: string;
  icon: string;
}

export interface Career {
  id: string;
  title: string;
  category: string;
  icon: string;
  avgSalary: string;
  salaryRange: string;
  demand: 'Very High' | 'High' | 'Medium' | 'Growing';
  demandPercent: number;
  futureScope: 'Excellent' | 'Very Good' | 'Good' | 'Emerging';
  requiredSkills: string[];
  description: string;
  growth: number;
  openings: string;
  matchPercent?: number;
  topCompanies: string[];
  educationPath: string;
}

export interface College {
  id: string;
  name: string;
  location: string;
  ranking: number;
  courses: string[];
  acceptanceRate: string;
  avgFee: string;
  rating: number;
  placement: string;
  matchPercent: number;
  tags: string[];
  image: string;
}

export interface Scholarship {
  id: string;
  name: string;
  provider: string;
  amount: string;
  eligibility: string;
  deadline: string;
  category: string;
  matchPercent: number;
  status: 'open' | 'closing-soon' | 'applied';
  level: string;
}

export interface RoadmapPhase {
  id: string;
  title: string;
  timeframe: string;
  status: 'completed' | 'current' | 'upcoming';
  tasks: { id: string; text: string; done: boolean }[];
  progress: number;
  icon: string;
}

export interface SkillGap {
  skill: string;
  current: number;
  required: number;
  gap: number;
  resources: { name: string; type: string; duration: string }[];
}

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: string;
  salary: string;
  matchPercent: number;
  skills: string[];
  posted: string;
  description: string;
  requirements: string[];
  logo: string;
  applicants: number;
  tags: string[];
}

export interface Goal {
  id: string;
  title: string;
  category: string;
  progress: number;
  dueDate: string;
  priority: 'high' | 'medium' | 'low';
  done: boolean;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  earned: boolean;
  date?: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'ai';
  text: string;
  timestamp: string;
}

export interface Notification {
  id: string;
  title: string;
  body: string;
  time: string;
  type: 'info' | 'success' | 'warning' | 'achievement';
  read: boolean;
  icon: string;
}

export interface MentorStudent {
  id: string;
  name: string;
  avatar: string;
  stream: string;
  progress: number;
  goalsCompleted: number;
  lastSession: string;
  nextSession?: string;
  status: 'on-track' | 'needs-attention' | 'excelling';
  career: string;
}

export interface RecruiterApplicant {
  id: string;
  name: string;
  avatar: string;
  jobTitle: string;
  matchPercent: number;
  experience: string;
  skills: string[];
  status: 'new' | 'shortlisted' | 'interview' | 'offered' | 'rejected';
  appliedDate: string;
  resumeScore: number;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: 'active' | 'suspended' | 'pending';
  joinedAt: string;
  lastActive: string;
  avatar: string;
}

export interface TimelineEvent {
  id: string;
  year: string;
  title: string;
  description: string;
  category: string;
  icon: string;
  status: 'completed' | 'current' | 'future';
}

export interface ResourceItem {
  id: string;
  title: string;
  type: 'video' | 'article' | 'course' | 'book' | 'tool';
  source: string;
  duration: string;
  saved: boolean;
  icon: string;
  tags: string[];
}

export type SavedType = 'career' | 'college' | 'scholarship' | 'job';

export interface SavedItem {
  id: string;
  type: SavedType;
  refId: string;
  title: string;
  subtitle: string;
  savedAt: string;
}

export interface ActivityEvent {
  id: string;
  type: 'assessment' | 'goal' | 'achievement' | 'resume' | 'interview' | 'job' | 'chat' | 'profile' | 'resource' | 'login';
  title: string;
  description: string;
  time: string;
  icon: string;
}

export interface NotificationPrefs {
  newJobs: boolean;
  scholarships: boolean;
  mentorSessions: boolean;
  achievements: boolean;
  weeklyReport: boolean;
  productUpdates: boolean;
  emailNotifications: boolean;
  pushNotifications: boolean;
}

export interface PrivacySettings {
  profileVisible: boolean;
  showProgress: boolean;
  showAchievements: boolean;
  allowMentorMessages: boolean;
  dataCollection: boolean;
}

// ==================== Resume Builder Types ====================

export type ResumeTemplateId = 'modern' | 'classic' | 'minimal' | 'creative';

export interface ResumeTemplate {
  id: ResumeTemplateId;
  name: string;
  description: string;
  accentColor: string;
  fontFamily: string;
}

export type ResumeSectionId =
  | 'personal' | 'objective' | 'education' | 'skills'
  | 'experience' | 'internships' | 'projects' | 'certifications'
  | 'achievements' | 'languages' | 'hobbies' | 'references' | 'links';

export interface ResumeSectionMeta {
  id: ResumeSectionId;
  label: string;
  icon: string;
  visible: boolean;
}

export interface EducationEntry {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  grade: string;
  location: string;
}

export interface ExperienceEntry {
  id: string;
  role: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

export interface ProjectEntry {
  id: string;
  title: string;
  tech: string;
  link: string;
  description: string;
}

export interface CertificationEntry {
  id: string;
  name: string;
  issuer: string;
  date: string;
  credentialId: string;
}

export interface AchievementEntry {
  id: string;
  title: string;
  description: string;
  date: string;
}

export interface LanguageEntry {
  id: string;
  name: string;
  proficiency: 'Native' | 'Fluent' | 'Intermediate' | 'Basic';
}

export interface HobbyEntry {
  id: string;
  name: string;
}

export interface ReferenceEntry {
  id: string;
  name: string;
  role: string;
  company: string;
  email: string;
  phone: string;
}

export interface ResumeData {
  // Personal info
  photo: string;
  fullName: string;
  jobTitle: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  // Links
  linkedin: string;
  github: string;
  portfolio: string;
  // Objective
  objective: string;
  // Sections
  education: EducationEntry[];
  skills: string[];
  experience: ExperienceEntry[];
  internships: ExperienceEntry[];
  projects: ProjectEntry[];
  certifications: CertificationEntry[];
  achievements: AchievementEntry[];
  languages: LanguageEntry[];
  hobbies: HobbyEntry[];
  references: ReferenceEntry[];
  // Meta
  template: ResumeTemplateId;
  sectionOrder: ResumeSectionId[];
  sectionVisibility: Record<ResumeSectionId, boolean>;
  lastSaved: string;
}

export interface ATSCheck {
  label: string;
  score: number;
  status: 'good' | 'warn' | 'bad';
  suggestion: string;
}

export interface GrammarIssue {
  text: string;
  suggestion: string;
  type: 'grammar' | 'style' | 'spelling';
  section: string;
}

export interface KeywordSuggestion {
  keyword: string;
  category: string;
  found: boolean;
}
