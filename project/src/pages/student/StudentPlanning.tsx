import { useApp } from '@/context/AppContext';
import { PageHeader, SectionCard } from '@/components/ui/Layout';
import { GlassCard } from '@/components/ui/GlassCard';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import * as Icons from 'lucide-react';

const subjects = [
  { name: 'Physics', score: 82, target: 90, chapters: 15, completed: 11, color: 'brand', icon: 'Atom' },
  { name: 'Chemistry', score: 78, target: 88, chapters: 14, completed: 9, color: 'accent', icon: 'FlaskConical' },
  { name: 'Mathematics', score: 88, target: 95, chapters: 16, completed: 13, color: 'success', icon: 'Sigma' },
  { name: 'Computer Science', score: 91, target: 95, chapters: 12, completed: 10, color: 'warning', icon: 'Code2' },
  { name: 'English', score: 85, target: 88, chapters: 10, completed: 8, color: 'danger', icon: 'BookOpen' },
];

const careerPlan = [
  { phase: 'Class 11–12', focus: 'Board exams + JEE prep + coding foundations', tasks: ['Score 90%+ in boards', 'JEE Main 95+ percentile', 'Complete Python + DSA basics', 'Build 2 projects'], status: 'current' },
  { phase: 'Entrance & Admission', focus: 'Crack JEE Advanced + college applications', tasks: ['JEE Advanced rank < 5000', 'Apply to 10 colleges', 'Secure IIT/BITS admission', 'Apply for 3 scholarships'], status: 'upcoming' },
  { phase: 'B.Tech Year 1–2', focus: 'Strong CGPA + explore domains', tasks: ['Maintain 8.5+ CGPA', 'Join coding club', 'Complete 1 internship', 'Learn full-stack dev'], status: 'upcoming' },
  { phase: 'B.Tech Year 3–4', focus: 'Internships + placement prep', tasks: ['2 internships at top companies', 'Strong GitHub portfolio', '20+ mock interviews', 'Secure PPO/dream offer'], status: 'upcoming' },
];

export function StudentPlanning() {
  const { setView } = useApp();

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <PageHeader title="Subject & Career Planning" subtitle="Plan your Class 11–12 subjects and map them to your career goals"
        action={<Button onClick={() => setView('student-roadmap')} icon={<Icons.Map className="h-4 w-4" />}>View Roadmap</Button>} />

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Subject performance */}
        <div className="lg:col-span-2 space-y-6">
          <SectionCard title="Subject Performance" subtitle="Current scores and targets for Class 12" icon="BookOpen">
            <div className="space-y-4">
              {subjects.map((s) => {
                const Icon = (Icons as any)[s.icon];
                return (
                  <GlassCard key={s.name} className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-${s.color}-100 text-${s.color}-600 dark:bg-${s.color}-500/15 dark:text-${s.color}-400`}><Icon className="h-5 w-5" /></div>
                        <div><p className="font-display text-sm font-bold">{s.name}</p><p className="text-[11px] text-ink-400">{s.completed}/{s.chapters} chapters done</p></div>
                      </div>
                      <div className="text-right"><p className="font-display text-lg font-extrabold">{s.score}%</p><p className="text-[10px] text-ink-400">target: {s.target}%</p></div>
                    </div>
                    <div className="mt-3 grid grid-cols-2 gap-2">
                      <div><p className="mb-1 text-[10px] text-ink-400">Current</p><ProgressBar value={s.score} size="sm" color={s.color as any} /></div>
                      <div><p className="mb-1 text-[10px] text-ink-400">Target</p><ProgressBar value={s.target} size="sm" color="success" /></div>
                    </div>
                  </GlassCard>
                );
              })}
            </div>
          </SectionCard>

          <SectionCard title="Career Plan by Phase" subtitle="What to focus on and when" icon="CalendarDays">
            <div className="space-y-3">
              {careerPlan.map((p, i) => (
                <GlassCard key={p.phase} className={`p-4 ${p.status === 'current' ? 'ring-2 ring-brand-500/30' : ''}`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className={`flex h-8 w-8 items-center justify-center rounded-lg text-xs font-bold ${p.status === 'current' ? 'bg-gradient-to-br from-brand-500 to-accent-500 text-white' : 'bg-ink-100 text-ink-400 dark:bg-ink-800'}`}>{i + 1}</span>
                      <div><p className="font-display text-sm font-bold">{p.phase}</p><p className="text-[11px] text-ink-400">{p.focus}</p></div>
                    </div>
                    {p.status === 'current' && <Badge variant="brand">Now</Badge>}
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {p.tasks.map((t) => <Badge key={t} variant="neutral">{t}</Badge>)}
                  </div>
                </GlassCard>
              ))}
            </div>
          </SectionCard>
        </div>

        {/* AI insights */}
        <div className="space-y-4">
          <SectionCard title="AI Study Plan" icon="Sparkles" className="bg-gradient-brand-soft">
            <div className="flex gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-accent-500"><Icons.Sparkles className="h-5 w-5 text-white" /></div>
              <div>
                <p className="text-sm font-bold">Focus on Chemistry next</p>
                <p className="mt-1 text-xs text-ink-600 dark:text-ink-300">Your Chemistry score (78%) has the biggest gap to target (88%). Dedicating 2 extra hours/week here will maximize your overall percentage.</p>
                <Button size="sm" className="mt-3">Get Study Plan</Button>
              </div>
            </div>
          </SectionCard>

          <SectionCard title="Board Exam Countdown" icon="Clock">
            <div className="text-center">
              <p className="font-display text-4xl font-extrabold gradient-text-soft">8</p>
              <p className="text-xs text-ink-400">months remaining</p>
              <div className="mt-3"><ProgressBar value={62} showLabel label="Syllabus Completed" color="success" /></div>
            </div>
          </SectionCard>

          <SectionCard title="Subject-Career Map" icon="GitBranch">
            <div className="space-y-2 text-xs">
              {[{ sub: 'Computer Science', car: 'Software Engineering', str: 'Direct path' },
                { sub: 'Mathematics', car: 'Data Science, AI', str: 'Core requirement' },
                { sub: 'Physics', car: 'Engineering, Research', str: 'Foundation' },
                { sub: 'Chemistry', car: 'Chemical Eng, Pharma', str: 'Optional' }].map((m) => (
                <div key={m.sub} className="glass-soft rounded-lg p-2.5">
                  <p className="font-bold text-ink-800 dark:text-ink-100">{m.sub}</p>
                  <p className="text-ink-500">→ {m.car}</p>
                  <p className="text-[10px] text-brand-500">{m.str}</p>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
