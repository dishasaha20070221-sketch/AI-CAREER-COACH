import { useState } from 'react';
import type { ResumeData, ATSCheck, KeywordSuggestion, GrammarIssue } from '@/types';
import { calculateATSScore, generateAISummary, getKeywordSuggestions, checkGrammar, oneClickImprove } from '@/data/resumeData';
import { GlassCard } from '@/components/ui/GlassCard';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { ProgressBar } from '@/components/ui/ProgressBar';
import * as Icons from 'lucide-react';

interface AIPanelProps {
  data: ResumeData;
  onApplyChanges: (data: ResumeData) => void;
  onApplySummary: (summary: string) => void;
}

type AITab = 'ats' | 'keywords' | 'grammar' | 'improve';

export function ResumeAIPanel({ data, onApplyChanges, onApplySummary }: AIPanelProps) {
  const [tab, setTab] = useState<AITab>('ats');
  const [analyzing, setAnalyzing] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [improving, setImproving] = useState(false);
  const [generatedSummary, setGeneratedSummary] = useState('');
  const [improveResult, setImproveResult] = useState<{ before: number; after: number; changes: string[] } | null>(null);
  const [applied, setApplied] = useState<Set<string>>(new Set());

  const { overall, checks } = calculateATSScore(data);
  const keywords = getKeywordSuggestions(data);
  const grammarIssues = checkGrammar(data);
  const resumeScore = Math.round((overall + (grammarIssues.length === 0 ? 100 : Math.max(0, 100 - grammarIssues * 15)) + (keywords.filter((k) => k.found).length / keywords.length * 100)) / 3);

  const runAnalysis = () => {
    setAnalyzing(true);
    setTimeout(() => setAnalyzing(false), 1500);
  };

  const generateSummary = () => {
    setGenerating(true);
    setTimeout(() => {
      setGeneratedSummary(generateAISummary(data));
      setGenerating(false);
    }, 1500);
  };

  const runImprove = () => {
    setImproving(true);
    setTimeout(() => {
      const before = overall;
      const improved = oneClickImprove(data);
      const after = calculateATSScore(improved).overall;
      setImproveResult({ before, after, changes: ['Strengthened professional summary', 'Added quantified achievements', 'Added missing technical keywords', 'Improved action verb usage'] });
      onApplyChanges(improved);
      setImproving(false);
    }, 2000);
  };

  const addKeyword = (kw: string) => {
    if (data.skills.includes(kw)) return;
    onApplyChanges({ ...data, skills: [...data.skills, kw] });
    setApplied((prev) => new Set(prev).add(kw));
  };

  const fixGrammar = (issue: GrammarIssue) => {
    const fixText = (text: string) => text.replace(new RegExp(issue.text, 'gi'), issue.suggestion || '');
    const updated = { ...data };
    updated.objective = fixText(updated.objective);
    updated.experience = updated.experience.map((e) => ({ ...e, description: fixText(e.description) }));
    updated.internships = updated.internships.map((e) => ({ ...e, description: fixText(e.description) }));
    updated.projects = updated.projects.map((p) => ({ ...p, description: fixText(p.description) }));
    onApplyChanges(updated);
    setApplied((prev) => new Set(prev).add(issue.text + issue.section));
  };

  const tabs: { id: AITab; label: string; icon: string }[] = [
    { id: 'ats', label: 'ATS Score', icon: 'Gauge' },
    { id: 'keywords', label: 'Keywords', icon: 'Tag' },
    { id: 'grammar', label: 'Grammar', icon: 'SpellCheck' },
    { id: 'improve', label: 'AI Improve', icon: 'Sparkles' },
  ];

  return (
    <div className="space-y-4">
      {/* Score gauges */}
      <div className="grid grid-cols-2 gap-3">
        <ScoreGauge label="ATS Score" value={overall} icon="ShieldCheck" />
        <ScoreGauge label="Resume Score" value={resumeScore} icon="FileCheck" />
      </div>

      {/* AI action buttons */}
      <div className="grid gap-2">
        <Button onClick={runImprove} disabled={improving} className="w-full" icon={improving ? <Icons.Loader2 className="h-4 w-4 animate-spin" /> : <Icons.Wand2 className="h-4 w-4" />}>
          {improving ? 'AI Improving...' : 'One-Click AI Improve'}
        </Button>
        <Button variant="soft" onClick={generateSummary} disabled={generating} className="w-full" icon={generating ? <Icons.Loader2 className="h-4 w-4 animate-spin" /> : <Icons.Sparkles className="h-4 w-4" />}>
          {generating ? 'Generating...' : 'AI Summary Generator'}
        </Button>
      </div>

      {/* Generated summary result */}
      {generatedSummary && (
        <GlassCard className="border-brand-200/50 bg-brand-50/40 p-4 dark:border-brand-500/20 dark:bg-brand-500/5">
          <div className="mb-2 flex items-center gap-2">
            <Icons.Sparkles className="h-4 w-4 text-brand-500" />
            <p className="text-xs font-bold">AI-Generated Summary</p>
          </div>
          <p className="text-xs leading-relaxed text-ink-600 dark:text-ink-300">{generatedSummary}</p>
          <div className="mt-3 flex gap-2">
            <Button size="sm" onClick={() => { onApplySummary(generatedSummary); setGeneratedSummary(''); }} icon={<Icons.Check className="h-3.5 w-3.5" />}>Apply</Button>
            <Button size="sm" variant="ghost" onClick={() => setGeneratedSummary('')}>Discard</Button>
          </div>
        </GlassCard>
      )}

      {/* Improve result */}
      {improveResult && (
        <GlassCard className="border-success-200/50 bg-success-50/40 p-4 dark:border-success-500/20 dark:bg-success-500/5">
          <div className="mb-3 flex items-center justify-center gap-6">
            <div className="text-center"><p className="font-display text-2xl font-extrabold text-warning-500">{improveResult.before}</p><p className="text-[10px] text-ink-400">Before</p></div>
            <Icons.ArrowRight className="h-5 w-5 text-brand-500" />
            <div className="text-center"><p className="font-display text-2xl font-extrabold text-success-500">{improveResult.after}</p><p className="text-[10px] text-ink-400">After</p></div>
          </div>
          <div className="space-y-1.5">
            {improveResult.changes.map((c) => <div key={c} className="flex items-center gap-2 text-[11px] text-ink-600 dark:text-ink-300"><Icons.CheckCircle className="h-3.5 w-3.5 text-success-500" />{c}</div>)}
          </div>
          <Button size="sm" variant="ghost" className="mt-3 w-full" onClick={() => setImproveResult(null)}>Dismiss</Button>
        </GlassCard>
      )}

      {/* Tabs */}
      <div className="flex gap-1 rounded-xl bg-ink-100 p-1 dark:bg-ink-800/60">
        {tabs.map((t) => {
          const Icon = (Icons as any)[t.icon];
          return (
            <button key={t.id} onClick={() => setTab(t.id)} className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg px-2 py-2 text-[11px] font-bold transition ${tab === t.id ? 'bg-white text-brand-600 shadow-sm dark:bg-ink-700 dark:text-brand-400' : 'text-ink-400 hover:text-ink-600 dark:hover:text-ink-200'}`}>
              <Icon className="h-3.5 w-3.5" />{t.label}
            </button>
          );
        })}
      </div>

      {/* Tab content */}
      {tab === 'ats' && (
        <div className="space-y-3">
          <Button size="sm" variant="ghost" className="w-full" onClick={runAnalysis} disabled={analyzing} icon={analyzing ? <Icons.Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Icons.RefreshCw className="h-3.5 w-3.5" />}>Re-run Analysis</Button>
          {checks.map((c) => (
            <div key={c.label}>
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-ink-600 dark:text-ink-300">{c.label}</span>
                <span className={`font-bold ${c.status === 'good' ? 'text-success-600' : c.status === 'warn' ? 'text-warning-600' : 'text-danger-600'}`}>{c.score}%</span>
              </div>
              <div className="mt-1"><ProgressBar value={c.score} size="sm" color={c.status === 'good' ? 'success' : c.status === 'warn' ? 'warning' : 'danger'} /></div>
              {c.suggestion && c.status !== 'good' && (
                <p className="mt-1 flex items-start gap-1 text-[10px] text-ink-400"><Icons.Info className="mt-0.5 h-3 w-3 shrink-0" />{c.suggestion}</p>
              )}
            </div>
          ))}
        </div>
      )}

      {tab === 'keywords' && (
        <div className="space-y-2">
          <p className="text-[11px] text-ink-400">Keywords relevant to <strong className="text-ink-600 dark:text-ink-300">{data.jobTitle}</strong>. Click to add missing ones.</p>
          {keywords.map((kw) => (
            <div key={kw.keyword} className={`glass-soft flex items-center gap-2 rounded-lg p-2.5 ${kw.found ? 'opacity-60' : ''}`}>
              {kw.found ? <Icons.CheckCircle className="h-4 w-4 text-success-500" /> : <Icons.Circle className="h-4 w-4 text-warning-500" />}
              <div className="flex-1">
                <p className="text-xs font-bold capitalize text-ink-700 dark:text-ink-200">{kw.keyword}</p>
                <p className="text-[10px] text-ink-400">{kw.category}</p>
              </div>
              {kw.found ? (
                <Badge variant="success" className="text-[10px]">Found</Badge>
              ) : applied.has(kw.keyword) ? (
                <Badge variant="brand" className="text-[10px]"><Icons.Check className="h-3 w-3" />Added</Badge>
              ) : (
                <button onClick={() => addKeyword(kw.keyword)} className="rounded-lg bg-brand-50 px-2 py-1 text-[10px] font-bold text-brand-600 transition hover:bg-brand-100 dark:bg-brand-500/10 dark:text-brand-400">+ Add</button>
              )}
            </div>
          ))}
        </div>
      )}

      {tab === 'grammar' && (
        <div className="space-y-2">
          {grammarIssues.length === 0 ? (
            <div className="flex flex-col items-center py-6 text-center">
              <Icons.CheckCircle className="mb-2 h-8 w-8 text-success-500" />
              <p className="text-sm font-bold text-success-600">No issues found!</p>
              <p className="text-[11px] text-ink-400">Your resume looks clean.</p>
            </div>
          ) : (
            grammarIssues.map((issue, i) => (
              <div key={i} className="glass-soft rounded-lg p-3">
                <div className="flex items-center gap-2">
                  <Badge variant={issue.type === 'grammar' ? 'danger' : issue.type === 'spelling' ? 'warning' : 'accent'} className="text-[10px]">{issue.type}</Badge>
                  <p className="text-[10px] text-ink-400">{issue.section}</p>
                </div>
                <p className="mt-1.5 text-xs text-ink-600 dark:text-ink-300">Found: <span className="font-bold text-danger-600">"{issue.text}"</span></p>
                <p className="text-xs text-ink-600 dark:text-ink-300">Fix: <span className="font-bold text-success-600">"{issue.suggestion}"</span></p>
                {applied.has(issue.text + issue.section) ? (
                  <Badge variant="success" className="mt-2 text-[10px]"><Icons.Check className="h-3 w-3" />Fixed</Badge>
                ) : (
                  <Button size="sm" variant="soft" className="mt-2" onClick={() => fixGrammar(issue)} icon={<Icons.Wrench className="h-3 w-3" />}>Fix Now</Button>
                )}
              </div>
            ))
          )}
        </div>
      )}

      {tab === 'improve' && (
        <div className="space-y-3">
          <GlassCard className="bg-gradient-brand-soft p-4">
            <div className="flex items-center gap-2 mb-2">
              <Icons.Wand2 className="h-5 w-5 text-brand-500" />
              <p className="text-xs font-bold">One-Click AI Resume Improvement</p>
            </div>
            <p className="text-[11px] text-ink-500 dark:text-ink-400">AI will automatically improve your resume by:</p>
            <ul className="mt-2 space-y-1.5">
              {['Rewriting weak phrases with strong action verbs', 'Adding quantified achievements to descriptions', 'Suggesting and adding missing keywords', 'Strengthening your professional summary', 'Fixing grammar and style issues'].map((item) => (
                <li key={item} className="flex items-start gap-2 text-[11px] text-ink-600 dark:text-ink-300"><Icons.Check className="mt-0.5 h-3 w-3 shrink-0 text-brand-500" />{item}</li>
              ))}
            </ul>
          </GlassCard>
          <Button onClick={runImprove} disabled={improving} className="w-full" icon={improving ? <Icons.Loader2 className="h-4 w-4 animate-spin" /> : <Icons.Wand2 className="h-4 w-4" />}>
            {improving ? 'AI Improving...' : 'Improve My Resume Now'}
          </Button>
        </div>
      )}
    </div>
  );
}

function ScoreGauge({ label, value, icon }: { label: string; value: number; icon: string }) {
  const Icon = (Icons as any)[icon];
  const color = value >= 80 ? '#22c55e' : value >= 60 ? '#3b82f6' : value >= 40 ? '#f59e0b' : '#ef4444';
  const status = value >= 80 ? 'Excellent' : value >= 60 ? 'Good' : value >= 40 ? 'Fair' : 'Needs Work';
  return (
    <div className="glass-card p-4 text-center">
      <Icon className="mx-auto mb-1.5 h-5 w-5" style={{ color }} />
      <div className="relative mx-auto flex h-20 w-20 items-center justify-center">
        <svg viewBox="0 0 40 40" className="h-full w-full -rotate-90">
          <circle cx="20" cy="20" r="16" fill="none" stroke="currentColor" strokeWidth="3.5" className="text-ink-200/50 dark:text-ink-800" />
          <circle cx="20" cy="20" r="16" fill="none" stroke={color} strokeWidth="3.5" strokeLinecap="round"
            strokeDasharray={`${(value / 100) * 100.5} 100.5`} className="transition-all duration-1000" />
        </svg>
        <div className="absolute"><p className="font-display text-xl font-extrabold" style={{ color }}>{value}</p></div>
      </div>
      <p className="mt-1 text-[10px] font-bold uppercase tracking-wider text-ink-400">{label}</p>
      <p className="text-[10px] font-semibold" style={{ color }}>{status}</p>
    </div>
  );
}
