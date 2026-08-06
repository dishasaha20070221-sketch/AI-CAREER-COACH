import { type ComponentType, useState, useEffect } from 'react';
import * as Icons from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { navConfig, roleLabels } from '@/config/navigation';
import { notifications as notifData } from '@/data/mockData';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';
import { StudentDashboard } from '@/pages/student/StudentDashboard';
import { StudentAssessment } from '@/pages/student/StudentAssessment';
import { StudentCareers } from '@/pages/student/StudentCareers';
import { StudentRoadmap } from '@/pages/student/StudentRoadmap';
import { StudentColleges } from '@/pages/student/StudentColleges';
import { StudentScholarships } from '@/pages/student/StudentScholarships';
import { StudentSkills } from '@/pages/student/StudentSkills';
import { StudentResume } from '@/pages/student/StudentResume';
import { StudentInterview } from '@/pages/student/StudentInterview';
import { StudentJobs } from '@/pages/student/StudentJobs';
import { StudentGoals } from '@/pages/student/StudentGoals';
import { StudentChatbot } from '@/pages/student/StudentChatbot';
import { StudentTimeline } from '@/pages/student/StudentTimeline';
import { StudentSimulator } from '@/pages/student/StudentSimulator';
import { StudentPortfolio } from '@/pages/student/StudentPortfolio';
import { StudentPlanning } from '@/pages/student/StudentPlanning';
import { StudentResources, StudentReports } from '@/pages/student/StudentResources';
import { ProfilePage } from '@/pages/student/StudentProfile';
import { SettingsPage } from '@/pages/student/StudentSettings';
import { ParentDashboard, ParentProgress, ParentRoadmap, ParentGoals, ParentRecommendations, ParentAchievements } from '@/pages/parent/ParentPages';
import { MentorDashboard, MentorStudents, MentorSessions, MentorResumes, MentorFeedback, MentorProgress } from '@/pages/mentor/MentorPages';
import { RecruiterDashboard, RecruiterJobs, RecruiterApplicants, RecruiterShortlist, RecruiterHiring } from '@/pages/recruiter/RecruiterPages';
import { AdminDashboard, AdminUsers, AdminCareers, AdminColleges, AdminScholarships, AdminJobs, AdminQuestionBank, AdminPrompts, AdminContent, AdminNotifications, AdminReports, AdminRBAC, AdminSettings, AdminLogs } from '@/pages/admin/AdminPages';

const pageRegistry: Record<string, ComponentType> = {
  'student-dashboard': StudentDashboard,
  'student-assessment': StudentAssessment,
  'student-planning': StudentPlanning,
  'student-colleges': StudentColleges,
  'student-scholarships': StudentScholarships,
  'student-careers': StudentCareers,
  'student-roadmap': StudentRoadmap,
  'student-skills': StudentSkills,
  'student-resume': StudentResume,
  'student-interview': StudentInterview,
  'student-jobs': StudentJobs,
  'student-portfolio': StudentPortfolio,
  'student-goals': StudentGoals,
  'student-timeline': StudentTimeline,
  'student-simulator': StudentSimulator,
  'student-chatbot': StudentChatbot,
  'student-resources': StudentResources,
  'student-reports': StudentReports,
  'student-profile': ProfilePage,
  'settings': SettingsPage,
  'parent-dashboard': ParentDashboard,
  'parent-progress': ParentProgress,
  'parent-roadmap': ParentRoadmap,
  'parent-goals': ParentGoals,
  'parent-recommendations': ParentRecommendations,
  'parent-achievements': ParentAchievements,
  'mentor-dashboard': MentorDashboard,
  'mentor-students': MentorStudents,
  'mentor-sessions': MentorSessions,
  'mentor-resumes': MentorResumes,
  'mentor-feedback': MentorFeedback,
  'mentor-progress': MentorProgress,
  'recruiter-dashboard': RecruiterDashboard,
  'recruiter-jobs': RecruiterJobs,
  'recruiter-applicants': RecruiterApplicants,
  'recruiter-shortlist': RecruiterShortlist,
  'recruiter-hiring': RecruiterHiring,
  'admin-dashboard': AdminDashboard,
  'admin-users': AdminUsers,
  'admin-careers': AdminCareers,
  'admin-colleges': AdminColleges,
  'admin-scholarships': AdminScholarships,
  'admin-jobs': AdminJobs,
  'admin-questionbank': AdminQuestionBank,
  'admin-prompts': AdminPrompts,
  'admin-content': AdminContent,
  'admin-notifications': AdminNotifications,
  'admin-reports': AdminReports,
  'admin-rbac': AdminRBAC,
  'admin-settings': AdminSettings,
  'admin-logs': AdminLogs,
};

