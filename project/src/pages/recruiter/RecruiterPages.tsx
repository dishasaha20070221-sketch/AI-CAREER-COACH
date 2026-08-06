import { useState } from 'react';
import { PageHeader, StatCard, SectionCard } from '@/components/ui/Layout';
import { GlassCard } from '@/components/ui/GlassCard';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { applicants as initialApplicants } from '@/data/mockData';
import * as Icons from 'lucide-react';
import type { RecruiterApplicant } from '@/types';

const statusColor: Record<string, 'neutral' | 'brand' | 'warning' | 'success' | 'danger'> = {
  new: 'neutral', shortlisted: 'brand', interview: 'warning', offered: 'success', rejected: 'danger',
};

export function RecruiterDashboard() {
  const [selected, setSelected] = useState<RecruiterApplicant | null>(null);
  const [applicants, setApplicants] = useState(initialApplicants);
  const newCount = applicants.filter((a) => a.status === 'new').length;
  const shortlisted = applicants.filter((a) => a.status === 'shortlisted').length;
  const offered = applicants.filter((a) => a.status === 'offered').length;

  const updateStatus = (id: string, status: RecruiterApplicant['status']) => {
    setApplicants(applicants.map((a) => a.id === id ? { ...a, status } : a));
    setSelected(null);
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <PageHeader title="Recruiter Overview" subtitle="Manage your hiring pipeline at TechNova Inc."
        action={<Button icon={<Icons.Plus className="h-4 w-4" />}>Post New Job</Button>} />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard icon="Briefcase" label="Active Jobs" value="4" color="brand" delay={0} />
        <StatCard icon="Users" label="Total Applicants" value={applicants.length} color="accent" delay={80} />
        <StatCard icon="CheckSquare" label="Shortlisted" value={shortlisted} color="warning" delay={160} />
        <StatCard icon="Trophy" label="Offered" value={offered} color="success" delay={240} />
      </div>

      {/* Pipeline */}
      <SectionCard title="Hiring Pipeline" subtitle="Applicants by stage" icon="GitBranch">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          {[
            { stage: 'New', count: newCount, color: 'neutral', icon: 'Inbox' },
            { stage: 'Shortlisted', count: shortlisted, color: 'brand', icon: 'Star' },
            { stage: 'Interview', count: applicants.filter((a) => a.status === 'interview').length, color: 'warning', icon: 'Video' },
            { stage: 'Offered', count: offered, color: 'success', icon: 'Trophy' },
            { stage: 'Rejected', count: applicants.filter((a) => a.status === 'rejected').length, color: 'danger', icon: 'XCircle' },
          ].map((p) => {
            const Icon = (Icons as any)[p.icon];
            return (
              <div key={p.stage} className="glass-soft rounded-2xl p-4 text-center">
                <div className={`mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-${p.color}-100 text-${p.color}-600 dark:bg-${p.color}-500/15`}><Icon className="h-5 w-5" /></div>
                <p className="mt-2 font-display text-2xl font-extrabold">{p.count}</p>
                <p className="text-[10px] text-ink-400">{p.stage}</p>
              </div>
            );
          })}
        </div>
      </SectionCard>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <SectionCard title="Recent Applicants" subtitle="Click to review" icon="Users">
            <div className="space-y-3">
              {applicants.map((a) => (
                <GlassCard key={a.id} hover className="p-4" >
                  <div onClick={() => setSelected(a)}>
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-accent-500 text-sm font-bold text-white">{a.avatar}</div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between">
                          <p className="font-display text-sm font-bold">{a.name}</p>
                          <Badge matchPct={a.matchPercent}>{a.matchPercent}% match</Badge>
                        </div>
                        <p className="text-[11px] text-ink-400">{a.jobTitle} · Applied {a.appliedDate}</p>
                        <div className="mt-1.5 flex items-center gap-2"><Badge variant={statusColor[a.status]}>{a.status}</Badge><span className="text-[10px] text-ink-400">Resume: {a.resumeScore}/100</span></div>
                      </div>
                    </div>
                  </div>
                </GlassCard>
              ))}
            </div>
          </SectionCard>
        </div>

        <div className="space-y-6">
          <SectionCard title="Active Job Posts" icon="Briefcase">
            <div className="space-y-2.5">
              {[
                { title: 'Software Engineer Intern', apps: 124, logo: 'TN' },
                { title: 'AI/ML Research Intern', apps: 89, logo: 'SA' },
                { title: 'Full Stack Developer', apps: 210, logo: 'FE' },
                { title: 'Data Analyst', apps: 156, logo: 'SW' },
              ].map((j) => (
                <div key={j.title} className="glass-soft flex items-center gap-3 rounded-xl p-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-accent-500 text-xs font-bold text-white">{j.logo}</div>
                  <div className="flex-1"><p className="text-xs font-bold">{j.title}</p><p className="text-[10px] text-ink-400">{j.apps} applicants</p></div>
                  <Icons.ChevronRight className="h-4 w-4 text-ink-300" />
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Hiring Stats" icon="BarChart3">
            <div className="space-y-2 text-xs">
              {[{ l: 'Avg match score', v: '82%' }, { l: 'Avg resume score', v: '76/100' }, { l: 'Time to hire', v: '14 days' }, { l: 'Offer acceptance', v: '85%' }].map((s) => <div key={s.l} className="flex justify-between"><span className="text-ink-500">{s.l}</span><span className="font-bold">{s.v}</span></div>)}
            </div>
          </SectionCard>
        </div>
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)} title={selected?.name} subtitle={selected?.jobTitle} size="lg"
        footer={selected && <div className="flex flex-wrap gap-2">
          <Button onClick={() => updateStatus(selected.id, 'shortlisted')} icon={<Icons.Star className="h-4 w-4" />}>Shortlist</Button>
          <Button variant="soft" onClick={() => updateStatus(selected.id, 'interview')} icon={<Icons.Video className="h-4 w-4" />}>Schedule Interview</Button>
          <Button variant="success" onClick={() => updateStatus(selected.id, 'offered')} icon={<Icons.Trophy className="h-4 w-4" />}>Make Offer</Button>
          <Button variant="danger" onClick={() => updateStatus(selected.id, 'rejected')} icon={<Icons.XCircle className="h-4 w-4" />}>Reject</Button>
        </div>}>
        {selected && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[{ l: 'Match', v: `${selected.matchPercent}%` }, { l: 'Resume Score', v: selected.resumeScore }, { l: 'Experience', v: selected.experience.split(',')[0] }, { l: 'Applied', v: selected.appliedDate }].map((s) => <div key={s.l} className="glass-soft rounded-xl p-3"><p className="text-sm font-bold">{s.v}</p><p className="text-[10px] text-ink-400">{s.l}</p></div>)}
            </div>
            <div><ProgressBar value={selected.matchPercent} showLabel label="Match Score" color={selected.matchPercent > 85 ? 'success' : 'brand'} /></div>
            <div><h4 className="mb-2 font-display text-sm font-bold">Skills</h4><div className="flex flex-wrap gap-1.5">{selected.skills.map((s) => <Badge key={s} variant="brand">{s}</Badge>)}</div></div>
            <div><h4 className="mb-2 font-display text-sm font-bold">Experience</h4><p className="text-sm text-ink-600 dark:text-ink-300">{selected.experience}</p></div>
            <div className="glass-soft rounded-xl p-4"><p className="text-xs font-bold text-ink-400 uppercase mb-1">Current Status</p><Badge variant={statusColor[selected.status]}>{selected.status}</Badge></div>
          </div>
        )}
      </Modal>
    </div>
  );
}

