import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { PageHeader, SectionCard } from '@/components/ui/Layout';
import { GlassCard } from '@/components/ui/GlassCard';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { jobs } from '@/data/mockData';
import * as Icons from 'lucide-react';
import type { Job } from '@/types';

export function StudentJobs() {
  const { isSaved, toggleSave, logActivity } = useApp();
  const [selected, setSelected] = useState<Job | null>(null);
  const [filter, setFilter] = useState('All');
  const [applied, setApplied] = useState<Record<string, boolean>>({});

  const types = ['All', 'Internship', 'Full-time'];
  const filtered = filter === 'All' ? jobs : jobs.filter((j) => j.type === filter);
  const sorted = [...filtered].sort((a, b) => b.matchPercent - a.matchPercent);

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <PageHeader title="Jobs & Internships" subtitle="AI-matched opportunities with compatibility scores"
        action={<div className="flex gap-2">{types.map((t) => <button key={t} onClick={() => setFilter(t)} className={`chip ${filter === t ? 'bg-gradient-to-r from-brand-500 to-accent-500 text-white' : 'bg-ink-100 text-ink-600 dark:bg-ink-800 dark:text-ink-300'}`}>{t}</button>)}</div>} />

      <GlassCard className="bg-gradient-brand-soft p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-accent-500 text-white shadow-glow"><Icons.Sparkles className="h-6 w-6" /></div>
          <div><p className="font-display text-sm font-bold">AI found {jobs.length} matches for your profile</p><p className="text-xs text-ink-500 dark:text-ink-400">Your top match is {sorted[0]?.matchPercent}% — {sorted[0]?.title} at {sorted[0]?.company}</p></div>
        </div>
      </GlassCard>

      <div className="grid gap-5 lg:grid-cols-2">
        {sorted.map((job, i) => (
          <GlassCard key={job.id} hover className="animate-fade-in" >
            <div onClick={() => setSelected(job)} style={{ animationDelay: `${i * 60}ms` }}>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-accent-500 text-sm font-bold text-white shadow-lg">{job.logo}</div>
                  <div>
                    <h3 className="font-display text-base font-bold text-ink-900 dark:text-white">{job.title}</h3>
                    <p className="text-xs text-ink-400">{job.company} · {job.location}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-display text-2xl font-extrabold gradient-text-soft">{job.matchPercent}%</p>
                  <p className="text-[10px] text-ink-400">match</p>
                </div>
              </div>
              <p className="mt-3 line-clamp-2 text-xs text-ink-500 dark:text-ink-400">{job.description}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">{job.tags.map((t) => <Badge key={t} variant="neutral">{t}</Badge>)}</div>
              <div className="mt-3 flex items-center justify-between">
                <div className="flex items-center gap-3 text-xs text-ink-500">
                  <span className="flex items-center gap-1"><Icons.Wallet className="h-3.5 w-3.5 text-success-500" />{job.salary}</span>
                  <span className="flex items-center gap-1"><Icons.Users className="h-3.5 w-3.5" />{job.applicants}</span>
                </div>
                <span className="text-[11px] text-ink-400">{job.posted}</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">{job.skills.map((s) => <Badge key={s} variant="brand">{s}</Badge>)}</div>
              <div className="mt-3 flex gap-2">
                <Button size="sm" className="flex-1" onClick={() => setApplied({ ...applied, [job.id]: true })} disabled={applied[job.id]} icon={applied[job.id] ? <Icons.Check className="h-3.5 w-3.5" /> : <Icons.Send className="h-3.5 w-3.5" />}>{applied[job.id] ? 'Applied' : 'Quick Apply'}</Button>
                <button onClick={() => { toggleSave({ type: 'job', refId: job.id, title: job.title, subtitle: `${job.company} · ${job.matchPercent}% match` }); logActivity({ type: 'job', title: isSaved('job', job.id) ? 'Removed saved job' : 'Saved job', description: job.title, icon: 'Bookmark' }); }} className={`flex items-center justify-center rounded-xl border px-3 transition ${isSaved('job', job.id) ? 'border-brand-500 bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-400' : 'border-ink-200 text-ink-400 hover:border-brand-300 dark:border-ink-700'}`} title="Save">
                  <Icons.Bookmark className="h-3.5 w-3.5" fill={isSaved('job', job.id) ? 'currentColor' : 'none'} />
                </button>
                <Button size="sm" variant="ghost" onClick={() => setSelected(job)} icon={<Icons.Eye className="h-3.5 w-3.5" />}>Details</Button>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)} title={selected?.title} subtitle={`${selected?.company} · ${selected?.location}`} size="lg"
        footer={<div className="flex gap-2">
          <Button onClick={() => selected && setApplied({ ...applied, [selected.id]: true })} disabled={selected ? applied[selected.id] : false} icon={<Icons.Send className="h-4 w-4" />}>{selected && applied[selected.id] ? 'Applied' : 'Apply Now'}</Button>
          {selected && <Button variant="ghost" onClick={() => toggleSave({ type: 'job', refId: selected.id, title: selected.title, subtitle: `${selected.company} · ${selected.matchPercent}% match` })} icon={<Icons.Bookmark className="h-4 w-4" fill={isSaved('job', selected.id) ? 'currentColor' : 'none'} />}>{isSaved('job', selected.id) ? 'Saved' : 'Save'}</Button>}
        </div>}>
        {selected && (
          <div className="space-y-5">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[{ l: 'Match', v: `${selected.matchPercent}%`, i: 'Target' }, { l: 'Salary', v: selected.salary, i: 'Wallet' }, { l: 'Type', v: selected.type, i: 'Briefcase' }, { l: 'Applicants', v: selected.applicants, i: 'Users' }].map((s) => {
                const Icon = (Icons as any)[s.i];
                return <div key={s.l} className="glass-soft rounded-xl p-3"><Icon className="h-4 w-4 text-brand-500" /><p className="mt-1.5 text-sm font-bold">{s.v}</p><p className="text-[10px] text-ink-400">{s.l}</p></div>;
              })}
            </div>
            <div className="glass-soft rounded-xl p-4"><div className="flex items-center justify-between mb-2"><span className="text-xs font-bold text-ink-400 uppercase">Your Match Analysis</span><Badge matchPct={selected.matchPercent}>{selected.matchPercent}% match</Badge></div><ProgressBar value={selected.matchPercent} color={selected.matchPercent > 85 ? 'success' : 'brand'} /></div>
            <div><h4 className="mb-2 font-display text-sm font-bold">Job Description</h4><p className="text-sm text-ink-600 dark:text-ink-300">{selected.description}</p></div>
            <div><h4 className="mb-2 font-display text-sm font-bold">Requirements</h4><div className="space-y-1.5">{selected.requirements.map((r) => <div key={r} className="flex items-center gap-2 text-sm text-ink-600 dark:text-ink-300"><Icons.CheckCircle className="h-4 w-4 text-success-500" />{r}</div>)}</div></div>
            <div><h4 className="mb-2 font-display text-sm font-bold">Required Skills</h4><div className="flex flex-wrap gap-1.5">{selected.skills.map((s) => <Badge key={s} variant="brand">{s}</Badge>)}</div></div>
          </div>
        )}
      </Modal>
    </div>
  );
}