const notifColor: Record<string, string> = {
  success: 'bg-success-100 text-success-600 dark:bg-success-500/15 dark:text-success-400',
  warning: 'bg-warning-100 text-warning-600 dark:bg-warning-500/15 dark:text-warning-400',
  info: 'bg-brand-100 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400',
  achievement: 'bg-accent-100 text-accent-600 dark:bg-accent-500/15 dark:text-accent-400',
};

export function AppShell() {
  const { user, theme, toggleTheme, view, setView, sidebarOpen, setSidebarOpen, logout, notificationsOpen, setNotificationsOpen } = useApp();
  const [mobileNav, setMobileNav] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  if (!user) return null;
  const navItems = navConfig[user.role] || [];
  const currentNav = navItems.find((n) => n.id === view) || navItems[0];
  const unread = notifData.filter((n) => !n.read).length;

  useEffect(() => {
    setMobileNav(false);
  }, [view]);

  const handleNav = (id: string) => {
    setView(id);
    setMobileNav(false);
  };

  return (
    <div className="flex min-h-screen bg-ink-50 bg-mesh-light dark:bg-ink-950 dark:bg-mesh-dark">
      {/* Sidebar — desktop */}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex flex-col border-r border-ink-200/60 bg-white/80 backdrop-blur-2xl transition-all duration-300 dark:border-ink-800/60 dark:bg-ink-900/80 lg:static lg:translate-x-0',
          sidebarOpen ? 'w-64 translate-x-0' : 'w-64 -translate-x-full lg:w-20'
        )}
      >
        <SidebarContent navItems={navItems} currentView={view} onNav={handleNav} user={user} collapsed={!sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} onLogout={logout} />
      </aside>

      {/* Mobile overlay */}
      {mobileNav && (
        <div className="fixed inset-0 z-40 bg-ink-950/40 backdrop-blur-sm lg:hidden" onClick={() => setMobileNav(false)} />
      )}

      {/* Main */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Topbar */}
        <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-ink-200/60 bg-white/70 px-4 py-3 backdrop-blur-2xl dark:border-ink-800/60 dark:bg-ink-900/70 sm:px-6">
          <div className="flex items-center gap-3">
            <button onClick={() => setMobileNav(true)} className="rounded-lg p-2 text-ink-500 hover:bg-ink-100 dark:hover:bg-ink-800 lg:hidden">
              <Icons.Menu className="h-5 w-5" />
            </button>
            <div>
              <h1 className="font-display text-base font-bold text-ink-900 dark:text-white sm:text-lg">
                {currentNav?.label || 'Dashboard'}
              </h1>
              <p className="hidden text-xs text-ink-400 sm:block">
                {roleLabels[user.role]} Portal · CareerVerse AI
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button className="hidden rounded-xl border border-ink-200 bg-white/60 px-3 py-2 text-xs font-medium text-ink-500 transition hover:bg-white dark:border-ink-700 dark:bg-ink-800/60 dark:text-ink-400 sm:flex sm:items-center sm:gap-2">
              <Icons.Search className="h-4 w-4" />
              <span>Search...</span>
              <kbd className="ml-2 rounded bg-ink-100 px-1.5 py-0.5 text-[10px] dark:bg-ink-800">⌘K</kbd>
            </button>

            <button onClick={toggleTheme} className="rounded-xl p-2.5 text-ink-500 transition hover:bg-ink-100 dark:text-ink-400 dark:hover:bg-ink-800" title="Toggle theme">
              {theme === 'dark' ? <Icons.Sun className="h-5 w-5" /> : <Icons.Moon className="h-5 w-5" />}
            </button>

            <div className="relative">
              <button onClick={() => setNotificationsOpen(!notificationsOpen)} className="relative rounded-xl p-2.5 text-ink-500 transition hover:bg-ink-100 dark:text-ink-400 dark:hover:bg-ink-800">
                <Icons.Bell className="h-5 w-5" />
                {unread > 0 && (
                  <span className="absolute right-1.5 top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-danger-500 text-[9px] font-bold text-white">
                    {unread}
                  </span>
                )}
              </button>
              {notificationsOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setNotificationsOpen(false)} />
                  <div className="absolute right-0 top-full z-50 mt-2 w-80 glass-card overflow-hidden p-0 animate-fade-in-scale">
                    <div className="flex items-center justify-between border-b border-ink-200/50 px-4 py-3 dark:border-ink-800/50">
                      <span className="font-display text-sm font-bold">Notifications</span>
                      <Badge variant="danger">{unread} new</Badge>
                    </div>
                    <div className="max-h-96 overflow-y-auto">
                      {notifData.map((n) => {
                        const Icon = (Icons as any)[n.icon] || Icons.Bell;
                        return (
                          <div key={n.id} className={cn('flex gap-3 border-b border-ink-100/50 px-4 py-3 transition hover:bg-ink-50 dark:border-ink-800/30 dark:hover:bg-ink-800/40', !n.read && 'bg-brand-50/40 dark:bg-brand-500/5')}>
                            <span className={cn('flex h-9 w-9 shrink-0 items-center justify-center rounded-xl', notifColor[n.type])}>
                              <Icon className="h-4 w-4" />
                            </span>
                            <div className="min-w-0 flex-1">
                              <p className="text-sm font-semibold text-ink-800 dark:text-ink-100">{n.title}</p>
                              <p className="text-xs text-ink-500 dark:text-ink-400">{n.body}</p>
                              <p className="mt-1 text-[10px] text-ink-400">{n.time}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                    <button className="w-full border-t border-ink-200/50 py-2.5 text-xs font-semibold text-brand-600 hover:bg-brand-50 dark:border-ink-800/50 dark:hover:bg-brand-500/10">
                      View all notifications
                    </button>
                  </div>
                </>
              )}
            </div>

            <div className="relative">
              <button onClick={() => setProfileMenuOpen(!profileMenuOpen)} className="flex items-center gap-2.5 rounded-xl border border-ink-200 bg-white/60 py-1.5 pl-1.5 pr-3 transition hover:shadow-md dark:border-ink-700 dark:bg-ink-800/60">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-accent-500 text-xs font-bold text-white">
                  {user.avatar}
                </div>
                <div className="hidden text-left sm:block">
                  <p className="text-xs font-semibold text-ink-800 dark:text-ink-100">{user.name}</p>
                  <p className="text-[10px] text-ink-400">{roleLabels[user.role]}</p>
                </div>
                <Icons.ChevronDown className="h-3.5 w-3.5 text-ink-400" />
              </button>
              {profileMenuOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setProfileMenuOpen(false)} />
                  <div className="absolute right-0 top-full z-50 mt-2 w-60 glass-card overflow-hidden p-0 animate-fade-in-scale">
                    <div className="border-b border-ink-200/50 px-4 py-3 dark:border-ink-800/50">
                      <p className="text-sm font-bold text-ink-900 dark:text-white">{user.name}</p>
                      <p className="text-xs text-ink-400">{user.email}</p>
                      <Badge variant="brand" className="mt-1.5">{roleLabels[user.role]}</Badge>
                    </div>
                    <div className="p-2">
                      <button onClick={() => { setView('student-profile'); setProfileMenuOpen(false); }} className="nav-link w-full">
                        <Icons.UserCircle className="h-4 w-4" /> <span>My Profile</span>
                      </button>
                      <button onClick={() => { setView('settings'); setProfileMenuOpen(false); }} className="nav-link w-full">
                        <Icons.Settings className="h-4 w-4" /> <span>Settings</span>
                      </button>
                      <div className="my-1 h-px bg-ink-200/50 dark:bg-ink-800/50" />
                      <button onClick={() => { logout(); setProfileMenuOpen(false); }} className="nav-link w-full text-danger-600 hover:bg-danger-50 dark:text-danger-400 dark:hover:bg-danger-500/10">
                        <Icons.LogOut className="h-4 w-4" /> <span>Logout</span>
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto section-pad">
          <PageRenderer />
        </main>
      </div>

      {/* Mobile sidebar */}
      {mobileNav && (
        <aside className="fixed inset-y-0 left-0 z-50 w-64 border-r border-ink-200/60 bg-white/95 backdrop-blur-2xl dark:border-ink-800/60 dark:bg-ink-900/95 lg:hidden">
          <SidebarContent navItems={navItems} currentView={view} onNav={handleNav} user={user} collapsed={false} onToggle={() => {}} onLogout={logout} mobile />
        </aside>
      )}
    </div>
  );
}

