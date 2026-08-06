import { useApp } from '@/context/AppContext';
import { PageHeader, SectionCard } from '@/components/ui/Layout';
import { GlassCard } from '@/components/ui/GlassCard';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { timelineEvents } from '@/data/mockData';
import * as Icons from 'lucide-react';

export function StudentTimeline() {
  const { setView } = useApp();

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <PageHeader title="Career Timeline" subtitle="Your journey from Class 10 to your dream career — past, present, and future"
        action={<Button onClick={() => setView('student-simulator')} icon={<Icons.Wand2 className="h-4 w-4" />}>What-If Simulator</Button>} />

      <GlassCard className="bg-gradient-brand-soft p-5">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div><p className="font-display text-2xl font-extrabold text-success-600">3</p><p className="text-xs text-ink-400">Completed</p></div>
          <div><p className="font-display text-2xl font-extrabold text-brand-600 dark:text-brand-400">1</p><p className="text-xs text-ink-400">In Progress</p></div>
          <div><p className="font-display text-2xl font-extrabold text-ink-400">3</p><p className="text-xs text-ink-400">Upcoming</p></div>
        </div>
      </GlassCard>

      <div className="relative">
        <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-success-500 via-brand-500 to-ink-200 dark:to-ink-800" />
        <div className="space-y-6">
          {timelineEvents.map((event, i) => {
            const Icon = (Icons as any)[event.icon];
            return (
              <div key={event.id} className="relative animate-fade-in" style={{ animationDelay: `${i * 100}ms` }}>
                <div className={`absolute left-0 flex h-12 w-12 items-center justify-center rounded-2xl shadow-lg ${
                  event.status === 'completed' ? 'bg-success-500 text-white' :
                  event.status === 'current' ? 'bg-gradient-to-br from-brand-500 to-accent-500 text-white shadow-glow' :
                  'bg-ink-200 text-ink-400 dark:bg-ink-800'
                }`}>
                  <Icon className="h-6 w-6" />
                </div>
                <GlassCard className="ml-20 p-5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-display text-base font-bold text-ink-900 dark:text-white">{event.title}</h3>
                        <Badge variant={event.status === 'completed' ? 'success' : event.status === 'current' ? 'brand' : 'neutral'}>
                          {event.status === 'completed' ? 'Done' : event.status === 'current' ? 'Now' : 'Future'}
                        </Badge>
                      </div>
                      <p className="mt-0.5 text-xs font-bold text-brand-600 dark:text-brand-400">{event.year}</p>
                    </div>
                    <Badge variant="neutral">{event.category}</Badge>
                  </div>
                  <p className="mt-2 text-sm text-ink-600 dark:text-ink-300">{event.description}</p>
                </GlassCard>
              </div>
            );
          })}
        </div>
      </div>

      <SectionCard title="AI Timeline Insight" icon="Sparkles" className="bg-gradient-brand-soft">
        <div className="flex gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-accent-500"><Icons.Sparkles className="h-5 w-5 text-white" /></div>
          <div>
            <p className="text-sm font-bold">You're on track for your 2030 goal</p>
            <p className="mt-1 text-xs text-ink-600 dark:text-ink-300">At your current pace (68% roadmap progress), you're projected to land your first software engineering job by mid-2030 — 6 months ahead of the average. Maintaining your 7-day streak is key to staying on track.</p>
          </div>
        </div>
      </SectionCard>
    </div>
  );
}
