import { useState } from 'react';
import { PageHeader, SectionCard } from '@/components/ui/Layout';
import { GlassCard } from '@/components/ui/GlassCard';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { goals as initialGoals, achievements } from '@/data/mockData';
import * as Icons from 'lucide-react';
import type { Goal } from '@/types';

const rarityColor: Record<string, string> = {
  common: 'from-ink-400 to-ink-500',
  rare: 'from-brand-500 to-accent-500',
  epic: 'from-accent-500 to-success-500',
  legendary: 'from-warning-500 to-danger-500',
};

const priorityColor: Record<string, 'danger' | 'warning' | 'neutral'> = { high: 'danger', medium: 'warning', low: 'neutral' };

export function StudentGoals() {
  const [goals, setGoals] = useState<Goal[]>(initialGoals);
  const [showAdd, setShowAdd] = useState(false);
  const [newGoal, setNewGoal] = useState({ title: '', category: 'DSA', priority: 'medium' as Goal['priority'] });

  const toggleGoal = (id: string) => setGoals(goals.map((g) => g.id === id ? { ...g, done: !g.done, progress: g.done ? g.progress : 100 } : g));
  const addGoal = () => { if (!newGoal.title.trim()) return; setGoals([...goals, { ...newGoal, id: `g${Date.now()}`, progress: 0, dueDate: '2026-08-15', done: false }]); setNewGoal({ title: '', category: 'DSA', priority: 'medium' }); setShowAdd(false); };

  const completed = goals.filter((g) => g.done).length;
  const avgProgress = Math.round(goals.reduce((s, g) => s + g.progress, 0) / goals.length);
  const earned = achievements.filter((a) => a.earned).length;

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <PageHeader title="Goals & Gamification" subtitle="Daily goals, streaks, badges, and achievements"
        action={<Button onClick={() => setShowAdd(true)} icon={<Icons.Plus className="h-4 w-4" />}>New Goal</Button>} />

      {/* Gamification stats */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[{ icon: 'Flame', l: 'Day Streak', v: '7', c: 'warning', sub: 'Best: 12 days' },
          { icon: 'Target', l: 'Goals Done', v: `${completed}/${goals.length}`, c: 'success', sub: `${Math.round((completed / goals.length) * 100)}% complete` },
          { icon: 'TrendingUp', l: 'Avg Progress', v: `${avgProgress}%`, c: 'brand', sub: 'Across all goals' },
          { icon: 'Trophy', l: 'Badges Earned', v: `${earned}/${achievements.length}`, c: 'accent', sub: '2 legendary to unlock' }].map((s) => {
          const Icon = (Icons as any)[s.icon];
          return (
            <GlassCard key={s.l} className="animate-fade-in p-5">
              <div className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-${s.c}-500 to-${s.c}-600 text-white shadow-lg`}><Icon className="h-5 w-5" /></div>
              <p className="mt-3 font-display text-2xl font-extrabold text-ink-900 dark:text-white">{s.v}</p>
              <p className="text-xs text-ink-400">{s.l}</p>
              <p className="mt-1 text-[10px] text-ink-400">{s.sub}</p>
            </GlassCard>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Goals */}
        <div className="lg:col-span-2 space-y-4">
          <SectionCard title="My Goals" subtitle={`${goals.length} total · ${completed} completed`} icon="Target">
            <div className="space-y-3">
              {goals.map((g) => (
                <div key={g.id} className={`glass-soft rounded-2xl p-4 transition ${g.done ? 'opacity-60' : ''}`}>
                  <div className="flex items-center gap-3">
                    <button onClick={() => toggleGoal(g.id)} className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border-2 transition ${g.done ? 'border-success-500 bg-success-500 text-white' : 'border-ink-300 dark:border-ink-600 hover:border-brand-500'}`}>
                      {g.done && <Icons.Check className="h-3.5 w-3.5" />}
                    </button>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className={`text-sm font-bold ${g.done ? 'text-ink-400 line-through' : 'text-ink-800 dark:text-ink-100'}`}>{g.title}</p>
                        <Badge variant={priorityColor[g.priority]}>{g.priority}</Badge>
                      </div>
                      <div className="mt-1.5 flex items-center gap-3 text-[11px] text-ink-400">
                        <Badge variant="neutral">{g.category}</Badge>
                        <span className="flex items-center gap-1"><Icons.Calendar className="h-3 w-3" />Due {g.dueDate}</span>
                      </div>
                      {!g.done && <div className="mt-2"><ProgressBar value={g.progress} size="sm" color={g.progress > 75 ? 'success' : 'brand'} /></div>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        {/* Achievements */}
        <div className="space-y-4">
          <SectionCard title="Achievements" subtitle={`${earned} of ${achievements.length} unlocked`} icon="Trophy">
            <div className="grid grid-cols-4 gap-2">
              {achievements.map((a) => {
                const Icon = (Icons as any)[a.icon] || Icons.Award;
                return (
                  <div key={a.id} className="group relative">
                    <div className={`flex aspect-square items-center justify-center rounded-xl transition ${a.earned ? `bg-gradient-to-br ${rarityColor[a.rarity]} text-white shadow-lg` : 'bg-ink-100/50 text-ink-300 dark:bg-ink-800/40 dark:text-ink-600'}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="pointer-events-none absolute -top-2 left-1/2 z-20 -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-lg bg-ink-900 px-2 py-1 text-[10px] font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100 dark:bg-ink-700">
                      {a.title}
                    </div>
                  </div>
                );
              })}
            </div>
          </SectionCard>

          <SectionCard title="Level Progress" icon="Star">
            <div className="text-center">
              <p className="font-display text-3xl font-extrabold gradient-text-soft">Level 8</p>
              <p className="text-xs text-ink-400">Career Explorer</p>
              <div className="mt-3"><ProgressBar value={68} showLabel label="XP to Level 9" color="warning" /></div>
              <p className="mt-2 text-[11px] text-ink-400">680 / 1000 XP</p>
            </div>
          </SectionCard>

          <SectionCard title="Weekly Streak" icon="Flame">
            <div className="flex justify-between gap-2">
              {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
                <div key={i} className="flex flex-col items-center gap-1.5">
                  <div className={`flex h-9 w-9 items-center justify-center rounded-xl ${i < 7 ? 'bg-gradient-to-br from-warning-500 to-danger-500 text-white shadow-lg' : 'bg-ink-100 text-ink-400 dark:bg-ink-800'}`}>
                    {i < 7 ? <Icons.Flame className="h-4 w-4" /> : d}
                  </div>
                  <span className="text-[10px] text-ink-400">{d}</span>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>
      </div>

      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Create New Goal" size="sm"
        footer={<div className="flex gap-2"><Button variant="ghost" onClick={() => setShowAdd(false)}>Cancel</Button><Button onClick={addGoal} icon={<Icons.Plus className="h-4 w-4" />}>Add Goal</Button></div>}>
        <div className="space-y-4">
          <div><label className="mb-1.5 block text-xs font-semibold">Goal Title</label><input className="input-field" placeholder="e.g. Complete 10 LeetCode problems" value={newGoal.title} onChange={(e) => setNewGoal({ ...newGoal, title: e.target.value })} /></div>
          <div><label className="mb-1.5 block text-xs font-semibold">Category</label><select className="input-field" value={newGoal.category} onChange={(e) => setNewGoal({ ...newGoal, category: e.target.value })}><option>DSA</option><option>ML</option><option>Project</option><option>Career</option><option>Jobs</option><option>System Design</option></select></div>
          <div><label className="mb-1.5 block text-xs font-semibold">Priority</label><div className="flex gap-2">{(['high', 'medium', 'low'] as const).map((p) => <button key={p} onClick={() => setNewGoal({ ...newGoal, priority: p })} className={`chip flex-1 justify-center ${newGoal.priority === p ? 'bg-gradient-to-r from-brand-500 to-accent-500 text-white' : 'bg-ink-100 text-ink-600 dark:bg-ink-800'}`}>{p}</button>)}</div></div>
        </div>
      </Modal>
    </div>
  );
}
