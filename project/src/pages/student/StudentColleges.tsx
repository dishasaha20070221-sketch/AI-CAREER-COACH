import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { PageHeader, SectionCard } from '@/components/ui/Layout';
import { GlassCard } from '@/components/ui/GlassCard';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { colleges } from '@/data/mockData';
import * as Icons from 'lucide-react';
import type { College } from '@/types';

export function StudentColleges() {
  const { isSaved, toggleSave, logActivity } = useApp();
  const [selected, setSelected] = useState<College | null>(null);
  const [sort, setSort] = useState<'match' | 'ranking' | 'rating'>('match');

  const sorted = [...colleges].sort((a, b) =>
    sort === 'match' ? b.matchPercent - a.matchPercent : sort === 'ranking' ? a.ranking - b.ranking : b.rating - a.rating
  );

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <PageHeader title="Colleges & Courses" subtitle="AI-recommended colleges matching your profile and target career"
        action={<div className="flex gap-2">
          {[{ id: 'match', l: 'Match' }, { id: 'ranking', l: 'Ranking' }, { id: 'rating', l: 'Rating' }].map((s) => (
            <button key={s.id} onClick={() => setSort(s.id as any)}
              className={`chip ${sort === s.id ? 'bg-gradient-to-r from-brand-500 to-accent-500 text-white' : 'bg-ink-100 text-ink-600 dark:bg-ink-800 dark:text-ink-300'}`}>{s.l}</button>
          ))}
        </div>} />

      <div className="grid gap-5 sm:grid-cols-2">
        {sorted.map((col, i) => (
          <GlassCard key={col.id} hover className="animate-fade-in" >
            <div onClick={() => setSelected(col)} style={{ animationDelay: `${i * 80}ms` }}>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-accent-500 text-white shadow-lg">
                    <Icons.Building2 className="h-7 w-7" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-ink-900 dark:text-white">{col.name}</h3>
                    <p className="flex items-center gap-1 text-xs text-ink-400"><Icons.MapPin className="h-3 w-3" />{col.location}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-display text-2xl font-extrabold gradient-text-soft">#{col.ranking}</p>
                  <p className="text-[10px] text-ink-400">India Rank</p>
                </div>
              </div>
              <div className="mt-4"><ProgressBar value={col.matchPercent} showLabel label="Match Score" color={col.matchPercent > 85 ? 'success' : 'brand'} /></div>
              <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
                <div className="glass-soft rounded-lg p-2">
                  <p className="text-[10px] text-ink-400">Rating</p>
                  <p className="flex items-center gap-1 font-bold text-ink-800 dark:text-ink-100"><Icons.Star className="h-3 w-3 text-warning-500" />{col.rating}</p>
                </div>
                <div className="glass-soft rounded-lg p-2">
                  <p className="text-[10px] text-ink-400">Acceptance</p>
                  <p className="font-bold text-ink-800 dark:text-ink-100">{col.acceptanceRate}</p>
                </div>
                <div className="glass-soft rounded-lg p-2">
                  <p className="text-[10px] text-ink-400">Avg Fee</p>
                  <p className="font-bold text-ink-800 dark:text-ink-100">{col.avgFee}</p>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {col.tags.map((t) => <Badge key={t} variant="brand">{t}</Badge>)}
              </div>
              <p className="mt-3 text-xs text-ink-500 dark:text-ink-400"><span className="font-bold text-success-600">{col.placement}</span> · {col.courses.length} relevant courses</p>
            </div>
          </GlassCard>
        ))}
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)} title={selected?.name} subtitle={selected?.location} size="lg"
        footer={<div className="flex gap-2"><Button icon={<Icons.Bookmark className="h-4 w-4" />} onClick={() => selected && toggleSave({ type: 'college', refId: selected.id, title: selected.name, subtitle: `${selected.location} · #${selected.ranking} ranked` })}>{selected && isSaved('college', selected.id) ? 'Saved' : 'Save College'}</Button><Button variant="ghost">Visit Website</Button></div>}>
        {selected && (
          <div className="space-y-5">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[{ l: 'Ranking', v: `#${selected.ranking}`, i: 'Trophy' }, { l: 'Rating', v: selected.rating, i: 'Star' }, { l: 'Placement', v: selected.placement, i: 'Briefcase' }, { l: 'Match', v: `${selected.matchPercent}%`, i: 'Target' }].map((s) => {
                const Icon = (Icons as any)[s.i];
                return <div key={s.l} className="glass-soft rounded-xl p-3"><Icon className="h-4 w-4 text-brand-500" /><p className="mt-1.5 text-sm font-bold">{s.v}</p><p className="text-[10px] text-ink-400">{s.l}</p></div>;
              })}
            </div>
            <div>
              <h4 className="mb-2 font-display text-sm font-bold">Relevant Courses</h4>
              <div className="space-y-2">
                {selected.courses.map((c) => (
                  <div key={c} className="glass-soft flex items-center justify-between rounded-xl p-3">
                    <div className="flex items-center gap-2"><Icons.BookOpen className="h-4 w-4 text-brand-500" /><span className="text-sm font-medium">{c}</span></div>
                    <Button size="sm" variant="soft">Apply</Button>
                  </div>
                ))}
              </div>
            </div>
            <div className="glass-soft rounded-xl p-4">
              <h4 className="mb-1 font-display text-sm font-bold">Admission Info</h4>
              <p className="text-sm text-ink-600 dark:text-ink-300">Acceptance rate: {selected.acceptanceRate} · Average fee: {selected.avgFee} · Based on JEE Main + Advanced scores.</p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
