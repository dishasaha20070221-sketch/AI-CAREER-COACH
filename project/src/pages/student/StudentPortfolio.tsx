import { useState } from 'react';
import { PageHeader, SectionCard } from '@/components/ui/Layout';
import { GlassCard } from '@/components/ui/GlassCard';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { ProgressBar } from '@/components/ui/ProgressBar';
import * as Icons from 'lucide-react';

const profiles = [
  { platform: 'GitHub', icon: 'Github', username: 'github.com/aarav', score: 78, color: 'from-ink-700 to-ink-900', metrics: [{ l: 'Repositories', v: '12' }, { l: 'Contributions', v: '840' }, { l: 'Stars', v: '45' }, { l: 'Followers', v: '32' }] },
  { platform: 'LinkedIn', icon: 'Linkedin', username: 'linkedin.com/in/aarav', score: 85, color: 'from-brand-600 to-brand-800', metrics: [{ l: 'Connections', v: '480' }, { l: 'Endorsements', v: '56' }, { l: 'Skills', v: '14' }, { l: 'Profile Views', v: '120' }] },
  { platform: 'Portfolio', icon: 'Globe', username: 'aarav.dev', score: 72, color: 'from-accent-500 to-success-600', metrics: [{ l: 'Projects', v: '3' }, { l: 'Blog Posts', v: '4' }, { l: 'Visitors', v: '320' }, { l: 'Avg Time', v: '2m 15s' }] },
];

const suggestions = [
  { platform: 'GitHub', text: 'Add README files to your top 3 repositories. Projects with READMEs get 5x more views.', impact: '+8%' },
  { platform: 'LinkedIn', text: 'Add a professional headline and summary. Profiles with summaries appear in 40% more searches.', impact: '+12%' },
  { platform: 'Portfolio', text: 'Add live demo links for your projects. Recruiters are 3x more likely to reach out.', impact: '+10%' },
  { platform: 'GitHub', text: 'Pin your 2 strongest repositories to your profile for immediate visibility.', impact: '+5%' },
];

