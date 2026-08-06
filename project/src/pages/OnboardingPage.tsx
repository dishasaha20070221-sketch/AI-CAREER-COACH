import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Button } from '@/components/ui/Button';
import { ProgressBar } from '@/components/ui/ProgressBar';
import * as Icons from 'lucide-react';

const steps = ['Welcome', 'About You', 'Education', 'Goals', 'Ready'];

export function OnboardingPage() {
  const { user, setView } = useApp();
  const [step, setStep] = useState(0);
  const [data, setData] = useState({ classLevel: 'Class 12', stream: '', targetCareer: '', learningStyle: 'visual' });

  if (!user) return null;

  const next = () => (step < steps.length - 1 ? setStep(step + 1) : setView('student-dashboard'));
  const back = () => (step > 0 ? setStep(step - 1) : null);

  return (
    <div className="flex min-h-screen items-center justify-center bg-ink-50 bg-mesh-light p-4 dark:bg-ink-950 dark:bg-mesh-dark">
      <div className="w-full max-w-2xl animate-fade-in-scale">
        <div className="mb-6 flex items-center justify-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-accent-500 shadow-glow">
            <Icons.Sparkles className="h-5 w-5 text-white" />
          </div>
          <span className="font-display text-lg font-bold text-ink-900 dark:text-white">CareerVerse AI</span>
        </div>

        <div className="glass-card p-8">
          {/* Progress */}
          <div className="mb-8">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-ink-400">Onboarding · Step {step + 1} of {steps.length}</span>
              <span className="text-xs font-bold text-brand-600 dark:text-brand-400">{steps[step]}</span>
            </div>
            <ProgressBar value={((step + 1) / steps.length) * 100} />
          </div>

          {/* Step content */}
          {step === 0 && (
            <div className="text-center animate-fade-in">
              <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-brand-500 to-accent-500 shadow-glow">
                <Icons.Rocket className="h-10 w-10 text-white" />
              </div>
              <h2 className="font-display text-2xl font-extrabold text-ink-900 dark:text-white">Welcome, {user.name.split(' ')[0]}!</h2>
              <p className="mx-auto mt-3 max-w-md text-ink-500 dark:text-ink-400">
                Let's set up your profile so our AI can build a personalized career roadmap just for you. This takes about 2 minutes.
              </p>
              <div className="mt-6 grid grid-cols-3 gap-3">
                {['Compass', 'Map', 'Trophy'].map((icon, i) => {
                  const Icon = (Icons as any)[icon];
                  return (
                    <div key={icon} className="glass-soft rounded-2xl p-4">
                      <Icon className="mx-auto h-6 w-6 text-brand-500" />
                      <p className="mt-2 text-[10px] font-medium text-ink-500">{['Assess', 'Plan', 'Achieve'][i]}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="animate-fade-in space-y-4">
              <h2 className="font-display text-xl font-extrabold text-ink-900 dark:text-white">Tell us about you</h2>
              <div>
                <label className="mb-2 block text-xs font-semibold text-ink-600 dark:text-ink-300">Current Class Level</label>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {['Class 10', 'Class 11', 'Class 12', '1st Year', '2nd Year', 'Final Year'].map((c) => (
                    <button key={c} onClick={() => setData({ ...data, classLevel: c })}
                      className={`rounded-xl border p-3 text-sm font-semibold transition ${data.classLevel === c ? 'border-brand-500 bg-brand-50 text-brand-700 dark:bg-brand-500/10 dark:text-brand-300' : 'border-ink-200 text-ink-600 hover:border-brand-300 dark:border-ink-700 dark:text-ink-300'}`}>
                      {c}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="mb-2 block text-xs font-semibold text-ink-600 dark:text-ink-300">Preferred Learning Style</label>
                <div className="grid grid-cols-3 gap-2">
                  {[{ id: 'visual', label: 'Visual', icon: 'Eye' }, { id: 'reading', label: 'Reading', icon: 'BookOpen' }, { id: 'hands', label: 'Hands-on', icon: 'Wrench' }].map((s) => {
                    const Icon = (Icons as any)[s.icon];
                    return (
                      <button key={s.id} onClick={() => setData({ ...data, learningStyle: s.id })}
                        className={`flex flex-col items-center gap-1.5 rounded-xl border p-3 transition ${data.learningStyle === s.id ? 'border-brand-500 bg-brand-50 dark:bg-brand-500/10' : 'border-ink-200 hover:border-brand-300 dark:border-ink-700'}`}>
                        <Icon className="h-5 w-5 text-brand-500" />
                        <span className="text-xs font-semibold">{s.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="animate-fade-in space-y-4">
              <h2 className="font-display text-xl font-extrabold text-ink-900 dark:text-white">Your education path</h2>
              <div>
                <label className="mb-2 block text-xs font-semibold text-ink-600 dark:text-ink-300">Stream / Field</label>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {['Science (PCM+CS)', 'Science (PCB)', 'Commerce', 'Arts/Humanities', 'Diploma', 'Other'].map((s) => (
                    <button key={s} onClick={() => setData({ ...data, stream: s })}
                      className={`rounded-xl border p-3 text-sm font-semibold transition ${data.stream === s ? 'border-brand-500 bg-brand-50 text-brand-700 dark:bg-brand-500/10 dark:text-brand-300' : 'border-ink-200 text-ink-600 hover:border-brand-300 dark:border-ink-700 dark:text-ink-300'}`}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="mb-2 block text-xs font-semibold text-ink-600 dark:text-ink-300">Dream Career (optional)</label>
                <input className="input-field" placeholder="e.g. Software Engineer, Doctor, Designer..." value={data.targetCareer} onChange={(e) => setData({ ...data, targetCareer: e.target.value })} />
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="animate-fade-in space-y-4">
              <h2 className="font-display text-xl font-extrabold text-ink-900 dark:text-white">What are your goals?</h2>
              <p className="text-sm text-ink-500 dark:text-ink-400">Select what matters most to you. This helps us personalize your roadmap.</p>
              <div className="space-y-2">
                {[
                  { icon: 'TrendingUp', label: 'High salary & growth', desc: 'Maximize earning potential' },
                  { icon: 'Heart', label: 'Work I\'m passionate about', desc: 'Align with interests' },
                  { icon: 'Globe', label: 'Global opportunities', desc: 'Work abroad or remotely' },
                  { icon: 'Lightbulb', label: 'Innovation & impact', desc: 'Cutting-edge, meaningful work' },
                  { icon: 'Shield', label: 'Stability & security', desc: 'Reliable, long-term career' },
                ].map((g) => {
                  const Icon = (Icons as any)[g.icon];
                  return (
                    <label key={g.label} className="glass-soft flex cursor-pointer items-center gap-3 rounded-xl p-3 transition hover:shadow-md">
                      <input type="checkbox" className="rounded border-ink-300 text-brand-500" defaultChecked />
                      <Icon className="h-5 w-5 text-brand-500" />
                      <div className="flex-1">
                        <p className="text-sm font-bold text-ink-800 dark:text-ink-100">{g.label}</p>
                        <p className="text-[11px] text-ink-400">{g.desc}</p>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="animate-fade-in text-center">
              <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-success-500 to-accent-500 shadow-glow-success">
                <Icons.Check className="h-10 w-10 text-white" />
              </div>
              <h2 className="font-display text-2xl font-extrabold text-ink-900 dark:text-white">You're all set, {user.name.split(' ')[0]}!</h2>
              <p className="mx-auto mt-3 max-w-md text-ink-500 dark:text-ink-400">
                Our AI is ready to guide you. Take your first career assessment, explore careers, and build your personalized roadmap.
              </p>
              <div className="mt-6 grid grid-cols-3 gap-3">
                {[{ icon: 'Compass', label: 'Take Assessment' }, { icon: 'Telescope', label: 'Explore Careers' }, { icon: 'Map', label: 'View Roadmap' }].map((a) => {
                  const Icon = (Icons as any)[a.icon];
                  return (
                    <button key={a.label} onClick={() => setView(a.label.includes('Assess') ? 'student-assessment' : a.label.includes('Explore') ? 'student-careers' : 'student-roadmap')}
                      className="glass-soft group rounded-2xl p-4 transition hover:shadow-md">
                      <Icon className="mx-auto h-6 w-6 text-brand-500 transition-transform group-hover:scale-110" />
                      <p className="mt-2 text-[10px] font-semibold text-ink-600 dark:text-ink-300">{a.label}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Nav buttons */}
          <div className="mt-8 flex items-center justify-between">
            <Button variant="ghost" onClick={back} disabled={step === 0} icon={<Icons.ArrowLeft className="h-4 w-4" />}>Back</Button>
            {step < 4 ? (
              <Button onClick={next} icon={<Icons.ArrowRight className="h-4 w-4" />}>Continue</Button>
            ) : (
              <Button onClick={() => setView('student-dashboard')} icon={<Icons.Rocket className="h-4 w-4" />}>Go to Dashboard</Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