export function RecruiterJobs() {
  const [showPost, setShowPost] = useState(false);
  const [jobs, setJobs] = useState([
    { id: 1, title: 'Software Engineer Intern', type: 'Internship', salary: '₹40,000/month', applicants: 124, posted: '2 days ago', logo: 'TN' },
    { id: 2, title: 'AI/ML Research Intern', type: 'Internship', salary: '₹60,000/month', applicants: 89, posted: '5 days ago', logo: 'SA' },
    { id: 3, title: 'Full Stack Developer', type: 'Full-time', salary: '₹12–18 LPA', applicants: 210, posted: '1 week ago', logo: 'FE' },
    { id: 4, title: 'Data Analyst', type: 'Full-time', salary: '₹8–14 LPA', applicants: 156, posted: '3 days ago', logo: 'SW' },
  ]);
  const [form, setForm] = useState({ title: '', type: 'Internship', salary: '', description: '' });

  const postJob = () => { if (!form.title.trim()) return; setJobs([{ id: Date.now(), title: form.title, type: form.type, salary: form.salary || 'Competitive', applicants: 0, posted: 'Just now', logo: 'TN' }, ...jobs]); setForm({ title: '', type: 'Internship', salary: '', description: '' }); setShowPost(false); };

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <PageHeader title="Post Jobs" subtitle="Create and manage job postings"
        action={<Button onClick={() => setShowPost(true)} icon={<Icons.Plus className="h-4 w-4" />}>Post New Job</Button>} />

      <div className="grid gap-4 sm:grid-cols-2">
        {jobs.map((j, i) => (
          <GlassCard key={j.id} className="animate-fade-in p-5" >
            <div style={{ animationDelay: `${i * 60}ms` }}>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3"><div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-accent-500 text-sm font-bold text-white shadow-lg">{j.logo}</div><div><h3 className="font-display text-base font-bold">{j.title}</h3><p className="text-xs text-ink-400">{j.type} · {j.salary}</p></div></div>
                <Badge variant="success">Active</Badge>
              </div>
              <div className="mt-3 flex items-center justify-between text-xs text-ink-500">
                <span className="flex items-center gap-1"><Icons.Users className="h-3.5 w-3.5" />{j.applicants} applicants</span>
                <span>{j.posted}</span>
              </div>
              <div className="mt-3 flex gap-2"><Button size="sm" variant="soft" className="flex-1" icon={<Icons.Users className="h-3.5 w-3.5" />}>View Applicants</Button><Button size="sm" variant="ghost" icon={<Icons.Pencil className="h-3.5 w-3.5" />}>Edit</Button></div>
            </div>
          </GlassCard>
        ))}
      </div>

      <Modal open={showPost} onClose={() => setShowPost(false)} title="Post a New Job" size="md"
        footer={<div className="flex gap-2"><Button variant="ghost" onClick={() => setShowPost(false)}>Cancel</Button><Button onClick={postJob} icon={<Icons.Send className="h-4 w-4" />}>Publish Job</Button></div>}>
        <div className="space-y-4">
          <div><label className="mb-1.5 block text-xs font-semibold">Job Title</label><input className="input-field" placeholder="e.g. Software Engineer Intern" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></div>
          <div><label className="mb-1.5 block text-xs font-semibold">Job Type</label><select className="input-field" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}><option>Internship</option><option>Full-time</option><option>Part-time</option><option>Contract</option></select></div>
          <div><label className="mb-1.5 block text-xs font-semibold">Salary / Stipend</label><input className="input-field" placeholder="e.g. ₹40,000/month" value={form.salary} onChange={(e) => setForm({ ...form, salary: e.target.value })} /></div>
          <div><label className="mb-1.5 block text-xs font-semibold">Description</label><textarea className="input-field min-h-[100px] resize-none" placeholder="Job description..." value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
        </div>
      </Modal>
    </div>
  );
}

