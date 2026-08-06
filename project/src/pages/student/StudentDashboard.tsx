import { useApp } from '@/context/AppContext';
import { PageHeader, StatCard, SectionCard } from '@/components/ui/Layout';
import { GlassCard } from '@/components/ui/GlassCard';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { BarChart, RadarChart, DonutChart } from '@/components/ui/Charts';
import { goals, achievements, jobs, analyticsData, skillGaps, roadmap } from '@/data/mockData';
import * as Icons from 'lucide-react';

export function StudentDashboard() {
  const { user, setView } = useApp();
  if (!user) return null;
  const firstName = user.name.split(' ')[0];
  const activeGoals = goals.filter((g) => !g.done);
  const earnedAchievements = achievements.filter((a) => a.earned);
  const topJobs = [...jobs].sort((a, b) => b.matchPercent - a.matchPercent).slice(0, 3);
  const currentPhase = roadmap.find((p) => p.status === 'current');

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      {/* Greeting banner */}
      <GlassCard className="relative overflow-hidden bg-gradient-brand-soft p-6">
        <div className="bg-grid absolute inset-0 opacity-30" />
        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-white/60 px-3 py-1 text-xs font-semibold text-brand-700 dark:bg-white/10 dark:text-brand-300">
              <Icons.Sparkles className="h-3 w-3" /> AI Insight
            </div>
            <h2 className="font-display text-2xl font-extrabold text-ink-900 dark:text-white">Good morning, {firstName}!</h2>
            <p className="mt-1 max-w-md text-sm text-ink-600 dark:text-ink-300">
              You're <span className="font-bold text-brand-600 dark:text-brand-400">68% through</span> your career roadmap. Your top match is <span className="font-bold">Software Engineer (91%)</span>. Keep the streak going!
            </p>
          </div>
          <div className="flex gap-3">
            <Button onClick={() => setView('student-chatbot')} icon={<Icons.Sparkles className="h-4 w-4" />}>Ask AI Mentor</Button>
            <Button variant="ghost" onClick={() => setView('student-assessment')} icon={<Icons.Compass className="h-4 w-4" />}>Retake Assessment</Button>
          </div>
        </div>
      </GlassCard>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard icon="TrendingUp" label="Overall Progress" value="68%" trend="+8%" trendUp color="brand" delay={0} />
        <StatCard icon="Flame" label="Day Streak" value="7" trend="Best: 12" trendUp color="warning" delay={80} />
        <StatCard icon="Target" label="Goals Done" value="14/20" trend="70%" trendUp color="success" delay={160} />
        <StatCard icon="Briefcase" label="Job Matches" value="6" trend="3 new" trendUp color="accent" delay={240} />
      </div>

      {/* Main grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left col: charts */}
        <div className="space-y-6 lg:col-span-2">
          <SectionCard title="Weekly Activity" subtitle="Hours spent learning this week" icon="BarChart3"
            action={<Badge variant="brand">+12% vs last week</Badge>}>
            <BarChart data={analyticsData.weeklyActivity.map((d) => ({ label: d.day, value: d.value }))} />
          </SectionCard>

          <div className="grid gap-6 sm:grid-cols-2">
            <SectionCard title="Skill Profile" subtitle="Your current skill levels" icon="Gauge">
              <RadarChart data={analyticsData.skillRadar} size={200} />
            </SectionCard>
            <SectionCard title="Time Distribution" subtitle="How you spend learning time" icon="PieChart">
              <DonutChart data={analyticsData.categoryDistribution} size={150} />
            </SectionCard>
          </div>

          {/* Roadmap progress */}
          <SectionCard title="Career Roadmap" subtitle="Your journey to Software Engineer" icon="Map"
            action={<Button size="sm" variant="ghost" onClick={() => setView('student-roadmap')}>View Full</Button>}>
            <div className="space-y-3">
              {roadmap.slice(0, 4).map((phase, i) => (
                <div key={phase.id} className="flex items-center gap-3">
                  <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${phase.status === 'completed' ? 'bg-success-100 text-success-600 dark:bg-success-500/15 dark:text-success-400' : phase.status === 'current' ? 'bg-brand-100 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400' : 'bg-ink-100 text-ink-400 dark:bg-ink-800'}`}>
                    {phase.status === 'completed' ? <Icons.Check className="h-4 w-4" /> : <Icons.Circle className="h-4 w-4" />}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between">
                      <p className="truncate text-sm font-semibold text-ink-800 dark:text-ink-100">{phase.title}</p>
                      <span className="text-xs font-bold text-ink-500">{phase.progress}%</span>
                    </div>
                    <p className="text-[11px] text-ink-400">{phase.timeframe}</p>
                    <div className="mt-1.5"><ProgressBar value={phase.progress} size="sm" color={phase.status === 'completed' ? 'success' : 'brand'} animate /></div>
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        {/* Right col */}
        <div className="space-y-6">
          {/* Current focus */}
          <SectionCard title="Current Focus" subtitle="Your active phase" icon="Rocket">
            {currentPhase && (
              <div>
                <div className="mb-3 flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-accent-500 text-white shadow-glow">
                    <Icons.Rocket className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-display text-sm font-bold text-ink-900 dark:text-white">{currentPhase.title}</p>
                    <p className="text-[11px] text-ink-400">{currentPhase.timeframe}</p>
                  </div>
                </div>
                <ProgressBar value={currentPhase.progress} showLabel color="brand" />
                <div className="mt-3 space-y-1.5">
                  {currentPhase.tasks.filter((t) => !t.done).slice(0, 3).map((t) => (
                    <div key={t.id} className="flex items-center gap-2 text-xs text-ink-600 dark:text-ink-300">
                      <Icons.Circle className="h-3 w-3 text-ink-300" /> {t.text}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </SectionCard>

          {/* Active goals */}
          <SectionCard title="Today's Goals" subtitle={`${activeGoals.length} active`} icon="Target"
            action={<Button size="sm" variant="ghost" onClick={() => setView('student-goals')}>All Goals</Button>}>
            <div className="space-y-2.5">
              {activeGoals.slice(0, 4).map((g) => (
                <div key={g.id} className="glass-soft rounded-xl p-3">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold text-ink-800 dark:text-ink-100">{g.title}</p>
                    <Badge variant={g.priority === 'high' ? 'danger' : g.priority === 'medium' ? 'warning' : 'neutral'}>{g.priority}</Badge>
                  </div>
                  <div className="mt-2"><ProgressBar value={g.progress} size="sm" color={g.progress > 75 ? 'success' : 'brand'} /></div>
                </div>
              ))}
            </div>
          </SectionCard>

          {/* Top job matches */}
          <SectionCard title="Top Job Matches" subtitle="Based on your profile" icon="Briefcase"
            action={<Button size="sm" variant="ghost" onClick={() => setView('student-jobs')}>View All</Button>}>
            <div className="space-y-2.5">
              {topJobs.map((job) => (
                <button key={job.id} onClick={() => setView('student-jobs')} className="glass-soft w-full rounded-xl p-3 text-left transition hover:shadow-md">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-accent-500 text-xs font-bold text-white">{job.logo}</div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-bold text-ink-800 dark:text-ink-100">{job.title}</p>
                      <p className="text-[11px] text-ink-400">{job.company}</p>
                    </div>
                    <Badge matchPct={job.matchPercent}>{job.matchPercent}%</Badge>
                  </div>
                </button>
              ))}
            </div>
          </SectionCard>

          {/* Achievements */}
          <SectionCard title="Recent Achievements" subtitle={`${earnedAchievements.length} earned`} icon="Trophy"
            action={<Button size="sm" variant="ghost" onClick={() => setView('student-goals')}>All Badges</Button>}>
            <div className="grid grid-cols-4 gap-2">
              {achievements.slice(0, 8).map((a) => {
                const Icon = (Icons as any)[a.icon] || Icons.Award;
                return (
                  <div key={a.id} className={`flex aspect-square items-center justify-center rounded-xl ${a.earned ? 'bg-gradient-brand-soft text-brand-600 dark:text-brand-400' : 'bg-ink-100/50 text-ink-300 dark:bg-ink-800/40 dark:text-ink-600'}`} title={a.title}>
                    <Icon className="h-5 w-5" />
                  </div>
                );
              })}
            </div>
          </SectionCard>
        </div>
      </div>

      {/* Skill gaps preview */}
      <SectionCard title="Skill Gap Analysis" subtitle="Top gaps to close for your target career" icon="Gauge"
        action={<Button size="sm" variant="ghost" onClick={() => setView('student-skills')}>Full Analysis</Button>}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillGaps.slice(0, 3).map((sg) => (
            <div key={sg.skill} className="glass-soft rounded-2xl p-4">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold text-ink-800 dark:text-ink-100">{sg.skill}</p>
                <Badge variant={sg.gap > 40 ? 'danger' : sg.gap > 20 ? 'warning' : 'success'}>{sg.gap}% gap</Badge>
              </div>
              <div className="mt-2 flex items-center gap-2 text-[10px] text-ink-400">
                <span>Current: {sg.current}%</span>
                <Icons.ArrowRight className="h-3 w-3" />
                <span>Target: {sg.required}%</span>
              </div>
              <div className="mt-2"><ProgressBar value={sg.current} size="sm" color={sg.gap > 40 ? 'danger' : 'warning'} /></div>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
