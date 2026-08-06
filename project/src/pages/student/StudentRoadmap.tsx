import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { PageHeader, SectionCard } from '@/components/ui/Layout';
import { GlassCard } from '@/components/ui/GlassCard';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { roadmap } from '@/data/mockData';
import * as Icons from 'lucide-react';

export function StudentRoadmap() {
  const { setView } = useApp();
  const [tasks, setTasks] = useState(() =>
    roadmap.reduce((acc, phase) => {
      phase.tasks.forEach((t) => { acc[t.id] = t.done; });
      return acc;
    }, {} as Record<string, boolean>)
  );

  const toggle = (id: string) => setTasks({ ...tasks, [id]: !tasks[id] });

  const overall = Math.round(roadmap.reduce((s, p) => s + p.progress, 0) / roadmap.length);

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <PageHeader title="AI Career Roadmap" subtitle="Your personalized step-by-step journey to Software Engineer"
        action={<Button onClick={() => setView('student-chatbot')} icon={<Icons.Sparkles className="h-4 w-4" />}>Ask AI to Update</Button>} />

      <GlassCard className="relative overflow-hidden bg-gradient-brand-soft p-6">
        <div className="bg-grid absolute inset-0 opacity-30" />
        <div className="relative grid gap-4 sm:grid-cols-4">
          <div>
            <p className="text-xs text-ink-400">Target Career</p>
            <p className="font-display text-lg font-bold text-ink-900 dark:text-white">Software Engineer</p>
          </div>
          <div>
            <p className="text-xs text-ink-400">Overall Progress</p>
            <p className="font-display text-lg font-bold gradient-text-soft">{overall}%</p>
          </div>
          <div>
            <p className="text-xs text-ink-400">Phases</p>
            <p className="font-display text-lg font-bold text-ink-900 dark:text-white">{roadmap.length}</p>
          </div>
          <div>
            <p className="text-xs text-ink-400">Current Phase</p>
            <p className="font-display text-lg font-bold text-brand-600 dark:text-brand-400">Phase 2</p>
          </div>
        </div>
        <div className="relative mt-4"><ProgressBar value={overall} size="lg" showLabel color="brand" /></div>
      </GlassCard>

      {/* Timeline */}
      <div className="relative">
        <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-brand-500 via-accent-500 to-ink-200 dark:to-ink-800" />
        <div className="space-y-6">
          {roadmap.map((phase, i) => {
            const Icon = (Icons as any)[phase.icon];
            return (
              <div key={phase.id} className="relative animate-fade-in" style={{ animationDelay: `${i * 100}ms` }}>
                <div className={`absolute left-0 flex h-12 w-12 items-center justify-center rounded-2xl shadow-lg ${
                  phase.status === 'completed' ? 'bg-success-500 text-white' :
                  phase.status === 'current' ? 'bg-gradient-to-br from-brand-500 to-accent-500 text-white shadow-glow' :
                  'bg-ink-200 text-ink-400 dark:bg-ink-800'
                }`}>
                  {phase.status === 'completed' ? <Icons.Check className="h-6 w-6" /> : <Icon className="h-6 w-6" />}
                </div>
                <GlassCard className="ml-18 ml-20 p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="font-display text-base font-bold text-ink-900 dark:text-white">{phase.title}</h3>
                      <p className="text-xs text-ink-400">{phase.timeframe}</p>
                    </div>
                    <Badge variant={phase.status === 'completed' ? 'success' : phase.status === 'current' ? 'brand' : 'neutral'}>
                      {phase.status === 'completed' ? 'Completed' : phase.status === 'current' ? 'In Progress' : 'Upcoming'}
                    </Badge>
                  </div>
                  <div className="mt-3"><ProgressBar value={phase.progress} showLabel size="sm" color={phase.status === 'completed' ? 'success' : 'brand'} /></div>
                  <div className="mt-3 space-y-1.5">
                    {phase.tasks.map((task) => (
                      <button key={task.id} onClick={() => toggle(task.id)} disabled={phase.status === 'upcoming'}
                        className="flex w-full items-center gap-2.5 rounded-lg p-1.5 text-left transition hover:bg-ink-50 disabled:cursor-not-allowed dark:hover:bg-ink-800/40">
                        <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 ${tasks[task.id] ? 'border-success-500 bg-success-500 text-white' : 'border-ink-300 dark:border-ink-600'}`}>
                          {tasks[task.id] && <Icons.Check className="h-3 w-3" />}
                        </span>
                        <span className={`text-sm ${tasks[task.id] ? 'text-ink-400 line-through' : 'text-ink-700 dark:text-ink-200'}`}>{task.text}</span>
                      </button>
                    ))}
                  </div>
                </GlassCard>
              </div>
            );
          })}
        </div>
      </div>

      <SectionCard title="AI Insight" icon="Sparkles" className="bg-gradient-brand-soft">
        <div className="flex gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-accent-500">
            <Icons.Sparkles className="h-5 w-5 text-white" />
          </div>
          <div>
            <p className="text-sm font-bold text-ink-800 dark:text-ink-100">You're ahead of schedule on Phase 1</p>
            <p className="mt-1 text-xs text-ink-600 dark:text-ink-300">Your Python and DSA foundations are strong. To accelerate Phase 2, I recommend focusing on your 2 personal projects next — they'll also strengthen your resume. Want me to suggest project ideas?</p>
            <Button size="sm" className="mt-3" onClick={() => setView('student-chatbot')}>Yes, suggest projects</Button>
          </div>
        </div>
      </SectionCard>
    </div>
  );
}
