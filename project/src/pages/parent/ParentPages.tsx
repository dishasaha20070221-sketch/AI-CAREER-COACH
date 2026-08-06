import { useApp } from '@/context/AppContext';
import { PageHeader, StatCard, SectionCard } from '@/components/ui/Layout';
import { GlassCard } from '@/components/ui/GlassCard';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { BarChart, LineChart } from '@/components/ui/Charts';
import { parentData, roadmap, goals, achievements, analyticsData } from '@/data/mockData';
import * as Icons from 'lucide-react';

export function ParentDashboard() {
  const { setView } = useApp();
  const { child } = parentData;

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <PageHeader title="Parent Overview" subtitle={`Monitoring ${child.name}'s career journey`}
        action={<Button variant="ghost" icon={<Icons.Download className="h-4 w-4" />}>Download Report</Button>} />

      {/* Child card */}
      <GlassCard className="relative overflow-hidden bg-gradient-brand-soft p-6">
        <div className="bg-grid absolute inset-0 opacity-30" />
        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-accent-500 text-xl font-bold text-white shadow-glow">{child.avatar}</div>
            <div>
              <h2 className="font-display text-xl font-extrabold text-ink-900 dark:text-white">{child.name}</h2>
              <p className="text-sm text-ink-500 dark:text-ink-400">{child.classLevel} · {child.stream}</p>
              <p className="text-xs text-brand-600 dark:text-brand-400">Target: {child.targetCareer}</p>
            </div>
          </div>
          <div className="text-center">
            <p className="font-display text-4xl font-extrabold gradient-text-soft">{child.overallProgress}%</p>
            <p className="text-xs text-ink-400">Overall Progress</p>
          </div>
        </div>
      </GlassCard>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard icon="Flame" label="Day Streak" value={child.streak} color="warning" delay={0} />
        <StatCard icon="Target" label="Goals Completed" value={`${child.goalsCompleted}/${child.goalsTotal}`} color="success" delay={80} />
        <StatCard icon="Compass" label="Assessments" value={child.assessmentsDone} color="brand" delay={160} />
        <StatCard icon="Trophy" label="Class Rank" value={`#${child.rank}`} color="accent" delay={240} />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <SectionCard title="Weekly Activity" subtitle="Hours spent learning" icon="BarChart3">
            <BarChart data={parentData.weeklyActivity.map((d) => ({ label: d.day, value: d.value }))} />
          </SectionCard>

          <SectionCard title="Career Roadmap" subtitle="Progress through career phases" icon="Map"
            action={<Button size="sm" variant="ghost" onClick={() => setView('parent-roadmap')}>View Full</Button>}>
            <div className="space-y-3">
              {roadmap.slice(0, 4).map((phase) => (
                <div key={phase.id} className="flex items-center gap-3">
                  <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${phase.status === 'completed' ? 'bg-success-100 text-success-600 dark:bg-success-500/15 dark:text-success-400' : phase.status === 'current' ? 'bg-brand-100 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400' : 'bg-ink-100 text-ink-400 dark:bg-ink-800'}`}>
                    {phase.status === 'completed' ? <Icons.Check className="h-4 w-4" /> : <Icons.Circle className="h-4 w-4" />}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between"><p className="truncate text-sm font-semibold">{phase.title}</p><span className="text-xs font-bold text-ink-500">{phase.progress}%</span></div>
                    <p className="text-[11px] text-ink-400">{phase.timeframe}</p>
                    <div className="mt-1.5"><ProgressBar value={phase.progress} size="sm" color={phase.status === 'completed' ? 'success' : 'brand'} /></div>
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Recent Goals" icon="Target"
            action={<Button size="sm" variant="ghost" onClick={() => setView('parent-goals')}>All Goals</Button>}>
            <div className="space-y-2.5">
              {goals.slice(0, 4).map((g) => (
                <div key={g.id} className="glass-soft rounded-xl p-3">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold">{g.title}</p>
                    <Badge variant={g.done ? 'success' : 'warning'}>{g.done ? 'Done' : `${g.progress}%`}</Badge>
                  </div>
                  {!g.done && <div className="mt-2"><ProgressBar value={g.progress} size="sm" /></div>}
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        <div className="space-y-6">
          <SectionCard title="Achievements" icon="Trophy">
            <div className="space-y-2">
              {parentData.recentAchievements.map((a) => {
                const Icon = (Icons as any)[a.icon];
                return (
                  <div key={a.title} className="glass-soft flex items-center gap-3 rounded-xl p-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-brand-soft"><Icon className="h-4 w-4 text-brand-600 dark:text-brand-400" /></div>
                    <div className="flex-1"><p className="text-xs font-bold">{a.title}</p><p className="text-[10px] text-ink-400">{a.date}</p></div>
                  </div>
                );
              })}
            </div>
          </SectionCard>

          <SectionCard title="AI Insight" icon="Sparkles" className="bg-gradient-brand-soft">
            <div className="flex gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-accent-500"><Icons.Sparkles className="h-5 w-5 text-white" /></div>
              <div>
                <p className="text-sm font-bold">Aarav is doing great!</p>
                <p className="mt-1 text-xs text-ink-600 dark:text-ink-300">He's ahead of schedule on his roadmap and has a 7-day learning streak. His top career match is Software Engineer at 91%.</p>
              </div>
            </div>
          </SectionCard>

          <SectionCard title="Progress Trend" icon="TrendingUp">
            <LineChart data={analyticsData.progressTrend.map((d) => ({ label: d.month, value: d.value }))} color="#10b981" height={120} />
          </SectionCard>
        </div>
      </div>
    </div>
  );
}

export function ParentProgress() {
  const { child } = parentData;
  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <PageHeader title="Progress Tracking" subtitle={`Detailed progress for ${child.name}`} />
      <SectionCard title="Subject-wise Progress" icon="BookOpen">
        <div className="space-y-4">
          {[{ n: 'Physics', v: 82, t: 90 }, { n: 'Chemistry', v: 78, t: 88 }, { n: 'Mathematics', v: 88, t: 95 }, { n: 'Computer Science', v: 91, t: 95 }, { n: 'English', v: 85, t: 88 }].map((s) => (
            <div key={s.n}>
              <div className="flex justify-between text-xs"><span className="font-semibold">{s.n}</span><span className="font-bold">{s.v}% → {s.t}%</span></div>
              <div className="mt-1.5"><ProgressBar value={s.v} size="sm" color="brand" /></div>
            </div>
          ))}
        </div>
      </SectionCard>
      <div className="grid gap-6 lg:grid-cols-2">
        <SectionCard title="Skill Development" icon="Gauge">
          <div className="space-y-3">
            {[{ n: 'DSA', v: 55 }, { n: 'Python', v: 70 }, { n: 'System Design', v: 20 }, { n: 'ML', v: 40 }].map((s) => (
              <div key={s.n}><div className="flex justify-between text-xs"><span>{s.n}</span><span className="font-bold">{s.v}%</span></div><div className="mt-1.5"><ProgressBar value={s.v} size="sm" color={s.v > 60 ? 'success' : 'warning'} /></div></div>
            ))}
          </div>
        </SectionCard>
        <SectionCard title="Monthly Activity" icon="CalendarDays">
          <BarChart data={parentData.weeklyActivity.map((d) => ({ label: d.day, value: d.value }))} height={140} />
        </SectionCard>
      </div>
    </div>
  );
}

export function ParentRoadmap() {
  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <PageHeader title="Career Roadmap" subtitle="Your child's journey to their dream career" />
      <div className="relative">
        <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-brand-500 to-ink-200" />
        <div className="space-y-4">
          {roadmap.map((phase, i) => (
            <div key={phase.id} className="relative animate-fade-in" style={{ animationDelay: `${i * 80}ms` }}>
              <div className={`absolute left-0 flex h-12 w-12 items-center justify-center rounded-2xl ${phase.status === 'completed' ? 'bg-success-500 text-white' : phase.status === 'current' ? 'bg-gradient-to-br from-brand-500 to-accent-500 text-white' : 'bg-ink-200 text-ink-400 dark:bg-ink-800'}`}>
                {phase.status === 'completed' ? <Icons.Check className="h-6 w-6" /> : <Icons.Circle className="h-6 w-6" />}
              </div>
              <GlassCard className="ml-20 p-5">
                <div className="flex justify-between"><h3 className="font-display text-base font-bold">{phase.title}</h3><Badge variant={phase.status === 'completed' ? 'success' : phase.status === 'current' ? 'brand' : 'neutral'}>{phase.status}</Badge></div>
                <p className="text-xs text-ink-400">{phase.timeframe}</p>
                <div className="mt-3"><ProgressBar value={phase.progress} showLabel size="sm" color={phase.status === 'completed' ? 'success' : 'brand'} /></div>
                <div className="mt-3 space-y-1.5">
                  {phase.tasks.map((t) => <div key={t.id} className="flex items-center gap-2 text-xs"><span className={t.done ? 'text-success-500' : 'text-ink-300'}>{t.done ? '✓' : '○'}</span><span className={t.done ? 'text-ink-400 line-through' : 'text-ink-700 dark:text-ink-200'}>{t.text}</span></div>)}
                </div>
              </GlassCard>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ParentGoals() {
  const { child } = parentData;
  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <PageHeader title="Goals & Reports" subtitle={`Goals and downloadable reports for ${child.name}`} />
      <div className="grid gap-6 lg:grid-cols-2">
        <SectionCard title="Goal Progress" icon="Target">
          <div className="space-y-3">
            {goals.map((g) => (
              <div key={g.id} className="glass-soft rounded-xl p-3">
                <div className="flex justify-between"><p className="text-sm font-semibold">{g.title}</p><Badge variant={g.done ? 'success' : 'warning'}>{g.done ? 'Done' : `${g.progress}%`}</Badge></div>
                <div className="mt-2"><ProgressBar value={g.progress} size="sm" color={g.done ? 'success' : 'brand'} /></div>
              </div>
            ))}
          </div>
        </SectionCard>
        <SectionCard title="Available Reports" icon="FileBarChart">
          <div className="space-y-2">
            {['Career Assessment Report', 'Skill Gap Analysis', 'Monthly Progress Report', 'Mock Interview Summary', 'Career Roadmap Report'].map((r) => (
              <div key={r} className="glass-soft flex items-center justify-between rounded-xl p-3">
                <div className="flex items-center gap-2"><Icons.FileText className="h-4 w-4 text-brand-500" /><span className="text-sm font-semibold">{r}</span></div>
                <Button size="sm" variant="soft" icon={<Icons.Download className="h-3.5 w-3.5" />}>PDF</Button>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}

export function ParentRecommendations() {
  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <PageHeader title="Recommendations" subtitle="AI suggestions to support your child's career journey" />
      <SectionCard title="AI Recommendations" icon="Sparkles" className="bg-gradient-brand-soft">
        <div className="space-y-3">
          {[
            { t: 'Encourage more System Design practice', d: 'Aarav\'s System Design skill is at 20% vs 75% required. Consider enrolling him in a focused course.', icon: 'Gauge', action: 'View Resources' },
            { t: 'Scholarship opportunity', d: 'The Tata STEM Scholarship (₹2L/year) matches Aarav at 88%. Deadline is Feb 28.', icon: 'Award', action: 'View Scholarship' },
            { t: 'Mock interview practice', d: 'Aarav has completed 2 of 5 recommended mock interviews. More practice will boost confidence.', icon: 'Mic', action: 'Start Interview' },
            { t: 'Project building', d: 'Building 2 more personal projects will strengthen his resume for internship applications.', icon: 'Code2', action: 'Get Ideas' },
          ].map((rec, i) => {
            const Icon = (Icons as any)[rec.icon];
            return (
              <div key={i} className="glass-soft rounded-xl p-4">
                <div className="flex gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-accent-500"><Icon className="h-5 w-5 text-white" /></div>
                  <div className="flex-1">
                    <p className="text-sm font-bold">{rec.t}</p>
                    <p className="mt-1 text-xs text-ink-600 dark:text-ink-300">{rec.d}</p>
                    <Button size="sm" variant="soft" className="mt-2">{rec.action}</Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </SectionCard>
    </div>
  );
}

export function ParentAchievements() {
  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <PageHeader title="Achievements" subtitle="Badges and milestones earned" />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {achievements.map((a) => {
          const Icon = (Icons as any)[a.icon] || Icons.Award;
          return (
            <GlassCard key={a.id} className={`p-5 text-center ${a.earned ? '' : 'opacity-50'}`}>
              <div className={`mx-auto flex h-16 w-16 items-center justify-center rounded-2xl ${a.earned ? 'bg-gradient-to-br from-brand-500 to-accent-500 text-white shadow-glow' : 'bg-ink-100 text-ink-400 dark:bg-ink-800'}`}><Icon className="h-8 w-8" /></div>
              <p className="mt-3 font-display text-sm font-bold">{a.title}</p>
              <p className="mt-1 text-xs text-ink-500">{a.description}</p>
              {a.date && <p className="mt-2 text-[10px] text-ink-400">Earned: {a.date}</p>}
            </GlassCard>
          );
        })}
      </div>
    </div>
  );
}
