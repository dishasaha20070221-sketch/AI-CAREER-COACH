import { useState } from 'react';
import { PageHeader, SectionCard } from '@/components/ui/Layout';
import { GlassCard } from '@/components/ui/GlassCard';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { skillGaps } from '@/data/mockData';
import * as Icons from 'lucide-react';

export function StudentSkills() {
  const [selected, setSelected] = useState<typeof skillGaps[0] | null>(null);
  const totalGap = skillGaps.reduce((s, g) => s + g.gap, 0);
  const avgCurrent = Math.round(skillGaps.reduce((s, g) => s + g.current, 0) / skillGaps.length);
  const avgRequired = Math.round(skillGaps.reduce((s, g) => s + g.required, 0) / skillGaps.length);

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <PageHeader title="AI Skill Gap Analysis" subtitle="See where you stand vs. what your dream career needs, with AI-recommended learning resources"
        action={<Button icon={<Icons.Sparkles className="h-4 w-4" />}>Re-analyze</Button>} />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[{ icon: 'Gauge', l: 'Avg Current', v: `${avgCurrent}%`, c: 'brand' }, { icon: 'Target', l: 'Avg Required', v: `${avgRequired}%`, c: 'accent' }, { icon: 'TrendingDown', l: 'Total Gap', v: `${totalGap}%`, c: 'warning' }, { icon: 'BookOpen', l: 'Resources', v: '12', c: 'success' }].map((s, i) => (
          <GlassCard key={s.l} className="animate-fade-in p-5" >
            <div className={`flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-${s.c}-500 to-${s.c}-600 text-white shadow-lg`}>
              {(Icons as any)[s.icon] && (() => { const Icon = (Icons as any)[s.icon]; return <Icon className="h-5 w-5" />; })()}
            </div>
            <p className="mt-3 font-display text-2xl font-extrabold">{s.v}</p>
            <p className="text-xs text-ink-400">{s.l}</p>
          </GlassCard>
        ))}
      </div>

      <SectionCard title="Skill Gap Breakdown" subtitle="Click a skill to see recommended learning resources" icon="Gauge">
        <div className="space-y-4">
          {skillGaps.map((sg, i) => (
            <GlassCard key={sg.skill} hover className="animate-fade-in" >
              <div onClick={() => setSelected(sg)} style={{ animationDelay: `${i * 60}ms` }}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${sg.gap > 40 ? 'bg-danger-100 text-danger-600 dark:bg-danger-500/15 dark:text-danger-400' : sg.gap > 20 ? 'bg-warning-100 text-warning-600 dark:bg-warning-500/15 dark:text-warning-400' : 'bg-success-100 text-success-600 dark:bg-success-500/15 dark:text-success-400'}`}>
                      <Icons.Gauge className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-display text-sm font-bold text-ink-900 dark:text-white">{sg.skill}</p>
                      <p className="text-[11px] text-ink-400">{sg.current}% → {sg.required}% · {sg.resources.length} resources</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge variant={sg.gap > 40 ? 'danger' : sg.gap > 20 ? 'warning' : 'success'}>{sg.gap}% gap</Badge>
                    <Icons.ChevronRight className="h-4 w-4 text-ink-300" />
                  </div>
                </div>
                <div className="mt-3 grid gap-2">
                  <div className="flex items-center gap-2">
                    <span className="w-14 text-[10px] text-ink-400">Current</span>
                    <div className="flex-1"><ProgressBar value={sg.current} size="sm" color="warning" /></div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-14 text-[10px] text-ink-400">Required</span>
                    <div className="flex-1"><ProgressBar value={sg.required} size="sm" color="success" /></div>
                  </div>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </SectionCard>

      <Modal open={!!selected} onClose={() => setSelected(null)} title={`Close the gap: ${selected?.skill}`} subtitle="AI-recommended learning resources" size="md"
        footer={<Button className="w-full" icon={<Icons.Plus className="h-4 w-4" />}>Add All to Roadmap</Button>}>
        {selected && (
          <div className="space-y-4">
            <div className="glass-soft rounded-xl p-4">
              <div className="flex items-center justify-between text-xs"><span>Current: {selected.current}%</span><span className="font-bold text-danger-600">Gap: {selected.gap}%</span><span>Target: {selected.required}%</span></div>
              <div className="mt-2"><ProgressBar value={selected.current} color="warning" /></div>
            </div>
            <div className="space-y-2">
              {selected.resources.map((r) => {
                const Icon = r.type === 'Course' ? Icons.GraduationCap : r.type === 'Video' ? Icons.PlayCircle : r.type === 'Book' ? Icons.BookMarked : Icons.FileText;
                return (
                  <div key={r.name} className="glass-soft flex items-center gap-3 rounded-xl p-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-brand-soft"><Icon className="h-4 w-4 text-brand-600 dark:text-brand-400" /></div>
                    <div className="flex-1"><p className="text-sm font-bold text-ink-800 dark:text-ink-100">{r.name}</p><p className="text-[11px] text-ink-400">{r.type} · {r.duration}</p></div>
                    <Button size="sm" variant="soft">Start</Button>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
