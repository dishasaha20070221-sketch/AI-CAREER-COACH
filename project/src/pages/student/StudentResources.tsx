import { useState } from 'react';
import { PageHeader, SectionCard } from '@/components/ui/Layout';
import { GlassCard } from '@/components/ui/GlassCard';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { resources as initialResources, jobs, careers, skillGaps, streamRecommendations, roadmap } from '@/data/mockData';
import * as Icons from 'lucide-react';
import type { ResourceItem } from '@/types';

const typeIcon: Record<string, string> = { video: 'PlayCircle', article: 'FileText', course: 'GraduationCap', book: 'BookMarked', tool: 'Wrench' };
const typeColor: Record<string, string> = { video: 'danger', article: 'brand', course: 'success', book: 'warning', tool: 'accent' };

export function StudentResources() {
  const [resources, setResources] = useState<ResourceItem[]>(initialResources);
  const [filter, setFilter] = useState('All');

  const types = ['All', 'course', 'video', 'book', 'article', 'tool'];
  const filtered = filter === 'All' ? resources : resources.filter((r) => r.type === filter);
  const saved = resources.filter((r) => r.saved);

  const toggleSave = (id: string) => setResources(resources.map((r) => r.id === id ? { ...r, saved: !r.saved } : r));

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <PageHeader title="Saved Resources" subtitle="Your learning library — courses, videos, books, and tools recommended by AI"
        action={<Badge variant="brand">{saved.length} saved</Badge>} />

      <div className="flex flex-wrap gap-2">
        {types.map((t) => <button key={t} onClick={() => setFilter(t)} className={`chip capitalize ${filter === t ? 'bg-gradient-to-r from-brand-500 to-accent-500 text-white' : 'bg-ink-100 text-ink-600 dark:bg-ink-800 dark:text-ink-300'}`}>{t}</button>)}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((r, i) => {
          const Icon = (Icons as any)[typeIcon[r.type]];
          return (
            <GlassCard key={r.id} hover className="animate-fade-in" >
              <div style={{ animationDelay: `${i * 60}ms` }}>
                <div className="flex items-start justify-between">
                  <div className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-${typeColor[r.type]}-100 text-${typeColor[r.type]}-600 dark:bg-${typeColor[r.type]}-500/15 dark:text-${typeColor[r.type]}-400`}><Icon className="h-5 w-5" /></div>
                  <button onClick={() => toggleSave(r.id)} className={`rounded-lg p-2 transition ${r.saved ? 'text-brand-500' : 'text-ink-300 hover:text-brand-500'}`}>
                    <Icons.Bookmark className="h-4 w-4" fill={r.saved ? 'currentColor' : 'none'} />
                  </button>
                </div>
                <h3 className="mt-3 font-display text-sm font-bold">{r.title}</h3>
                <p className="text-xs text-ink-400">{r.source} · {r.duration}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">{r.tags.map((t) => <Badge key={t} variant="neutral">{t}</Badge>)}</div>
                <Button size="sm" variant="soft" className="mt-3 w-full" icon={<Icons.ExternalLink className="h-3.5 w-3.5" />}>Open Resource</Button>
              </div>
            </GlassCard>
          );
        })}
      </div>

      {/* AI recommended */}
      <SectionCard title="AI Recommended for You" subtitle="Based on your skill gaps and career goals" icon="Sparkles" className="bg-gradient-brand-soft">
        <div className="grid gap-3 sm:grid-cols-2">
          {skillGaps.slice(0, 2).map((sg) => (
            <div key={sg.skill} className="glass-soft rounded-xl p-4">
              <p className="text-sm font-bold">For: {sg.skill}</p>
              <p className="text-xs text-ink-500">Gap: {sg.gap}% · {sg.resources.length} resources</p>
              <Button size="sm" className="mt-2 w-full" icon={<Icons.Plus className="h-3.5 w-3.5" />}>Add All Resources</Button>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}

export function StudentReports() {
  const reports = [
    { id: 'r1', title: 'Career Assessment Report', date: 'Jul 28, 2026', type: 'Assessment', icon: 'Compass', desc: 'Full aptitude, interest, and personality analysis with stream recommendations.' },
    { id: 'r2', title: 'Skill Gap Analysis Report', date: 'Jul 25, 2026', type: 'Skills', icon: 'Gauge', desc: 'Current skill levels vs. required levels for Software Engineer with learning plan.' },
    { id: 'r3', title: 'Resume ATS Report', date: 'Jul 20, 2026', type: 'Resume', icon: 'FileText', desc: 'ATS score breakdown, keyword analysis, and optimization recommendations.' },
    { id: 'r4', title: 'Mock Interview Summary', date: 'Jul 18, 2026', type: 'Interview', icon: 'Mic', desc: 'Performance scores across 5 questions with detailed AI feedback.' },
    { id: 'r5', title: 'Monthly Progress Report', date: 'Jul 31, 2026', type: 'Progress', icon: 'TrendingUp', desc: 'Goal completion, streak, activity, and achievement summary for July.' },
    { id: 'r6', title: 'Career Roadmap Report', date: 'Jul 15, 2026', type: 'Roadmap', icon: 'Map', desc: 'Full roadmap status, phase progress, and projected timeline.' },
  ];

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <PageHeader title="Career Reports" subtitle="Download detailed AI-generated reports of your career journey"
        action={<Button icon={<Icons.Download className="h-4 w-4" />}>Download All</Button>} />

      <GlassCard className="bg-gradient-brand-soft p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-accent-500 text-white shadow-glow"><Icons.FileBarChart className="h-6 w-6" /></div>
          <div><p className="font-display text-sm font-bold">{reports.length} reports available</p><p className="text-xs text-ink-500">Full PDF reports with AI insights, charts, and recommendations</p></div>
        </div>
      </GlassCard>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {reports.map((r, i) => {
          const Icon = (Icons as any)[r.icon];
          return (
            <GlassCard key={r.id} hover className="animate-fade-in" >
              <div style={{ animationDelay: `${i * 60}ms` }}>
                <div className="flex items-start justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-accent-500 text-white shadow-lg"><Icon className="h-5 w-5" /></div>
                  <Badge variant="brand">{r.type}</Badge>
                </div>
                <h3 className="mt-3 font-display text-sm font-bold">{r.title}</h3>
                <p className="mt-1 text-xs text-ink-500 dark:text-ink-400">{r.desc}</p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="flex items-center gap-1 text-[11px] text-ink-400"><Icons.Calendar className="h-3 w-3" />{r.date}</span>
                  <Button size="sm" variant="soft" icon={<Icons.Download className="h-3.5 w-3.5" />}>PDF</Button>
                </div>
              </div>
            </GlassCard>
          );
        })}
      </div>

      {/* Summary report preview */}
      <SectionCard title="Latest Report Preview" subtitle="Career Assessment Report — Jul 28" icon="FileText">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[{ l: 'Best Stream Match', v: '92%', i: 'Compass' }, { l: 'Top Career', v: 'SWE', i: 'Code2' }, { l: 'Skills Assessed', v: '5', i: 'Gauge' }, { l: 'Confidence', v: 'High', i: 'ShieldCheck' }].map((s) => {
              const Icon = (Icons as any)[s.i];
              return <div key={s.l} className="glass-soft rounded-xl p-3"><Icon className="h-4 w-4 text-brand-500" /><p className="mt-1.5 text-sm font-bold">{s.v}</p><p className="text-[10px] text-ink-400">{s.l}</p></div>;
            })}
          </div>
          <div className="glass-soft rounded-xl p-4">
            <p className="text-xs font-bold uppercase text-ink-400 mb-2">Executive Summary</p>
            <p className="text-sm text-ink-700 dark:text-ink-200">Based on your aptitude and interest assessment, you have a strong analytical profile with a 92% match for Science (PCM + CS). Your top career fit is Software Engineer (91%). Your key strengths are logical reasoning and technical aptitude. Focus areas: System Design and Cloud skills.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div><p className="mb-2 text-xs font-bold text-ink-400">Stream Matches</p>{streamRecommendations.map((s) => <div key={s.stream} className="mb-2"><div className="flex justify-between text-xs"><span>{s.stream.split('(')[0]}</span><span className="font-bold">{s.matchPercent}%</span></div><ProgressBar value={s.matchPercent} size="sm" color="brand" /></div>)}</div>
            <div><p className="mb-2 text-xs font-bold text-ink-400">Roadmap Progress</p>{roadmap.slice(0, 3).map((p) => <div key={p.id} className="mb-2"><div className="flex justify-between text-xs"><span>{p.title}</span><span className="font-bold">{p.progress}%</span></div><ProgressBar value={p.progress} size="sm" color={p.status === 'completed' ? 'success' : 'brand'} /></div>)}</div>
          </div>
        </div>
      </SectionCard>
    </div>
  );
}
