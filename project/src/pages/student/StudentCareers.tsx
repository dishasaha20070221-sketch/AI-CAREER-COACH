import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { PageHeader, SectionCard } from '@/components/ui/Layout';
import { GlassCard } from '@/components/ui/GlassCard';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { careers } from '@/data/mockData';
import * as Icons from 'lucide-react';
import type { Career } from '@/types';

const categories = ['All', 'Technology', 'Design', 'Finance', 'Business'];
const demandColor: Record<string, string> = { 'Very High': 'success', 'High': 'brand', 'Medium': 'warning', 'Growing': 'accent' };

export function StudentCareers() {
  const { setView, isSaved, toggleSave, logActivity } = useApp();
  const [category, setCategory] = useState('All');
  const [selected, setSelected] = useState<Career | null>(null);
  const [search, setSearch] = useState('');

  const filtered = careers.filter((c) =>
    (category === 'All' || c.category === category) &&
    c.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <PageHeader title="Career Explorer" subtitle="Explore careers with salaries, demand, required skills, and future scope"
        action={<div className="relative">
          <Icons.Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
          <input className="input-field w-56 pl-10" placeholder="Search careers..." value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>} />

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        {categories.map((c) => (
          <button key={c} onClick={() => setCategory(c)}
            className={`chip ${category === c ? 'bg-gradient-to-r from-brand-500 to-accent-500 text-white' : 'bg-ink-100 text-ink-600 dark:bg-ink-800 dark:text-ink-300'}`}>
            {c}
          </button>
        ))}
      </div>

      {/* Career cards */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((career, i) => {
          const Icon = (Icons as any)[career.icon];
          return (
            <GlassCard key={career.id} hover className="animate-fade-in" >
              <div onClick={() => setSelected(career)} style={{ animationDelay: `${i * 60}ms` }}>
                <div className="flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-accent-500 text-white shadow-lg">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={(e) => { e.stopPropagation(); toggleSave({ type: 'career', refId: career.id, title: career.title, subtitle: `${career.category} · ${career.avgSalary}` }); logActivity({ type: 'resource', title: isSaved('career', career.id) ? 'Removed saved career' : 'Saved career', description: career.title, icon: 'Bookmark' }); }} className={`rounded-lg p-1.5 transition ${isSaved('career', career.id) ? 'text-brand-500' : 'text-ink-300 hover:text-brand-500'}`} title="Save">
                      <Icons.Bookmark className="h-4 w-4" fill={isSaved('career', career.id) ? 'currentColor' : 'none'} />
                    </button>
                    <Badge matchPct={career.matchPercent}>{career.matchPercent}% match</Badge>
                  </div>
                </div>
                <h3 className="mt-3 font-display text-base font-bold text-ink-900 dark:text-white">{career.title}</h3>
                <p className="text-xs text-ink-400">{career.category}</p>
                <p className="mt-2 line-clamp-2 text-xs text-ink-500 dark:text-ink-400">{career.description}</p>
                <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                  <div className="glass-soft rounded-lg p-2">
                    <p className="text-[10px] text-ink-400">Avg Salary</p>
                    <p className="font-bold text-ink-800 dark:text-ink-100">{career.avgSalary}</p>
                  </div>
                  <div className="glass-soft rounded-lg p-2">
                    <p className="text-[10px] text-ink-400">Demand</p>
                    <p className="font-bold text-ink-800 dark:text-ink-100">{career.demand}</p>
                  </div>
                </div>
                <div className="mt-3">
                  <div className="mb-1 flex justify-between text-[10px] text-ink-400"><span>Future Scope</span><span>{career.futureScope}</span></div>
                  <ProgressBar value={career.demandPercent} size="sm" color="success" />
                </div>
                <div className="mt-3 flex flex-wrap gap-1">
                  {career.requiredSkills.slice(0, 3).map((s) => <Badge key={s} variant="neutral">{s}</Badge>)}
                </div>
              </div>
            </GlassCard>
          );
        })}
      </div>

      {/* Detail modal */}
      <Modal open={!!selected} onClose={() => setSelected(null)} title={selected?.title} subtitle={selected?.category} size="lg"
        footer={<div className="flex gap-2">
          <Button onClick={() => { setSelected(null); setView('student-roadmap'); }} icon={<Icons.Map className="h-4 w-4" />}>Add to Roadmap</Button>
          <Button variant="ghost" onClick={() => setView('student-skills')} icon={<Icons.Gauge className="h-4 w-4" />}>Skill Analysis</Button>
          {selected && <Button variant="ghost" onClick={() => toggleSave({ type: 'career', refId: selected.id, title: selected.title, subtitle: `${selected.category} · ${selected.avgSalary}` })} icon={<Icons.Bookmark className="h-4 w-4" fill={isSaved('career', selected.id) ? 'currentColor' : 'none'} />}>{isSaved('career', selected.id) ? 'Saved' : 'Save'}</Button>}
        </div>}
      >
        {selected && (
          <div className="space-y-5">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[{ l: 'Avg Salary', v: selected.avgSalary, i: 'Wallet' }, { l: 'Demand', v: selected.demand, i: 'TrendingUp' }, { l: 'Growth', v: `+${selected.growth}%/yr`, i: 'Rocket' }, { l: 'Openings', v: selected.openings, i: 'Briefcase' }].map((s) => {
                const Icon = (Icons as any)[s.i];
                return (
                  <div key={s.l} className="glass-soft rounded-xl p-3">
                    <Icon className="h-4 w-4 text-brand-500" />
                    <p className="mt-1.5 text-sm font-bold text-ink-900 dark:text-white">{s.v}</p>
                    <p className="text-[10px] text-ink-400">{s.l}</p>
                  </div>
                );
              })}
            </div>
            <div>
              <h4 className="mb-2 font-display text-sm font-bold text-ink-900 dark:text-white">Overview</h4>
              <p className="text-sm text-ink-600 dark:text-ink-300">{selected.description}</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <h4 className="mb-2 font-display text-sm font-bold text-ink-900 dark:text-white">Required Skills</h4>
                <div className="flex flex-wrap gap-1.5">{selected.requiredSkills.map((s) => <Badge key={s} variant="brand">{s}</Badge>)}</div>
              </div>
              <div>
                <h4 className="mb-2 font-display text-sm font-bold text-ink-900 dark:text-white">Top Companies</h4>
                <div className="flex flex-wrap gap-1.5">{selected.topCompanies.map((c) => <Badge key={c} variant="accent">{c}</Badge>)}</div>
              </div>
            </div>
            <div>
              <h4 className="mb-2 font-display text-sm font-bold text-ink-900 dark:text-white">Education Path</h4>
              <div className="glass-soft flex items-center gap-3 rounded-xl p-3">
                <Icons.GraduationCap className="h-5 w-5 text-brand-500" />
                <span className="text-sm text-ink-700 dark:text-ink-200">{selected.educationPath}</span>
              </div>
            </div>
            <div>
              <h4 className="mb-2 font-display text-sm font-bold text-ink-900 dark:text-white">Salary Range</h4>
              <div className="glass-soft rounded-xl p-4">
                <div className="flex justify-between text-xs"><span className="text-ink-400">Entry</span><span className="text-ink-400">Senior</span></div>
                <ProgressBar value={85} color="success" />
                <p className="mt-2 text-center font-bold text-ink-800 dark:text-ink-100">{selected.salaryRange}</p>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