export function RecruiterApplicants() {
  const [filter, setFilter] = useState('All');
  const types = ['All', 'new', 'shortlisted', 'interview', 'offered', 'rejected'];
  const filtered = filter === 'All' ? initialApplicants : initialApplicants.filter((a) => a.status === filter);

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <PageHeader title="All Applicants" subtitle="Review and manage all candidates" />
      <div className="flex flex-wrap gap-2">{types.map((t) => <button key={t} onClick={() => setFilter(t)} className={`chip capitalize ${filter === t ? 'bg-gradient-to-r from-brand-500 to-accent-500 text-white' : 'bg-ink-100 text-ink-600 dark:bg-ink-800 dark:text-ink-300'}`}>{t}</button>)}</div>
      <SectionCard title={`Applicants (${filtered.length})`} icon="Users">
        <div className="space-y-3">
          {filtered.map((a) => (
            <GlassCard key={a.id} hover className="p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-accent-500 text-sm font-bold text-white">{a.avatar}</div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between"><p className="font-display text-sm font-bold">{a.name}</p><Badge matchPct={a.matchPercent}>{a.matchPercent}%</Badge></div>
                  <p className="text-[11px] text-ink-400">{a.jobTitle} · {a.appliedDate}</p>
                  <div className="mt-1.5 flex items-center gap-2"><Badge variant={statusColor[a.status]}>{a.status}</Badge><span className="text-[10px] text-ink-400">Resume: {a.resumeScore}/100</span></div>
                </div>
                <div className="hidden flex-wrap gap-1 sm:flex">{a.skills.slice(0, 3).map((s) => <Badge key={s} variant="neutral">{s}</Badge>)}</div>
              </div>
            </GlassCard>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}

export function RecruiterShortlist() {
  const shortlisted = initialApplicants.filter((a) => a.status === 'shortlisted' || a.status === 'interview' || a.status === 'offered');
  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <PageHeader title="Shortlisted Candidates" subtitle="Your top candidates ready for next steps" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {shortlisted.map((a, i) => (
          <GlassCard key={a.id} className="animate-fade-in p-5" >
            <div style={{ animationDelay: `${i * 60}ms` }}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3"><div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-accent-500 text-sm font-bold text-white">{a.avatar}</div><div><p className="font-display text-sm font-bold">{a.name}</p><p className="text-[11px] text-ink-400">{a.jobTitle}</p></div></div>
                <Badge matchPct={a.matchPercent}>{a.matchPercent}%</Badge>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">{a.skills.map((s) => <Badge key={s} variant="neutral">{s}</Badge>)}</div>
              <div className="mt-3 flex items-center justify-between"><Badge variant={statusColor[a.status]}>{a.status}</Badge><span className="text-[10px] text-ink-400">Resume: {a.resumeScore}/100</span></div>
              <div className="mt-3 flex gap-2"><Button size="sm" className="flex-1" icon={<Icons.Video className="h-3.5 w-3.5" />}>Interview</Button><Button size="sm" variant="ghost" icon={<Icons.Eye className="h-3.5 w-3.5" />}>Profile</Button></div>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}

export function RecruiterHiring() {
  const stages = ['new', 'shortlisted', 'interview', 'offered', 'rejected'];
  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <PageHeader title="Hiring Pipeline" subtitle="Kanban view of all candidates by stage" />
      <div className="grid gap-4 lg:grid-cols-5">
        {stages.map((stage) => {
          const stageApps = initialApplicants.filter((a) => a.status === stage);
          return (
            <div key={stage} className="space-y-3">
              <div className="flex items-center justify-between"><span className="text-xs font-bold uppercase">{stage}</span><Badge variant={statusColor[stage]}>{stageApps.length}</Badge></div>
              <div className="space-y-2">
                {stageApps.map((a) => (
                  <GlassCard key={a.id} className="p-3" hover>
                    <div className="flex items-center gap-2"><div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-accent-500 text-[10px] font-bold text-white">{a.avatar}</div><p className="text-xs font-bold flex-1">{a.name}</p></div>
                    <p className="mt-2 text-[10px] text-ink-400">{a.jobTitle}</p>
                    <div className="mt-2 flex items-center justify-between"><Badge matchPct={a.matchPercent}>{a.matchPercent}%</Badge></div>
                  </GlassCard>
                ))}
                {stageApps.length === 0 && <div className="glass-soft rounded-xl p-6 text-center text-[11px] text-ink-400">No candidates</div>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
