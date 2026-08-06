import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { PageHeader, SectionCard } from '@/components/ui/Layout';
import { GlassCard } from '@/components/ui/GlassCard';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { scholarships } from '@/data/mockData';
import * as Icons from 'lucide-react';
import type { Scholarship } from '@/types';

const statusMap = {
  open: { label: 'Open', variant: 'success' as const, icon: 'CircleDot' },
  'closing-soon': { label: 'Closing Soon', variant: 'warning' as const, icon: 'Clock' },
  applied: { label: 'Applied', variant: 'brand' as const, icon: 'CheckCircle' },
};

export function StudentScholarships() {
  const { isSaved, toggleSave, logActivity } = useApp();
  const [selected, setSelected] = useState<Scholarship | null>(null);
  const [filter, setFilter] = useState('All');
  const [applied, setApplied] = useState<Record<string, boolean>>({ s5: true });

  const categories = ['All', 'Merit', 'STEM', 'Engineering', 'Research'];
  const filtered = filter === 'All' ? scholarships : scholarships.filter((s) => s.category === filter);

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <PageHeader title="Scholarship Finder" subtitle="AI-matched scholarships based on your profile, stream, and academic performance"
        action={<div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button key={c} onClick={() => setFilter(c)} className={`chip ${filter === c ? 'bg-gradient-to-r from-brand-500 to-accent-500 text-white' : 'bg-ink-100 text-ink-600 dark:bg-ink-800 dark:text-ink-300'}`}>{c}</button>
          ))}
        </div>} />

      <GlassCard className="bg-gradient-brand-soft p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-success-500 to-accent-500 text-white shadow-glow-success">
            <Icons.Sparkles className="h-6 w-6" />
          </div>
          <div>
            <p className="font-display text-sm font-bold text-ink-900 dark:text-white">AI found {scholarships.length} scholarships matching your profile</p>
            <p className="text-xs text-ink-500 dark:text-ink-400">Total potential funding: ₹6,30,000/year across all matches</p>
          </div>
        </div>
      </GlassCard>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((sch, i) => {
          const status = statusMap[sch.status];
          const StatusIcon = (Icons as any)[status.icon];
          const isApplied = applied[sch.id];
          return (
            <GlassCard key={sch.id} hover className="animate-fade-in" >
              <div onClick={() => setSelected(sch)} style={{ animationDelay: `${i * 60}ms` }}>
                <div className="flex items-start justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-warning-500 to-accent-500 text-white shadow-lg">
                    <Icons.Award className="h-5 w-5" />
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={(e) => { e.stopPropagation(); toggleSave({ type: 'scholarship', refId: sch.id, title: sch.name, subtitle: sch.amount }); logActivity({ type: 'resource', title: isSaved('scholarship', sch.id) ? 'Removed saved scholarship' : 'Saved scholarship', description: sch.name, icon: 'Bookmark' }); }} className={`rounded-lg p-1.5 transition ${isSaved('scholarship', sch.id) ? 'text-brand-500' : 'text-ink-300 hover:text-brand-500'}`} title="Save">
                      <Icons.Bookmark className="h-4 w-4" fill={isSaved('scholarship', sch.id) ? 'currentColor' : 'none'} />
                    </button>
                    <Badge variant={isApplied ? 'brand' : status.variant} icon={<StatusIcon className="h-3 w-3" />}>{isApplied ? 'Applied' : status.label}</Badge>
                  </div>
                </div>
                <h3 className="mt-3 font-display text-sm font-bold text-ink-900 dark:text-white">{sch.name}</h3>
                <p className="text-xs text-ink-400">{sch.provider}</p>
                <div className="mt-3 flex items-center gap-2">
                  <Icons.Wallet className="h-4 w-4 text-success-500" />
                  <span className="font-display text-lg font-extrabold text-success-600 dark:text-success-400">{sch.amount}</span>
                </div>
                <div className="mt-3"><ProgressBar value={sch.matchPercent} showLabel label="Match" size="sm" color={sch.matchPercent > 85 ? 'success' : 'brand'} /></div>
                <div className="mt-3 flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1 text-ink-400"><Icons.Calendar className="h-3 w-3" />{sch.deadline}</span>
                  <Badge variant="neutral">{sch.category}</Badge>
                </div>
              </div>
            </GlassCard>
          );
        })}
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)} title={selected?.name} subtitle={selected?.provider} size="md"
        footer={<div className="flex gap-2">
          <Button onClick={() => selected && setApplied({ ...applied, [selected.id]: true })} icon={<Icons.Send className="h-4 w-4" />} disabled={selected ? applied[selected.id] : false}>
            {selected && applied[selected.id] ? 'Applied' : 'Apply Now'}
          </Button>
          <Button variant="ghost" icon={<Icons.Bookmark className="h-4 w-4" />}>Save</Button>
        </div>}>
        {selected && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="glass-soft rounded-xl p-3"><Icons.Wallet className="h-4 w-4 text-success-500" /><p className="mt-1.5 font-bold">{selected.amount}</p><p className="text-[10px] text-ink-400">Amount</p></div>
              <div className="glass-soft rounded-xl p-3"><Icons.Calendar className="h-4 w-4 text-warning-500" /><p className="mt-1.5 font-bold">{selected.deadline}</p><p className="text-[10px] text-ink-400">Deadline</p></div>
            </div>
            <div className="glass-soft rounded-xl p-4">
              <p className="text-xs font-bold text-ink-400 uppercase">Eligibility</p>
              <p className="mt-1 text-sm text-ink-700 dark:text-ink-200">{selected.eligibility}</p>
            </div>
            <div className="glass-soft rounded-xl p-4">
              <p className="text-xs font-bold text-ink-400 uppercase">Level & Category</p>
              <div className="mt-2 flex gap-2"><Badge variant="brand">{selected.level}</Badge><Badge variant="accent">{selected.category}</Badge></div>
            </div>
            <div>
              <ProgressBar value={selected.matchPercent} showLabel label="Profile Match" color="success" />
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
