import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Button } from '@/components/ui/Button';
import * as Icons from 'lucide-react';
import type { UserRole, User } from '@/types';

const roles: { id: UserRole; label: string; icon: string; desc: string }[] = [
  { id: 'student', label: 'Student', icon: 'GraduationCap', desc: 'Class 10 to employment' },
  { id: 'parent', label: 'Parent', icon: 'Heart', desc: 'Monitor your child' },
  { id: 'mentor', label: 'Mentor', icon: 'Users', desc: 'Guide students' },
  { id: 'recruiter', label: 'Recruiter', icon: 'Building2', desc: 'Hire talent' },
  { id: 'admin', label: 'Admin', icon: 'Shield', desc: 'Manage platform' },
];

const demoAccounts = [
  { role: 'student' as UserRole, email: 'aarav@careerverse.ai', name: 'Aarav Sharma' },
  { role: 'parent' as UserRole, email: 'priya@careerverse.ai', name: 'Priya Sharma' },
  { role: 'mentor' as UserRole, email: 'rajesh@careerverse.ai', name: 'Dr. Rajesh Kumar' },
  { role: 'recruiter' as UserRole, email: 'neha@careerverse.ai', name: 'Neha Gupta' },
  { role: 'admin' as UserRole, email: 'admin@careerverse.ai', name: 'Admin' },
];