function SidebarContent({ navItems, currentView, onNav, user, collapsed, onToggle, onLogout, mobile }: {
  navItems: { id: string; label: string; icon: string }[];
  currentView: string;
  onNav: (id: string) => void;
  user: { name: string; email: string; avatar: string; role: string };
  collapsed: boolean;
  onToggle: () => void;
  onLogout: () => void;
  mobile?: boolean;
}) {
  return (
    <>
      <div className={cn('flex items-center gap-3 border-b border-ink-200/50 px-4 py-4 dark:border-ink-800/50', collapsed && !mobile && 'justify-center px-2')}>
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-accent-500 shadow-glow">
          <Icons.Sparkles className="h-5 w-5 text-white" />
        </div>
        {!collapsed || mobile ? (
          <div className="min-w-0">
            <p className="font-display text-sm font-bold leading-tight text-ink-900 dark:text-white">CareerVerse AI</p>
            <p className="text-[10px] text-ink-400">Your Career Journey</p>
          </div>
        ) : null}
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto p-3 no-scrollbar">
        {!collapsed || mobile ? (
          <p className="px-3 pb-2 pt-3 text-[10px] font-bold uppercase tracking-wider text-ink-400">Menu</p>
        ) : null}
        {navItems.map((item) => {
          const Icon = (Icons as any)[item.icon] || Icons.Circle;
          const active = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNav(item.id)}
              className={cn('nav-link w-full', active && 'nav-link-active', collapsed && !mobile && 'justify-center px-2')}
              title={collapsed && !mobile ? item.label : undefined}
            >
              <Icon className={cn('h-5 w-5 shrink-0', active && 'text-brand-600 dark:text-brand-400')} />
              {!collapsed || mobile ? <span className="truncate">{item.label}</span> : null}
              {active && !collapsed && !mobile ? <span className="ml-auto h-1.5 w-1.5 rounded-full bg-brand-500" /> : null}
            </button>
          );
        })}
      </nav>

      {!collapsed || mobile ? (
        <div className="border-t border-ink-200/50 p-3 dark:border-ink-800/50">
          <div className="glass-soft mb-2 rounded-2xl p-3">
            <div className="flex items-center gap-2">
              <Icons.Crown className="h-4 w-4 text-warning-500" />
              <span className="text-xs font-bold text-ink-700 dark:text-ink-200">Upgrade to Pro</span>
            </div>
            <p className="mt-1 text-[10px] text-ink-400">Unlock unlimited AI sessions & reports</p>
            <Button size="sm" className="mt-2 w-full" onClick={() => onNav('student-chatbot')}>Upgrade</Button>
          </div>
          <button onClick={onLogout} className="nav-link w-full text-danger-600 hover:bg-danger-50 dark:text-danger-400 dark:hover:bg-danger-500/10">
            <Icons.LogOut className="h-5 w-5" />
            <span>Logout</span>
          </button>
        </div>
      ) : (
        <div className="border-t border-ink-200/50 p-3 dark:border-ink-800/50">
          <button onClick={onLogout} className="nav-link mx-auto w-fit text-danger-600 hover:bg-danger-50 dark:text-danger-400 dark:hover:bg-danger-500/10">
            <Icons.LogOut className="h-5 w-5" />
          </button>
        </div>
      )}
    </>
  );
}

function PageRenderer() {
  const { view, user } = useApp();
  if (!user) return null;
  return <div key={view} className="animate-fade-in">{renderPage(view)}</div>;
}

function renderPage(view: string) {
  const page = pageRegistry[view];
  if (page) {
    const Page = page;
    return <Page />;
  }
  return (
    <div className="mx-auto max-w-7xl">
      <div className="glass-card flex items-center justify-center p-12 text-center">
        <div>
          <Icons.Construction className="mx-auto mb-3 h-10 w-10 text-ink-300 dark:text-ink-600" />
          <p className="font-display text-lg font-bold text-ink-700 dark:text-ink-200">{view}</p>
          <p className="mt-1 text-sm text-ink-400">This page is being assembled.</p>
        </div>
      </div>
    </div>
  );
}
