import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { PageHeader, SectionCard } from '@/components/ui/Layout';
import { GlassCard } from '@/components/ui/GlassCard';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { assessmentQuestions, streamRecommendations } from '@/data/mockData';
import * as Icons from 'lucide-react';

type Phase = 'intro' | 'quiz' | 'analyzing' | 'results';

export function StudentAssessment() {
  const { setView } = useApp();
  const [phase, setPhase] = useState<Phase>('intro');
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showResult, setShowResult] = useState(false);

  const startQuiz = () => { setPhase('quiz'); setCurrentQ(0); setAnswers({}); };
  const answer = (qid: string, oid: string) => {
    const next = { ...answers, [qid]: oid };
    setAnswers(next);
    if (currentQ < assessmentQuestions.length - 1) {
      setCurrentQ(currentQ + 1);
    } else {
      setPhase('analyzing');
      setTimeout(() => { setPhase('results'); setShowResult(true); }, 2600);
    }
  };

  const q = assessmentQuestions[currentQ];
  const progress = phase === 'quiz' ? ((currentQ + 1) / assessmentQuestions.length) * 100 : phase === 'results' ? 100 : 0;

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <PageHeader title="AI Stream Assessment" subtitle="Discover your ideal stream after Class 10 with our AI-powered aptitude & interest assessment" />

      <GlassCard className="p-2">
        <ProgressBar value={progress} size="lg" color="brand" />
      </GlassCard>

      {/* Intro */}
      {phase === 'intro' && (
        <div className="space-y-6">
          <GlassCard className="relative overflow-hidden bg-gradient-brand-soft p-8 text-center">
            <div className="bg-grid absolute inset-0 opacity-30" />
            <div className="relative">
              <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-brand-500 to-accent-500 shadow-glow">
                <Icons.Compass className="h-10 w-10 text-white" />
              </div>
              <h3 className="font-display text-2xl font-extrabold text-ink-900 dark:text-white">Find Your Perfect Stream</h3>
              <p className="mx-auto mt-3 max-w-lg text-sm text-ink-600 dark:text-ink-300">
                Our AI analyzes your aptitude, interests, and personality across 8 scientifically-designed questions to recommend the best stream for you. Takes about 5 minutes.
              </p>
            </div>
          </GlassCard>

          <div className="grid gap-4 sm:grid-cols-3">
            {[{ icon: 'Brain', title: 'Aptitude', desc: 'Logical, analytical & technical reasoning' },
              { icon: 'Heart', title: 'Interest', desc: 'What subjects and fields excite you' },
              { icon: 'Users', title: 'Personality', desc: 'Work style and interpersonal traits' }].map((d) => {
              const Icon = (Icons as any)[d.icon];
              return (
                <GlassCard key={d.title} className="p-5">
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-brand-soft">
                    <Icon className="h-5 w-5 text-brand-600 dark:text-brand-400" />
                  </div>
                  <p className="font-display text-sm font-bold text-ink-900 dark:text-white">{d.title}</p>
                  <p className="mt-1 text-xs text-ink-500 dark:text-ink-400">{d.desc}</p>
                </GlassCard>
              );
            })}
          </div>

          <div className="flex justify-center">
            <Button size="lg" onClick={startQuiz} icon={<Icons.Rocket className="h-5 w-5" />}>Start Assessment</Button>
          </div>
        </div>
      )}

      {/* Quiz */}
      {phase === 'quiz' && q && (
        <GlassCard className="p-8 animate-fade-in">
          <div className="mb-6 flex items-center justify-between">
            <Badge variant="brand" icon={<Icons.HelpCircle className="h-3 w-3" />}>Question {currentQ + 1} of {assessmentQuestions.length}</Badge>
            <Badge variant={q.dimension === 'aptitude' ? 'brand' : q.dimension === 'interest' ? 'accent' : 'warning'}>{q.dimension}</Badge>
          </div>
          <h3 className="mb-6 font-display text-xl font-bold text-ink-900 dark:text-white">{q.text}</h3>
          <div className="space-y-3">
            {q.options.map((opt) => (
              <button key={opt.id} onClick={() => answer(q.id, opt.id)}
                className="glass-soft group flex w-full items-center gap-3 rounded-2xl p-4 text-left transition-all hover:shadow-md hover:ring-2 hover:ring-brand-500/40">
                <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-ink-200 text-sm font-bold text-ink-400 transition group-hover:border-brand-500 group-hover:bg-brand-500 group-hover:text-white dark:border-ink-700">
                  {opt.id.toUpperCase()}
                </span>
                <span className="text-sm font-medium text-ink-700 dark:text-ink-200">{opt.text}</span>
                <Icons.ChevronRight className="ml-auto h-4 w-4 text-ink-300 transition group-hover:translate-x-1 group-hover:text-brand-500" />
              </button>
            ))}
          </div>
          <div className="mt-6 flex justify-between">
            <Button variant="ghost" onClick={() => currentQ > 0 && setCurrentQ(currentQ - 1)} disabled={currentQ === 0} icon={<Icons.ArrowLeft className="h-4 w-4" />}>Previous</Button>
            <span className="text-xs text-ink-400">{Object.keys(answers).length} answered</span>
          </div>
        </GlassCard>
      )}

      {/* Analyzing */}
      {phase === 'analyzing' && (
        <GlassCard className="p-12 text-center">
          <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center">
            <div className="absolute h-24 w-24 animate-spin-slow rounded-full border-4 border-brand-200 border-t-brand-500" />
            <Icons.Brain className="h-10 w-10 text-brand-500" />
          </div>
          <h3 className="font-display text-xl font-extrabold text-ink-900 dark:text-white">AI is analyzing your responses...</h3>
          <p className="mt-2 text-sm text-ink-500 dark:text-ink-400">Processing aptitude scores, interest patterns, and personality traits</p>
          <div className="mx-auto mt-6 max-w-xs space-y-2">
            {['Analyzing aptitude dimensions...', 'Matching interest patterns...', 'Computing stream compatibility...'].map((t, i) => (
              <div key={t} className="flex items-center gap-2 text-xs text-ink-500 dark:text-ink-400" style={{ animationDelay: `${i * 600}ms`, opacity: 0, animation: 'fade-in 0.5s ease-out forwards' }}>
                <Icons.CheckCircle className="h-4 w-4 text-success-500" /> {t}
              </div>
            ))}
          </div>
        </GlassCard>
      )}

      {/* Results */}
      {phase === 'results' && (
        <div className="space-y-6">
          <GlassCard className="relative overflow-hidden bg-gradient-brand-soft p-8 text-center">
            <div className="bg-grid absolute inset-0 opacity-30" />
            <div className="relative">
              <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-success-500 to-accent-500 shadow-glow-success">
                <Icons.Check className="h-7 w-7 text-white" />
              </div>
              <h3 className="font-display text-2xl font-extrabold text-ink-900 dark:text-white">Your Assessment Results</h3>
              <p className="mt-2 text-sm text-ink-600 dark:text-ink-300">Based on your responses, here are your top stream recommendations</p>
            </div>
          </GlassCard>

          <div className="space-y-4">
            {streamRecommendations.map((rec, i) => {
              const Icon = (Icons as any)[rec.icon];
              return (
                <GlassCard key={rec.stream} className={`p-6 ${i === 0 ? 'ring-2 ring-brand-500/40 shadow-glow' : ''}`} hover>
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                    <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${rec.color} text-white shadow-lg`}>
                      <Icon className="h-7 w-7" />
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="font-display text-lg font-bold text-ink-900 dark:text-white">{rec.stream}</h4>
                        {i === 0 && <Badge variant="brand" icon={<Icons.Star className="h-3 w-3" />}>Best Match</Badge>}
                      </div>
                      <p className="mt-1 text-sm text-ink-500 dark:text-ink-400">{rec.description}</p>
                      <div className="mt-3"><ProgressBar value={rec.matchPercent} showLabel label="Match Score" color={rec.matchPercent > 85 ? 'success' : 'brand'} /></div>
                      <div className="mt-3 grid gap-3 sm:grid-cols-2">
                        <div>
                          <p className="mb-1.5 text-[10px] font-bold uppercase tracking-wider text-ink-400">Key Subjects</p>
                          <div className="flex flex-wrap gap-1.5">
                            {rec.subjects.map((s) => <Badge key={s} variant="neutral">{s}</Badge>)}
                          </div>
                        </div>
                        <div>
                          <p className="mb-1.5 text-[10px] font-bold uppercase tracking-wider text-ink-400">Career Paths</p>
                          <div className="flex flex-wrap gap-1.5">
                            {rec.careers.map((c) => <Badge key={c} variant="accent">{c}</Badge>)}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </GlassCard>
              );
            })}
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            <Button onClick={() => setView('student-roadmap')} icon={<Icons.Map className="h-4 w-4" />}>Build My Roadmap</Button>
            <Button variant="ghost" onClick={() => setView('student-careers')} icon={<Icons.Telescope className="h-4 w-4" />}>Explore Careers</Button>
            <Button variant="ghost" onClick={startQuiz} icon={<Icons.RotateCcw className="h-4 w-4" />}>Retake Assessment</Button>
          </div>
        </div>
      )}

      <Modal open={showResult} onClose={() => setShowResult(false)} title="Assessment Complete!" subtitle="Your AI-powered stream recommendation is ready"
        footer={<Button onClick={() => setShowResult(false)} className="w-full">View Results</Button>}>
        <div className="text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-accent-500 shadow-glow">
            <Icons.Sparkles className="h-8 w-8 text-white" />
          </div>
          <p className="text-sm text-ink-600 dark:text-ink-300">Our AI analyzed your aptitude, interests, and personality. Your best-match stream is <span className="font-bold text-brand-600 dark:text-brand-400">Science (PCM + CS) at 92%</span>.</p>
        </div>
      </Modal>
    </div>
  );
}
