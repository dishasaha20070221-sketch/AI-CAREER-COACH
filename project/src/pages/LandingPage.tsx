import { useApp } from '@/context/AppContext';
import { Button } from '@/components/ui/Button';
import * as Icons from 'lucide-react';

const features = [
  { icon: 'Compass', title: 'AI Stream Recommendation', desc: 'Aptitude & interest assessment after Class 10 to find your perfect stream.' },
  { icon: 'Map', title: 'Personalized Career Roadmap', desc: 'AI builds a step-by-step roadmap from where you are to your dream career.' },
  { icon: 'Telescope', title: 'Career Explorer', desc: 'Explore careers with salaries, demand, required skills, and future scope.' },
  { icon: 'FileText', title: 'ATS Resume Builder', desc: 'Build resumes with live ATS scoring and AI-powered optimization.' },
  { icon: 'Mic', title: 'AI Mock Interviews', desc: 'Practice with AI in text and voice. Get instant feedback on responses.' },
  { icon: 'Briefcase', title: 'Smart Job Matching', desc: 'Get matched to internships and jobs with a compatibility percentage.' },
  { icon: 'Gauge', title: 'Skill Gap Analysis', desc: 'See where you stand vs. what your dream career needs, and how to close the gap.' },
  { icon: 'Target', title: 'Goals & Gamification', desc: 'Daily goals, streaks, badges, and achievements that keep you motivated.' },
];

const roles = [
  { icon: 'GraduationCap', title: 'Students', desc: 'Complete career guidance from Class 10 to your dream job.', color: 'from-brand-500 to-accent-500' },
  { icon: 'Heart', title: 'Parents', desc: 'Monitor your child\'s progress, roadmap, and achievements.', color: 'from-success-500 to-accent-500' },
  { icon: 'Users', title: 'Mentors', desc: 'Guide assigned students, schedule sessions, review resumes.', color: 'from-warning-500 to-danger-500' },
  { icon: 'Building2', title: 'Recruiters', desc: 'Post jobs, review candidates, and manage your hiring pipeline.', color: 'from-accent-500 to-brand-600' },
];

const stats = [
  { value: '15,400+', label: 'Active Students' },
  { value: '420+', label: 'Expert Mentors' },
  { value: '280+', label: 'Hiring Partners' },
  { value: '94%', label: 'Match Accuracy' },
];

