import { useState } from 'react';
import { PageHeader, SectionCard } from '@/components/ui/Layout';
import { GlassCard } from '@/components/ui/GlassCard';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { ProgressBar } from '@/components/ui/ProgressBar';
import * as Icons from 'lucide-react';

const scenarios = [
  { id: 's1', label: 'Software Engineer', icon: 'Code2', salary: '₹15 LPA', growth: 22, demand: 95, time: '4 yrs', probability: 91 },
  { id: 's2', label: 'Data Scientist', icon: 'BarChart3', salary: '₹14 LPA', growth: 35, demand: 92, time: '5 yrs', probability: 84 },
  { id: 's3', label: 'AI Researcher', icon: 'Brain', salary: '₹22 LPA', growth: 45, demand: 96, time: '6 yrs', probability: 78 },
  { id: 's4', label: 'Product Manager', icon: 'Target', salary: '₹18 LPA', growth: 20, demand: 80, time: '5 yrs', probability: 65 },
  { id: 's5', label: 'UX Designer', icon: 'Palette', salary: '₹10 LPA', growth: 18, demand: 78, time: '4 yrs', probability: 72 },
];

const factors = [
  { id: 'cgpa', label: 'College CGPA', icon: 'GraduationCap', options: [{ v: 7.0, l: '7.0' }, { v: 8.0, l: '8.0' }, { v: 8.5, l: '8.5' }, { v: 9.0, l: '9.0+' }] },
  { id: 'internships', label: 'Internships', icon: 'Briefcase', options: [{ v: 0, l: '0' }, { v: 1, l: '1' }, { v: 2, l: '2' }, { v: 3, l: '3+' }] },
  { id: 'projects', label: 'Projects', icon: 'Code2', options: [{ v: 1, l: '1' }, { v: 3, l: '3' }, { v: 5, l: '5' }, { v: 10, l: '10+' }] },
  { id: 'skills', label: 'Skills Level', icon: 'Gauge', options: [{ v: 40, l: 'Basic' }, { v: 60, l: 'Intermediate' }, { v: 80, l: 'Advanced' }, { v: 95, l: 'Expert' }] },
];

export function StudentSimulator() {
  const [factors_state, setFactorsState] = useState<Record<string, number>>({ cgpa: 8.5, internships: 2, projects: 5, skills: 80 });
  const [selected, setSelected] = useState('s1');

  const calcProbability = (base: number) => {
    const cgpaBoost = (factors_state.cgpa - 7) * 8;
    const internBoost = factors_state.internships * 3;
    const projectBoost = (factors_state.projects - 1) * 1.5;
    const skillBoost = (factors_state.skills - 40) * 0.2;
    return Math.min(98, Math.max(20, Math.round(base + cgpaBoost + internBoost + projectBoost + skillBoost)));
  };

  const current = scenarios.find((s) => s.id === selected)!;

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <PageHeader title="What-If Career Simulator" subtitle="Adjust your inputs and see how different choices affect your career outcomes" />

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Controls */}
        <div className="space-y-4">
          <SectionCard title="Your Inputs" subtitle="Adjust to simulate" icon="SlidersHorizontal">
            <div className="space-y-5">
              {factors.map((f) => {
                const Icon = (Icons as any)[f.icon];
                return (
                  <div key={f.id}>
                    <div className="mb-2 flex items-center gap-2"><Icon className="h-4 w-4 text-brand-500" /><span className="text-xs font-bold text-ink-700 dark:text-ink-200">{f.label}</span></div>
                    <div className="grid grid-cols-4 gap-1.5">
                      {f.options.map((opt) => (
                        <button key={opt.l} onClick={() => setFactorsState({ ...factors_state, [f.id]: opt.v })}
                          className={`rounded-lg py-2 text-xs font-bold transition ${factors_state[f.id] === opt.v ? 'bg-gradient-to-r from-brand-500 to-accent-500 text-white' : 'bg-ink-100 text-ink-500 dark:bg-ink-800 dark:text-ink-400'}`}>{opt.l}</button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </SectionCard>
        </div>

        {/* Results */}
        <div className="lg:col-span-2 space-y-4">
          <SectionCard title="Career Scenarios" subtitle="Select a career to simulate" icon="Wand2">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {scenarios.map((s) => {
                const Icon = (Icons as any)[s.icon];
                return (
                  <button key={s.id} onClick={() => setSelected(s.id)}
                    className={`glass-soft flex flex-col items-center gap-2 rounded-2xl p-3 transition ${selected === s.id ? 'ring-2 ring-brand-500 shadow-glow' : 'hover:shadow-md'}`}>
                    <Icon className={`h-6 w-6 ${selected === s.id ? 'text-brand-600 dark:text-brand-400' : 'text-ink-400'}`} />
                    <span className="text-[11px] font-bold">{s.label}</span>
                  </button>
                );
              })}
            </div>
          </SectionCard>

          <GlassCard className="relative overflow-hidden bg-gradient-brand-soft p-6">
            <div className="bg-grid absolute inset-0 opacity-30" />
            <div className="relative">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-accent-500 text-white shadow-glow">{(() => { const Icon = (Icons as any)[current.icon]; return <Icon className="h-7 w-7" />; })()}</div>
                  <div><h3 className="font-display text-xl font-extrabold">{current.label}</h3><p className="text-xs text-ink-500">Simulated outcome</p></div>
                </div>
                <div className="text-right"><p className="font-display text-4xl font-extrabold gradient-text-soft">{calcProbability(current.probability)}%</p><p className="text-xs text-ink-400">success probability</p></div>
              </div>
              <div className="mt-4"><ProgressBar value={calcProbability(current.probability)} size="lg" color={calcProbability(current.probability) > 80 ? 'success' : 'brand'} /></div>
            </div>
          </GlassCard>

          <div className="grid gap-4 sm:grid-cols-3">
            {[{ l: 'Starting Salary', v: current.salary, i: 'Wallet', c: 'success' },
              { l: 'Time to Achieve', v: current.time, i: 'Clock', c: 'brand' },
              { l: 'Growth Rate', v: `+${current.growth}%/yr`, i: 'TrendingUp', c: 'accent' }].map((s) => {
              const Icon = (Icons as any)[s.i];
              return (
                <GlassCard key={s.l} className="p-5">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-${s.c}-500 to-${s.c}-600 text-white shadow-lg`}><Icon className="h-5 w-5" /></div>
                  <p className="mt-3 font-display text-xl font-extrabold">{s.v}</p>
                  <p className="text-xs text-ink-400">{s.l}</p>
                </GlassCard>
              );
            })}
          </div>

          <SectionCard title="AI What-If Analysis" icon="Sparkles" className="bg-gradient-brand-soft">
            <div className="flex gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-accent-500"><Icons.Sparkles className="h-5 w-5 text-white" /></div>
              <div>
                <p className="text-sm font-bold">With your current inputs, {current.label} is {calcProbability(current.probability) > 85 ? 'highly achievable' : calcProbability(current.probability) > 70 ? 'achievable with effort' : 'a stretch goal'}</p>
                <p className="mt-1 text-xs text-ink-600 dark:text-ink-300">
                  {calcProbability(current.probability) > 85
                    ? `Your CGPA of ${factors_state.cgpa}, ${factors_state.internships} internships, and ${factors_state.projects} projects put you in the top tier of candidates.`
                    : `To improve your odds, focus on ${factors_state.projects < 5 ? 'building more projects' : factors_state.internships < 2 ? 'getting another internship' : 'raising your CGPA'}. Each step can boost your probability by 5-10%.`}
                </p>
              </div>
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