export function StudentPortfolio() {
  const [analyzing, setAnalyzing] = useState(false);
  const [analyzed, setAnalyzed] = useState(true);
  const [activeProfile, setActiveProfile] = useState(0);

  const runAnalysis = () => { setAnalyzing(true); setTimeout(() => { setAnalyzing(false); setAnalyzed(true); }, 2000); };

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <PageHeader title="Profile Analyzer" subtitle="AI analysis of your GitHub, LinkedIn, and portfolio profiles"
        action={<Button onClick={runAnalysis} disabled={analyzing} icon={analyzing ? <Icons.Loader2 className="h-4 w-4 animate-spin" /> : <Icons.Sparkles className="h-4 w-4" />}>{analyzing ? 'Analyzing...' : 'Re-analyze'}</Button>} />

      {analyzing && (
        <GlassCard className="p-8 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center"><div className="absolute h-16 w-16 animate-spin-slow rounded-full border-4 border-brand-200 border-t-brand-500" /><Icons.Github className="h-7 w-7 text-brand-500" /></div>
          <p className="font-display text-sm font-bold">AI is scanning your profiles...</p>
          <p className="mt-1 text-xs text-ink-400">Analyzing activity, completeness, and recruiter visibility</p>
        </GlassCard>
      )}

      {analyzed && !analyzing && (
        <>
          {/* Overall score */}
          <GlassCard className="relative overflow-hidden bg-gradient-brand-soft p-6">
            <div className="bg-grid absolute inset-0 opacity-30" />
            <div className="relative flex flex-col items-center gap-6 sm:flex-row sm:justify-between">
              <div className="flex items-center gap-4">
                <div className="relative flex h-24 w-24 items-center justify-center">
                  <svg viewBox="0 0 40 40" className="h-full w-full -rotate-90">
                    <circle cx="20" cy="20" r="16" fill="none" stroke="currentColor" strokeWidth="4" className="text-ink-200/50 dark:text-ink-800" />
                    <circle cx="20" cy="20" r="16" fill="none" stroke="url(#profGrad)" strokeWidth="4" strokeLinecap="round" strokeDasharray="`${(78 / 100) * 100.5} 100.5`" />
                    <defs><linearGradient id="profGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#3b82f6" /><stop offset="100%" stopColor="#06b6d4" /></linearGradient></defs>
                  </svg>
                  <p className="absolute font-display text-3xl font-extrabold gradient-text-soft">78</p>
                </div>
                <div><p className="font-display text-lg font-bold">Overall Profile Score</p><p className="text-sm text-ink-500">Above average — room to grow</p></div>
              </div>
              <Button icon={<Icons.Rocket className="h-4 w-4" />}>Boost My Profiles</Button>
            </div>
          </GlassCard>

          {/* Profile tabs */}
          <div className="flex gap-2">
            {profiles.map((p, i) => {
              const Icon = (Icons as any)[p.icon];
              return (
                <button key={p.platform} onClick={() => setActiveProfile(i)}
                  className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition ${activeProfile === i ? 'bg-gradient-to-r from-brand-500 to-accent-500 text-white shadow-lg' : 'glass-soft text-ink-600 dark:text-ink-300'}`}>
                  <Icon className="h-4 w-4" />{p.platform}
                </button>
              );
            })}
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {/* Active profile detail */}
            <div className="lg:col-span-2 space-y-4">
              <GlassCard className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${profiles[activeProfile].color} text-white shadow-lg`}>{(() => { const Icon = (Icons as any)[profiles[activeProfile].icon]; return <Icon className="h-7 w-7" />; })()}</div>
                    <div><h3 className="font-display text-lg font-bold">{profiles[activeProfile].platform}</h3><p className="text-xs text-ink-400">{profiles[activeProfile].username}</p></div>
                  </div>
                  <div className="text-right"><p className="font-display text-3xl font-extrabold gradient-text-soft">{profiles[activeProfile].score}</p><p className="text-[10px] text-ink-400">profile score</p></div>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {profiles[activeProfile].metrics.map((m) => (
                    <div key={m.l} className="glass-soft rounded-xl p-3"><p className="font-display text-xl font-extrabold">{m.v}</p><p className="text-[10px] text-ink-400">{m.l}</p></div>
                  ))}
                </div>
                <div className="mt-4"><ProgressBar value={profiles[activeProfile].score} showLabel label="Profile Completeness" color="brand" /></div>
              </GlassCard>

              <SectionCard title="AI Improvement Suggestions" icon="Sparkles">
                <div className="space-y-3">
                  {suggestions.filter((s) => s.platform === profiles[activeProfile].platform).map((s, i) => (
                    <div key={i} className="glass-soft rounded-xl p-4">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex gap-2"><Icons.Sparkles className="h-4 w-4 shrink-0 text-brand-500" /><p className="text-sm text-ink-700 dark:text-ink-200">{s.text}</p></div>
                        <Badge variant="success">{s.impact}</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </SectionCard>
            </div>

            {/* All scores */}
            <div className="space-y-4">
              <SectionCard title="All Profile Scores" icon="BarChart3">
                <div className="space-y-3">
                  {profiles.map((p) => (
                    <div key={p.platform}>
                      <div className="flex items-center justify-between text-xs"><span className="font-semibold">{p.platform}</span><span className="font-bold">{p.score}/100</span></div>
                      <div className="mt-1.5"><ProgressBar value={p.score} size="sm" color={p.score > 80 ? 'success' : 'brand'} /></div>
                    </div>
                  ))}
                </div>
              </SectionCard>

              <SectionCard title="Recruiter Visibility" icon="Eye">
                <div className="space-y-2">
                  {[{ l: 'Search appearances', v: '120/mo' }, { l: 'Profile views', v: '45/mo' }, { l: 'Recruiter messages', v: '3/mo' }].map((s) => <div key={s.l} className="flex justify-between text-xs"><span className="text-ink-500">{s.l}</span><span className="font-bold">{s.v}</span></div>)}
                </div>
                <Button size="sm" variant="soft" className="mt-3 w-full" icon={<Icons.TrendingUp className="h-3.5 w-3.5" />}>Improve Visibility</Button>
              </SectionCard>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