export function LandingPage() {
  const { setView, theme, toggleTheme } = useApp();

  return (
    <div className="min-h-screen bg-ink-50 bg-mesh-light dark:bg-ink-950 dark:bg-mesh-dark">
      {/* Nav */}
      <nav className="sticky top-0 z-50 border-b border-white/40 bg-white/60 backdrop-blur-2xl dark:border-white/5 dark:bg-ink-950/60">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-accent-500 shadow-glow">
              <Icons.Sparkles className="h-5 w-5 text-white" />
            </div>
            <div>
              <p className="font-display text-lg font-bold text-ink-900 dark:text-white">CareerVerse <span className="gradient-text">AI</span></p>
              <p className="-mt-1 text-[10px] text-ink-400">Your Complete Career Journey</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={toggleTheme} className="rounded-xl p-2.5 text-ink-500 transition hover:bg-ink-100 dark:text-ink-400 dark:hover:bg-ink-800">
              {theme === 'dark' ? <Icons.Sun className="h-5 w-5" /> : <Icons.Moon className="h-5 w-5" />}
            </button>
            <Button variant="ghost" size="sm" onClick={() => setView('login')} className="hidden sm:inline-flex">Sign In</Button>
            <Button size="sm" onClick={() => setView('signup')} icon={<Icons.Rocket className="h-4 w-4" />}>Get Started</Button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="bg-grid absolute inset-0 mask-fade-b opacity-40" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-32">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="animate-slide-in-left">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand-200/50 bg-brand-50/60 px-4 py-1.5 text-xs font-semibold text-brand-700 backdrop-blur dark:border-brand-500/20 dark:bg-brand-500/10 dark:text-brand-300">
                <Icons.Sparkles className="h-3.5 w-3.5" />
                AI-Powered Career Guidance Platform
              </div>
              <h1 className="font-display text-4xl font-extrabold leading-[1.1] text-balance text-ink-900 dark:text-white sm:text-5xl lg:text-6xl">
                Your complete career journey, <span className="gradient-text">powered by AI</span>.
              </h1>
              <p className="mt-5 max-w-xl text-lg text-ink-600 dark:text-ink-300">
                From Class 10 stream selection to your dream job — assessments, roadmaps, resume building, mock interviews, and smart job matching, all in one place.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button size="lg" onClick={() => setView('signup')} icon={<Icons.Rocket className="h-5 w-5" />}>
                  Start Your Journey
                </Button>
                <Button size="lg" variant="ghost" onClick={() => setView('login')} icon={<Icons.PlayCircle className="h-5 w-5" />}>
                  Live Demo
                </Button>
              </div>
              <div className="mt-10 flex flex-wrap gap-6">
                {stats.map((s) => (
                  <div key={s.label}>
                    <p className="font-display text-2xl font-extrabold gradient-text-soft">{s.value}</p>
                    <p className="text-xs text-ink-400">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Hero visual */}
            <div className="relative animate-slide-in-right">
              <div className="glass-card relative overflow-hidden p-6">
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full bg-danger-400" />
                    <div className="h-3 w-3 rounded-full bg-warning-400" />
                    <div className="h-3 w-3 rounded-full bg-success-400" />
                  </div>
                  <span className="text-xs font-medium text-ink-400">AI Career Dashboard</span>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { icon: 'TrendingUp', label: 'Progress', value: '68%', color: 'text-success-500' },
                    { icon: 'Flame', label: 'Streak', value: '7 days', color: 'text-warning-500' },
                    { icon: 'Target', label: 'Goals', value: '14/20', color: 'text-brand-500' },
                  ].map((card) => {
                    const Icon = (Icons as any)[card.icon];
                    return (
                      <div key={card.label} className="glass-soft rounded-2xl p-3">
                        <Icon className={`h-5 w-5 ${card.color}`} />
                        <p className="mt-2 text-lg font-bold text-ink-900 dark:text-white">{card.value}</p>
                        <p className="text-[10px] text-ink-400">{card.label}</p>
                      </div>
                    );
                  })}
                </div>
                <div className="glass-soft mt-3 rounded-2xl p-4">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-xs font-bold text-ink-700 dark:text-ink-200">Career Match</span>
                    <span className="text-xs font-bold text-success-600">94%</span>
                  </div>
                  <div className="flex items-end gap-1.5">
                    {[40, 65, 50, 80, 72, 95, 88].map((h, i) => (
                      <div key={i} className="flex-1 rounded-t bg-gradient-to-t from-brand-500/40 to-accent-400" style={{ height: `${h}px` }} />
                    ))}
                  </div>
                </div>
                <div className="glass-soft mt-3 flex items-center gap-3 rounded-2xl p-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-accent-500">
                    <Icons.Sparkles className="h-4 w-4 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-bold text-ink-800 dark:text-ink-100">AI Mentor says</p>
                    <p className="text-[11px] text-ink-500 dark:text-ink-400">"Your match for Software Engineer is 91%. Focus on System Design next."</p>
                  </div>
                </div>
              </div>
              <div className="absolute -right-4 -top-4 animate-float glass-soft rounded-2xl p-3 shadow-lg">
                <Icons.Trophy className="h-6 w-6 text-warning-500" />
              </div>
              <div className="absolute -bottom-4 -left-4 animate-float glass-soft rounded-2xl p-3 shadow-lg" style={{ animationDelay: '1s' }}>
                <Icons.Award className="h-6 w-6 text-accent-500" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Roles */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <h2 className="font-display text-3xl font-extrabold text-ink-900 dark:text-white sm:text-4xl">Built for everyone in the journey</h2>
          <p className="mt-3 text-ink-500 dark:text-ink-400">Five role-based experiences, one unified platform.</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {roles.map((role, i) => {
            const Icon = (Icons as any)[role.icon];
            return (
              <button
                key={role.title}
                onClick={() => setView('signup')}
                className="glass-card group animate-fade-in p-6 text-left transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${role.color} shadow-lg transition-transform group-hover:scale-110`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-display text-lg font-bold text-ink-900 dark:text-white">{role.title}</h3>
                <p className="mt-1.5 text-sm text-ink-500 dark:text-ink-400">{role.desc}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand-600 dark:text-brand-400">
                  Explore <Icons.ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <h2 className="font-display text-3xl font-extrabold text-ink-900 dark:text-white sm:text-4xl">Everything you need to succeed</h2>
          <p className="mt-3 text-ink-500 dark:text-ink-400">18+ AI-powered features covering your entire career journey.</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => {
            const Icon = (Icons as any)[f.icon];
            return (
              <div
                key={f.title}
                className="glass-card group animate-fade-in p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-glow"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-brand-soft text-brand-600 transition-transform group-hover:scale-110 dark:text-brand-400">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-sm font-bold text-ink-900 dark:text-white">{f.title}</h3>
                <p className="mt-1.5 text-xs text-ink-500 dark:text-ink-400">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="glass-card relative overflow-hidden p-10 text-center sm:p-16">
          <div className="bg-gradient-brand absolute inset-0 opacity-10" />
          <div className="relative">
            <h2 className="font-display text-3xl font-extrabold text-ink-900 dark:text-white sm:text-4xl">Ready to find your path?</h2>
            <p className="mx-auto mt-3 max-w-2xl text-ink-500 dark:text-ink-400">Join 15,000+ students who've discovered their ideal career with AI guidance. It takes 2 minutes to get started.</p>
            <div className="mt-7 flex justify-center gap-3">
              <Button size="lg" onClick={() => setView('signup')} icon={<Icons.Rocket className="h-5 w-5" />}>Create Free Account</Button>
              <Button size="lg" variant="ghost" onClick={() => setView('login')}>Sign In</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-ink-200/50 py-8 dark:border-ink-800/50">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-accent-500">
              <Icons.Sparkles className="h-4 w-4 text-white" />
            </div>
            <span className="font-display text-sm font-bold text-ink-700 dark:text-ink-200">CareerVerse AI</span>
          </div>
          <p className="text-xs text-ink-400">© 2026 CareerVerse AI. Crafted for your future.</p>
        </div>
      </footer>
    </div>
  );
}