export function AuthPage({ mode }: { mode: 'login' | 'signup' }) {
  const { login, setView, theme, toggleTheme } = useApp();
  const [selectedRole, setSelectedRole] = useState<UserRole>('student');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [step, setStep] = useState(mode === 'signup' ? 1 : 0);

  const handleLogin = (role?: UserRole) => {
    const overrides: Partial<User> = {};
    if (name.trim()) overrides.name = name.trim();
    if (email.trim()) overrides.email = email.trim();
    login(role || selectedRole, Object.keys(overrides).length > 0 ? overrides : undefined);
  };

  return (
    <div className="flex min-h-screen bg-ink-50 bg-mesh-light dark:bg-ink-950 dark:bg-mesh-dark">
      {/* Left brand panel */}
      <div className="relative hidden w-1/2 flex-col justify-between overflow-hidden bg-gradient-to-br from-brand-600 via-brand-700 to-accent-700 p-12 lg:flex">
        <div className="bg-grid absolute inset-0 opacity-20" />
        <div className="relative">
          <div className="flex items-center gap-2.5">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/20 backdrop-blur">
              <Icons.Sparkles className="h-6 w-6 text-white" />
            </div>
            <div>
              <p className="font-display text-xl font-bold text-white">CareerVerse AI</p>
              <p className="-mt-1 text-xs text-white/70">Your Complete Career Journey</p>
            </div>
          </div>
        </div>

        <div className="relative space-y-6">
          <h2 className="font-display text-4xl font-extrabold leading-tight text-white">
            {mode === 'login' ? 'Welcome back to your future' : 'Begin your career journey today'}
          </h2>
          <p className="max-w-md text-white/80">
            AI-powered guidance from Class 10 to employment. Assessments, roadmaps, resume building, mock interviews, and smart job matching — all in one platform.
          </p>
          <div className="space-y-3">
            {['AI stream & career recommendations', 'Personalized roadmap & skill analysis', 'ATS resume builder & mock interviews', 'Smart job matching with match scores'].map((f) => (
              <div key={f} className="flex items-center gap-3 text-white/90">
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20">
                  <Icons.Check className="h-3.5 w-3.5" />
                </div>
                <span className="text-sm">{f}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative flex gap-8">
          {[{ v: '15,400+', l: 'Students' }, { v: '420+', l: 'Mentors' }, { v: '94%', l: 'Match Accuracy' }].map((s) => (
            <div key={s.l}>
              <p className="font-display text-2xl font-extrabold text-white">{s.v}</p>
              <p className="text-xs text-white/60">{s.l}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Right form panel */}
      <div className="flex w-full flex-col items-center justify-center p-6 lg:w-1/2">
        <div className="mb-6 flex w-full max-w-md items-center justify-between lg:hidden">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-accent-500">
              <Icons.Sparkles className="h-5 w-5 text-white" />
            </div>
            <span className="font-display text-base font-bold text-ink-900 dark:text-white">CareerVerse AI</span>
          </div>
          <button onClick={toggleTheme} className="rounded-xl p-2 text-ink-500 hover:bg-ink-100 dark:hover:bg-ink-800">
            {theme === 'dark' ? <Icons.Sun className="h-5 w-5" /> : <Icons.Moon className="h-5 w-5" />}
          </button>
        </div>

        <div className="w-full max-w-md animate-fade-in-scale">
          <button onClick={() => setView('landing')} className="mb-6 inline-flex items-center gap-1.5 text-xs font-medium text-ink-400 hover:text-ink-600 dark:hover:text-ink-200">
            <Icons.ArrowLeft className="h-3.5 w-3.5" /> Back to home
          </button>

          <h1 className="font-display text-2xl font-extrabold text-ink-900 dark:text-white">
            {mode === 'login' ? 'Sign in to your account' : 'Create your account'}
          </h1>
          <p className="mt-1.5 text-sm text-ink-500 dark:text-ink-400">
            {mode === 'login' ? 'Welcome back! Please enter your details.' : 'Join 15,000+ users on their career journey.'}
          </p>

          {mode === 'signup' && step === 1 && (
            <div className="mt-6 space-y-3">
              <label className="text-xs font-bold uppercase tracking-wider text-ink-400">I am a</label>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {roles.map((r) => {
                  const Icon = (Icons as any)[r.icon];
                  const active = selectedRole === r.id;
                  return (
                    <button
                      key={r.id}
                      onClick={() => setSelectedRole(r.id)}
                      className={`glass-card flex flex-col items-center gap-2 p-4 text-center transition-all ${active ? 'ring-2 ring-brand-500 shadow-glow' : 'hover:shadow-md'}`}
                    >
                      <Icon className={`h-6 w-6 ${active ? 'text-brand-600 dark:text-brand-400' : 'text-ink-400'}`} />
                      <span className="text-xs font-bold text-ink-800 dark:text-ink-100">{r.label}</span>
                      <span className="text-[10px] text-ink-400">{r.desc}</span>
                    </button>
                  );
                })}
              </div>
              <Button className="mt-2 w-full" onClick={() => setStep(2)} icon={<Icons.ArrowRight className="h-4 w-4" />}>Continue</Button>
            </div>
          )}

          {(mode === 'login' || step === 2) && (
            <form className="mt-6 space-y-4" onSubmit={(e) => { e.preventDefault(); handleLogin(); }}>
              {mode === 'signup' && (
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-ink-600 dark:text-ink-300">Full Name</label>
                  <input className="input-field" placeholder="Enter your name" value={name} onChange={(e) => setName(e.target.value)} />
                </div>
              )}
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-ink-600 dark:text-ink-300">Email</label>
                <div className="relative">
                  <Icons.Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
                  <input className="input-field pl-10" type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-ink-600 dark:text-ink-300">Password</label>
                <div className="relative">
                  <Icons.Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
                  <input className="input-field pl-10" type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} />
                </div>
              </div>

              {mode === 'login' && (
                <div className="flex items-center justify-between text-xs">
                  <label className="flex items-center gap-2 text-ink-500 dark:text-ink-400">
                    <input type="checkbox" className="rounded border-ink-300 text-brand-500" /> Remember me
                  </label>
                  <button type="button" className="font-semibold text-brand-600 dark:text-brand-400">Forgot password?</button>
                </div>
              )}

              <Button type="submit" className="w-full" size="lg" icon={mode === 'login' ? <Icons.LogIn className="h-4 w-4" /> : <Icons.Rocket className="h-4 w-4" />}>
                {mode === 'login' ? 'Sign In' : 'Create Account'}
              </Button>
            </form>
          )}

          {/* Quick demo login */}
          <div className="mt-6">
            <div className="relative flex items-center gap-3 text-xs text-ink-400">
              <div className="h-px flex-1 bg-ink-200 dark:bg-ink-800" />
              <span>Quick demo login</span>
              <div className="h-px flex-1 bg-ink-200 dark:bg-ink-800" />
            </div>
            <div className="mt-4 grid grid-cols-1 gap-2">
              {demoAccounts.map((acc) => {
                const role = roles.find((r) => r.id === acc.role)!;
                const Icon = (Icons as any)[role.icon];
                return (
                  <button
                    key={acc.role}
                    onClick={() => handleLogin(acc.role)}
                    className="glass-soft flex items-center gap-3 rounded-xl p-3 text-left transition-all hover:shadow-md hover:ring-1 hover:ring-brand-500/30"
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-brand-soft">
                      <Icon className="h-4 w-4 text-brand-600 dark:text-brand-400" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs font-bold text-ink-800 dark:text-ink-100">{acc.name}</p>
                      <p className="text-[10px] text-ink-400">{acc.email}</p>
                    </div>
                    <Icons.ChevronRight className="h-4 w-4 text-ink-300" />
                  </button>
                );
              })}
            </div>
          </div>

          <p className="mt-6 text-center text-xs text-ink-400">
            {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
            <button onClick={() => setView(mode === 'login' ? 'signup' : 'login')} className="font-bold text-brand-600 dark:text-brand-400">
              {mode === 'login' ? 'Sign up' : 'Sign in'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
