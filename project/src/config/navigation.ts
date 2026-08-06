import type { UserRole } from '@/types';

export interface NavItem {
  id: string;
  label: string;
  icon: string;
  badge?: string;
}

export const navConfig: Record<UserRole, NavItem[]> = {
  student: [
    { id: 'student-dashboard', label: 'Dashboard', icon: 'LayoutDashboard' },
    { id: 'student-assessment', label: 'Stream Assessment', icon: 'Compass' },
    { id: 'student-planning', label: 'Subject & Career Planning', icon: 'CalendarDays' },
    { id: 'student-colleges', label: 'Colleges & Courses', icon: 'Building2' },
    { id: 'student-scholarships', label: 'Scholarships', icon: 'Award' },
    { id: 'student-careers', label: 'Career Explorer', icon: 'Telescope' },
    { id: 'student-roadmap', label: 'AI Career Roadmap', icon: 'Map' },
    { id: 'student-skills', label: 'Skill Gap Analysis', icon: 'Gauge' },
    { id: 'student-resume', label: 'Resume Builder', icon: 'FileText' },
    { id: 'student-interview', label: 'AI Mock Interviews', icon: 'Mic' },
    { id: 'student-jobs', label: 'Jobs & Internships', icon: 'Briefcase' },
    { id: 'student-portfolio', label: 'Profile Analyzer', icon: 'Github' },
    { id: 'student-goals', label: 'Goals & Gamification', icon: 'Target' },
    { id: 'student-timeline', label: 'Career Timeline', icon: 'GitBranch' },
    { id: 'student-simulator', label: 'What-If Simulator', icon: 'Wand2' },
    { id: 'student-chatbot', label: 'AI Career Mentor', icon: 'Sparkles' },
    { id: 'student-resources', label: 'Saved Resources', icon: 'Bookmark' },
    { id: 'student-reports', label: 'Career Reports', icon: 'FileBarChart' },
    { id: 'student-profile', label: 'My Profile', icon: 'UserCircle' },
    { id: 'settings', label: 'Settings', icon: 'Settings' },
  ],
  parent: [
    { id: 'parent-dashboard', label: 'Overview', icon: 'LayoutDashboard' },
    { id: 'parent-progress', label: 'Progress Tracking', icon: 'TrendingUp' },
    { id: 'parent-roadmap', label: 'Career Roadmap', icon: 'Map' },
    { id: 'parent-goals', label: 'Goals & Reports', icon: 'Target' },
    { id: 'parent-recommendations', label: 'Recommendations', icon: 'Sparkles' },
    { id: 'parent-achievements', label: 'Achievements', icon: 'Trophy' },
    { id: 'student-profile', label: 'My Profile', icon: 'UserCircle' },
    { id: 'settings', label: 'Settings', icon: 'Settings' },
  ],
  mentor: [
    { id: 'mentor-dashboard', label: 'Overview', icon: 'LayoutDashboard' },
    { id: 'mentor-students', label: 'My Students', icon: 'Users' },
    { id: 'mentor-sessions', label: 'Sessions', icon: 'CalendarDays' },
    { id: 'mentor-resumes', label: 'Resume Reviews', icon: 'FileText' },
    { id: 'mentor-feedback', label: 'Feedback', icon: 'MessageSquare' },
    { id: 'mentor-progress', label: 'Progress Monitor', icon: 'TrendingUp' },
    { id: 'student-profile', label: 'My Profile', icon: 'UserCircle' },
    { id: 'settings', label: 'Settings', icon: 'Settings' },
  ],
  recruiter: [
    { id: 'recruiter-dashboard', label: 'Overview', icon: 'LayoutDashboard' },
    { id: 'recruiter-jobs', label: 'Post Jobs', icon: 'Briefcase' },
    { id: 'recruiter-applicants', label: 'Applicants', icon: 'Users' },
    { id: 'recruiter-shortlist', label: 'Shortlist', icon: 'CheckSquare' },
    { id: 'recruiter-hiring', label: 'Hiring Pipeline', icon: 'GitBranch' },
    { id: 'student-profile', label: 'My Profile', icon: 'UserCircle' },
    { id: 'settings', label: 'Settings', icon: 'Settings' },
  ],
  admin: [
    { id: 'admin-dashboard', label: 'Analytics', icon: 'LayoutDashboard' },
    { id: 'admin-users', label: 'User Management', icon: 'Users' },
    { id: 'admin-careers', label: 'Career Management', icon: 'Briefcase' },
    { id: 'admin-colleges', label: 'Colleges & Courses', icon: 'Building2' },
    { id: 'admin-scholarships', label: 'Scholarships', icon: 'Award' },
    { id: 'admin-jobs', label: 'Jobs Directory', icon: 'Briefcase' },
    { id: 'admin-questionbank', label: 'Question Bank', icon: 'Library' },
    { id: 'admin-prompts', label: 'AI Prompt Management', icon: 'Sparkles' },
    { id: 'admin-content', label: 'Content Management', icon: 'FileText' },
    { id: 'admin-notifications', label: 'Notifications', icon: 'Bell' },
    { id: 'admin-reports', label: 'Reports', icon: 'FileBarChart' },
    { id: 'admin-rbac', label: 'Roles & Access', icon: 'Shield' },
    { id: 'admin-settings', label: 'System Settings', icon: 'Settings' },
    { id: 'admin-logs', label: 'Security Logs', icon: 'ScrollText' },
    { id: 'student-profile', label: 'My Profile', icon: 'UserCircle' },
    { id: 'settings', label: 'Settings', icon: 'Settings' },
  ],
};

export const roleLabels: Record<UserRole, string> = {
  student: 'Student',
  parent: 'Parent',
  mentor: 'Mentor',
  recruiter: 'Recruiter',
  admin: 'Admin',
};
