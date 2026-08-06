import { useState } from 'react';
import { PageHeader, StatCard, SectionCard } from '@/components/ui/Layout';
import { GlassCard } from '@/components/ui/GlassCard';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { mentorStudents } from '@/data/mockData';
import * as Icons from 'lucide-react';
import type { MentorStudent } from '@/types';

const statusColor: Record<string, 'success' | 'warning' | 'danger'> = { 'on-track': 'success', 'needs-attention': 'danger', 'excelling': 'brand' as any };

export function MentorDashboard() {
  const [selected, setSelected] = useState<MentorStudent | null>(null);
  const students = mentorStudents;
  const onTrack = students.filter((s) => s.status === 'on-track').length;
  const excelling = students.filter((s) => s.status === 'excelling').length;
  const needsAttention = students.filter((s) => s.status === 'needs-attention').length;
  const avgProgress = Math.round(students.reduce((s, st) => s + st.progress, 0) / students.length);

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <PageHeader title="Mentor Overview" subtitle={`Managing ${students.length} students`}
        action={<Button icon={<Icons.CalendarPlus className="h-4 w-4" />}>Schedule Session</Button>} />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard icon="Users" label="Total Students" value={students.length} color="brand" delay={0} />
        <StatCard icon="TrendingUp" label="Avg Progress" value={`${avgProgress}%`} color="success" delay={80} />
        <StatCard icon="Star" label="Excelling" value={excelling} color="accent" delay={160} />
        <StatCard icon="AlertCircle" label="Need Attention" value={needsAttention} color="warning" delay={240} />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <SectionCard title="Your Students" subtitle="Click to view detailed progress" icon="Users"
            action={<Button size="sm" variant="ghost">View All</Button>}>
            <div className="space-y-3">
              {students.map((s) => (
                <GlassCard key={s.id} hover className="p-4" >
                  <div onClick={() => setSelected(s)}>
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-accent-500 text-sm font-bold text-white shadow-lg">{s.avatar}</div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between">
                          <p className="font-display text-sm font-bold">{s.name}</p>
                          <Badge variant={statusColor[s.status]}>{s.status.replace('-', ' ')}</Badge>
                        </div>
                        <p className="text-[11px] text-ink-400">{s.stream} · {s.career}</p>
                        <div className="mt-2"><ProgressBar value={s.progress} size="sm" color={s.progress > 75 ? 'success' : s.progress > 50 ? 'brand' : 'warning'} /></div>
                      </div>
                    </div>
                  </div>
                </GlassCard>
              ))}
            </div>
          </SectionCard>
        </div>

        <div className="space-y-6">
          <SectionCard title="Upcoming Sessions" icon="CalendarDays">
            <div className="space-y-2.5">
              {students.filter((s) => s.nextSession).slice(0, 4).map((s) => (
                <div key={s.id} className="glass-soft rounded-xl p-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2"><div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-brand-soft text-xs font-bold text-brand-600">{s.avatar}</div><div><p className="text-xs font-bold">{s.name}</p><p className="text-[10px] text-ink-400">{s.nextSession}</p></div></div>
                    <Icons.Video className="h-4 w-4 text-brand-500" />
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Quick Actions" icon="Zap">
            <div className="grid grid-cols-2 gap-2">
              {[{ icon: 'CalendarPlus', l: 'Schedule' }, { icon: 'FileText', l: 'Review Resume' }, { icon: 'MessageSquare', l: 'Feedback' }, { icon: 'BarChart3', l: 'Reports' }].map((a) => {
                const Icon = (Icons as any)[a.icon];
                return <button key={a.l} className="glass-soft flex flex-col items-center gap-1.5 rounded-xl p-3 transition hover:shadow-md"><Icon className="h-5 w-5 text-brand-500" /><span className="text-[11px] font-semibold">{a.l}</span></button>;
              })}
            </div>
          </SectionCard>
        </div>
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)} title={selected?.name} subtitle={selected?.career} size="lg"
        footer={<div className="flex gap-2"><Button icon={<Icons.Video className="h-4 w-4" />}>Start Session</Button><Button variant="ghost" icon={<Icons.MessageSquare className="h-4 w-4" />}>Send Feedback</Button></div>}>
        {selected && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[{ l: 'Progress', v: `${selected.progress}%` }, { l: 'Goals Done', v: selected.goalsCompleted }, { l: 'Last Session', v: selected.lastSession }, { l: 'Next Session', v: selected.nextSession || '—' }].map((s) => <div key={s.l} className="glass-soft rounded-xl p-3"><p className="text-sm font-bold">{s.v}</p><p className="text-[10px] text-ink-400">{s.l}</p></div>)}
            </div>
            <div><ProgressBar value={selected.progress} showLabel label="Overall Progress" color="brand" /></div>
            <div className="glass-soft rounded-xl p-4"><p className="text-xs font-bold text-ink-400 uppercase mb-1">Student Status</p><p className="text-sm">{selected.status === 'excelling' ? 'This student is excelling and ahead of schedule.' : selected.status === 'needs-attention' ? 'This student needs attention — progress is below average.' : 'This student is on track with their roadmap.'}</p></div>
          </div>
        )}
      </Modal>
    </div>
  );
}

