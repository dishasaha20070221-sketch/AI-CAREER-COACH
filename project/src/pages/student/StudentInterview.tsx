import { useState } from 'react';
import { PageHeader, SectionCard } from '@/components/ui/Layout';
import { GlassCard } from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { interviewQuestions } from '@/data/mockData';
import * as Icons from 'lucide-react';

type Phase = 'setup' | 'question' | 'feedback' | 'complete';

export function StudentInterview() {
  const [phase, setPhase] = useState<Phase>('setup');
  const [mode, setMode] = useState<'text' | 'voice'>('text');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answer, setAnswer] = useState('');
  const [results, setResults] = useState<{ q: string; a: string; score: number; feedback: string }[]>([]);

  const questions = interviewQuestions.slice(0, 5);

  const start = () => { setPhase('question'); setCurrentIdx(0); setResults([]); setAnswer(''); };
  const submit = () => {
    const score = 60 + Math.floor(Math.random() * 35);
    const feedbacks = [
      'Strong answer. You used the STAR method well and included specific examples. Consider adding more quantifiable impact.',
      'Good structure. Your technical explanation was clear. Work on being more concise and adding a concrete example.',
      'Solid response. You demonstrated good understanding. Try to connect your answer back to the role you\'re applying for.',
      'Great answer with clear reasoning. Your example was relevant and well-explained. Excellent communication.',
    ];
    const newResult = { q: questions[currentIdx].question, a: answer, score, feedback: feedbacks[currentIdx % feedbacks.length] };
    const newResults = [...results, newResult];
    setResults(newResults);
    setAnswer('');
    if (currentIdx < questions.length - 1) { setCurrentIdx(currentIdx + 1); }
    else { setPhase('complete'); }
  };

  const avgScore = Math.round(results.reduce((s, r) => s + r.score, 0) / (results.length || 1));

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <PageHeader title="AI Mock Interviews" subtitle="Practice with AI in text or voice. Get instant feedback on your responses" />

      {phase === 'setup' && (
        <div className="space-y-6">
          <GlassCard className="relative overflow-hidden bg-gradient-brand-soft p-8 text-center">
            <div className="bg-grid absolute inset-0 opacity-30" />
            <div className="relative">
              <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-brand-500 to-accent-500 shadow-glow">
                <Icons.Mic className="h-10 w-10 text-white" />
              </div>
              <h3 className="font-display text-2xl font-extrabold text-ink-900 dark:text-white">Ready to practice?</h3>
              <p className="mx-auto mt-2 max-w-md text-sm text-ink-600 dark:text-ink-300">Choose your interview mode. You'll get 5 questions with instant AI feedback and a performance score.</p>
            </div>
          </GlassCard>

          <div className="grid gap-4 sm:grid-cols-2">
            <GlassCard hover className="p-6" >
              <div onClick={() => { setMode('text'); start(); }}>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-accent-500 text-white shadow-lg"><Icons.MessageSquare className="h-6 w-6" /></div>
                <h3 className="mt-3 font-display text-lg font-bold">Text Interview</h3>
                <p className="mt-1 text-sm text-ink-500 dark:text-ink-400">Type your answers. Great for practicing structure and content.</p>
                <Button className="mt-4 w-full" icon={<Icons.ArrowRight className="h-4 w-4" />}>Start Text Interview</Button>
              </div>
            </GlassCard>
            <GlassCard hover className="p-6" >
              <div onClick={() => { setMode('voice'); start(); }}>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-accent-500 to-success-500 text-white shadow-lg"><Icons.Mic className="h-6 w-6" /></div>
                <h3 className="mt-3 font-display text-lg font-bold">Voice Interview</h3>
                <p className="mt-1 text-sm text-ink-500 dark:text-ink-400">Speak your answers. Practice tone, pace, and confidence.</p>
                <Button className="mt-4 w-full" variant="soft" icon={<Icons.Mic className="h-4 w-4" />}>Start Voice Interview</Button>
              </div>
            </GlassCard>
          </div>

          <SectionCard title="Question Categories" icon="Library">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[{ l: 'Technical', c: 3, i: 'Code2' }, { l: 'Behavioral', c: 2, i: 'Users' }, { l: 'HR', c: 2, i: 'User' }, { l: 'System Design', c: 1, i: 'Layers' }].map((cat) => {
                const Icon = (Icons as any)[cat.i];
                return <div key={cat.l} className="glass-soft rounded-xl p-3 text-center"><Icon className="mx-auto h-5 w-5 text-brand-500" /><p className="mt-1.5 text-xs font-bold">{cat.l}</p><p className="text-[10px] text-ink-400">{cat.c} questions</p></div>;
              })}
            </div>
          </SectionCard>
        </div>
      )}

      {phase === 'question' && (
        <GlassCard className="p-8">
          <div className="mb-6 flex items-center justify-between">
            <Badge variant="brand">Question {currentIdx + 1} of {questions.length}</Badge>
            <Badge variant={questions[currentIdx].difficulty === 'Easy' ? 'success' : 'warning'}>{questions[currentIdx].difficulty}</Badge>
          </div>
          <ProgressBar value={((currentIdx + 1) / questions.length) * 100} size="sm" />
          <div className="mt-6">
            <div className="mb-2 flex items-center gap-2"><Icons.HelpCircle className="h-5 w-5 text-brand-500" /><span className="text-xs font-bold uppercase text-ink-400">{questions[currentIdx].category}</span></div>
            <h3 className="font-display text-lg font-bold text-ink-900 dark:text-white">{questions[currentIdx].question}</h3>
          </div>

          {mode === 'voice' ? (
            <div className="mt-6 flex flex-col items-center gap-4">
              <button className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-accent-500 text-white shadow-glow transition hover:scale-110">
                <Icons.Mic className="h-8 w-8 animate-pulse-soft" />
              </button>
              <p className="text-sm text-ink-500">Tap to record your answer</p>
              <div className="flex items-end gap-1 h-12">
                {[40, 65, 30, 80, 55, 90, 45, 70, 35, 60].map((h, i) => <div key={i} className="w-1.5 rounded-full bg-brand-500 animate-pulse-soft" style={{ height: `${h}px`, animationDelay: `${i * 100}ms` }} />)}
              </div>
            </div>
          ) : (
            <div className="mt-6">
              <textarea className="input-field min-h-[120px] resize-none" placeholder="Type your answer here... Use the STAR method for behavioral questions." value={answer} onChange={(e) => setAnswer(e.target.value)} />
              <p className="mt-1 text-xs text-ink-400">{answer.length} characters · Aim for 200-400</p>
            </div>
          )}

          <div className="mt-6 flex justify-between">
            <Button variant="ghost" onClick={() => setPhase('setup')}>Exit</Button>
            <Button onClick={submit} disabled={mode === 'text' && !answer.trim()} icon={<Icons.Send className="h-4 w-4" />}>Submit Answer</Button>
          </div>
        </GlassCard>
      )}

      {phase === 'complete' && (
        <div className="space-y-6">
          <GlassCard className="relative overflow-hidden bg-gradient-brand-soft p-8 text-center">
            <div className="bg-grid absolute inset-0 opacity-30" />
            <div className="relative">
              <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-success-500 to-accent-500 shadow-glow-success"><Icons.Check className="h-8 w-8 text-white" /></div>
              <h3 className="font-display text-2xl font-extrabold text-ink-900 dark:text-white">Interview Complete!</h3>
              <p className="mt-4 font-display text-5xl font-extrabold gradient-text-soft">{avgScore}<span className="text-xl text-ink-400">/100</span></p>
              <p className="mt-1 text-sm text-ink-500">Overall Performance Score</p>
              <Badge variant={avgScore > 80 ? 'success' : 'warning'} className="mt-3">{avgScore > 80 ? 'Excellent — interview ready!' : 'Good — keep practicing'}</Badge>
            </div>
          </GlassCard>

          <SectionCard title="Question-by-Question Feedback" icon="MessageSquare">
            <div className="space-y-4">
              {results.map((r, i) => (
                <div key={i} className="glass-soft rounded-2xl p-4">
                  <div className="flex items-center justify-between">
                    <p className="flex items-center gap-2 text-sm font-bold text-ink-800 dark:text-ink-100"><Icons.HelpCircle className="h-4 w-4 text-brand-500" />Q{i + 1}</p>
                    <Badge variant={r.score > 80 ? 'success' : r.score > 65 ? 'warning' : 'danger'}>{r.score}/100</Badge>
                  </div>
                  <p className="mt-2 text-xs text-ink-500 dark:text-ink-400">{r.q}</p>
                  <p className="mt-2 text-sm text-ink-700 dark:text-ink-200"><span className="font-semibold">Your answer: </span>{r.a || '(voice response transcribed)'}</p>
                  <div className="mt-2 flex gap-2 rounded-lg bg-brand-50/50 p-2.5 dark:bg-brand-500/5"><Icons.Sparkles className="h-4 w-4 shrink-0 text-brand-500" /><p className="text-xs text-ink-600 dark:text-ink-300">{r.feedback}</p></div>
                </div>
              ))}
            </div>
          </SectionCard>

          <div className="flex justify-center gap-3">
            <Button onClick={start} icon={<Icons.RotateCcw className="h-4 w-4" />}>Practice Again</Button>
            <Button variant="ghost" onClick={() => setPhase('setup')} icon={<Icons.Home className="h-4 w-4" />}>Back to Setup</Button>
          </div>
        </div>
      )}
    </div>
  );
}