export function MentorStudents() {
  const [search, setSearch] = useState('');
  const filtered = mentorStudents.filter((s) => s.name.toLowerCase().includes(search.toLowerCase()));
  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <PageHeader title="My Students" subtitle="All assigned students and their progress"
        action={<div className="relative"><Icons.Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" /><input className="input-field w-48 pl-10" placeholder="Search students..." value={search} onChange={(e) => setSearch(e.target.value)} /></div>} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((s, i) => (
          <GlassCard key={s.id} hover className="animate-fade-in p-5" >
            <div style={{ animationDelay: `${i * 60}ms` }}>
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-accent-500 text-sm font-bold text-white shadow-lg">{s.avatar}</div>
                <div className="flex-1"><p className="font-display text-sm font-bold">{s.name}</p><p className="text-[11px] text-ink-400">{s.stream}</p></div>
                <Badge variant={statusColor[s.status]}>{s.status.replace('-', ' ')}</Badge>
              </div>
              <div className="mt-3"><ProgressBar value={s.progress} showLabel label="Progress" size="sm" color={s.progress > 75 ? 'success' : 'brand'} /></div>
              <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                <div className="glass-soft rounded-lg p-2"><p className="text-[10px] text-ink-400">Goals Done</p><p className="font-bold">{s.goalsCompleted}</p></div>
                <div className="glass-soft rounded-lg p-2"><p className="text-[10px] text-ink-400">Next Session</p><p className="font-bold">{s.nextSession || '—'}</p></div>
              </div>
              <p className="mt-2 text-xs text-ink-400">Career: <span className="font-semibold text-ink-700 dark:text-ink-200">{s.career}</span></p>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}

export function MentorSessions() {
  const sessions = [
    { id: 1, student: 'Aarav Sharma', avatar: 'AS', date: 'Aug 4, 2026', time: '4:00 PM', topic: 'Career Roadmap Review', status: 'upcoming' },
    { id: 2, student: 'Diya Patel', avatar: 'DP', date: 'Aug 3, 2026', time: '2:00 PM', topic: 'NEET Prep Strategy', status: 'upcoming' },
    { id: 3, student: 'Ananya Rao', avatar: 'AR', date: 'Jul 28, 2026', time: '5:00 PM', topic: 'Data Science Path', status: 'completed' },
    { id: 4, student: 'Kabir Singh', avatar: 'KS', date: 'Aug 5, 2026', time: '3:00 PM', topic: 'CA Foundation Plan', status: 'upcoming' },
    { id: 5, student: 'Ishita Verma', avatar: 'IV', date: 'Jul 27, 2026', time: '11:00 AM', topic: 'AI Research Discussion', status: 'completed' },
  ];
  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <PageHeader title="Sessions" subtitle="Schedule and manage mentoring sessions"
        action={<Button icon={<Icons.CalendarPlus className="h-4 w-4" />}>New Session</Button>} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {sessions.map((s, i) => (
          <GlassCard key={s.id} className="animate-fade-in p-5" >
            <div style={{ animationDelay: `${i * 60}ms` }}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-brand-soft text-xs font-bold text-brand-600">{s.avatar}</div><div><p className="text-sm font-bold">{s.student}</p><p className="text-[10px] text-ink-400">{s.date} · {s.time}</p></div></div>
                <Badge variant={s.status === 'upcoming' ? 'brand' : 'success'}>{s.status}</Badge>
              </div>
              <p className="mt-3 text-sm text-ink-600 dark:text-ink-300">{s.topic}</p>
              <div className="mt-3 flex gap-2">
                {s.status === 'upcoming' ? <><Button size="sm" className="flex-1" icon={<Icons.Video className="h-3.5 w-3.5" />}>Join</Button><Button size="sm" variant="ghost">Reschedule</Button></> : <Button size="sm" variant="soft" className="flex-1" icon={<Icons.FileText className="h-3.5 w-3.5" />}>View Notes</Button>}
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}

export function MentorResumes() {
  const reviews = [
    { id: 1, student: 'Aarav Sharma', avatar: 'AS', score: 72, status: 'pending', submitted: '2 days ago' },
    { id: 2, student: 'Ishita Verma', avatar: 'IV', score: 82, status: 'reviewed', submitted: '5 days ago' },
    { id: 3, student: 'Rohan Das', avatar: 'RD', score: 68, status: 'pending', submitted: '1 day ago' },
    { id: 4, student: 'Sneha Iyer', avatar: 'SI', score: 90, status: 'reviewed', submitted: '1 week ago' },
  ];
  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <PageHeader title="Resume Reviews" subtitle="Review and provide feedback on student resumes" />
      <div className="grid gap-4 sm:grid-cols-2">
        {reviews.map((r, i) => (
          <GlassCard key={r.id} className="animate-fade-in p-5" >
            <div style={{ animationDelay: `${i * 60}ms` }}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3"><div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-accent-500 text-sm font-bold text-white">{r.avatar}</div><div><p className="font-display text-sm font-bold">{r.student}</p><p className="text-[11px] text-ink-400">Submitted {r.submitted}</p></div></div>
                <div className="text-right"><p className="font-display text-2xl font-extrabold gradient-text-soft">{r.score}</p><p className="text-[10px] text-ink-400">ATS score</p></div>
              </div>
              <div className="mt-3"><ProgressBar value={r.score} size="sm" color={r.score > 80 ? 'success' : r.score > 65 ? 'warning' : 'danger'} /></div>
              <div className="mt-3 flex gap-2">
                {r.status === 'pending' ? <><Button size="sm" className="flex-1" icon={<Icons.Eye className="h-3.5 w-3.5" />}>Review Now</Button><Button size="sm" variant="ghost">Decline</Button></> : <Button size="sm" variant="soft" className="flex-1" icon={<Icons.CheckCircle className="h-3.5 w-3.5" />}>Reviewed — View Feedback</Button>}
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}

export function MentorFeedback() {
  const [feedback, setFeedback] = useState('');
  const [student, setStudent] = useState('Aarav Sharma');
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <PageHeader title="Provide Feedback" subtitle="Share your expert guidance with students" />
      <SectionCard title="New Feedback" icon="MessageSquare">
        <div className="space-y-4">
          <div><label className="mb-1.5 block text-xs font-semibold">Student</label><select className="input-field" value={student} onChange={(e) => setStudent(e.target.value)}>{mentorStudents.map((s) => <option key={s.id}>{s.name}</option>)}</select></div>
          <div><label className="mb-1.5 block text-xs font-semibold">Feedback Type</label><div className="flex gap-2">{['Progress', 'Resume', 'Interview', 'General'].map((t) => <button key={t} className="chip bg-brand-50 text-brand-700 dark:bg-brand-500/10 dark:text-brand-300">{t}</button>)}</div></div>
          <div><label className="mb-1.5 block text-xs font-semibold">Your Feedback</label><textarea className="input-field min-h-[150px] resize-none" placeholder="Provide detailed, constructive feedback..." value={feedback} onChange={(e) => setFeedback(e.target.value)} /></div>
          <div className="flex gap-2"><Button icon={<Icons.Send className="h-4 w-4" />}>Send Feedback</Button><Button variant="ghost" icon={<Icons.Sparkles className="h-4 w-4" />}>AI Suggest</Button></div>
        </div>
      </SectionCard>

      <SectionCard title="Recent Feedback" icon="History">
        <div className="space-y-3">
          {[
            { student: 'Aarav Sharma', avatar: 'AS', text: 'Great progress on DSA! Focus next on System Design basics before placement season.', date: 'Jul 25' },
            { student: 'Diya Patel', avatar: 'DP', text: 'Your NEET prep is on track. Increase Biology practice to 3 hours/day.', date: 'Jul 22' },
            { student: 'Ishita Verma', avatar: 'IV', text: 'Excellent ML project! Consider publishing your findings as a research paper.', date: 'Jul 18' },
          ].map((f, i) => (
            <div key={i} className="glass-soft rounded-xl p-4">
              <div className="flex items-center gap-2"><div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-brand-soft text-xs font-bold text-brand-600">{f.avatar}</div><p className="text-sm font-bold">{f.student}</p><span className="ml-auto text-[10px] text-ink-400">{f.date}</span></div>
              <p className="mt-2 text-sm text-ink-600 dark:text-ink-300">{f.text}</p>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}

export function MentorProgress() {
  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <PageHeader title="Progress Monitor" subtitle="Track all your students' progress at a glance" />
      <SectionCard title="Student Progress Overview" icon="TrendingUp">
        <div className="space-y-4">
          {mentorStudents.map((s) => (
            <div key={s.id} className="glass-soft rounded-xl p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-accent-500 text-xs font-bold text-white">{s.avatar}</div><div><p className="text-sm font-bold">{s.name}</p><p className="text-[11px] text-ink-400">{s.career}</p></div></div>
                <div className="flex items-center gap-3"><span className="text-sm font-bold">{s.progress}%</span><Badge variant={statusColor[s.status]}>{s.status.replace('-', ' ')}</Badge></div>
              </div>
              <div className="mt-3"><ProgressBar value={s.progress} size="sm" color={s.progress > 75 ? 'success' : 'brand'} /></div>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
