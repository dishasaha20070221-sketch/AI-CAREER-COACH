import { useState } from 'react';
import { PageHeader, StatCard, SectionCard } from '@/components/ui/Layout';
import { GlassCard } from '@/components/ui/GlassCard';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { LineChart, BarChart, DonutChart } from '@/components/ui/Charts';
import { adminAnalytics, adminUsers, careers, colleges, scholarships, jobs, interviewQuestions } from '@/data/mockData';
import * as Icons from 'lucide-react';
import type { UserRole } from '@/types';

export function AdminDashboard() {
  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <PageHeader title="Platform Analytics" subtitle="Overview of CareerVerse AI platform metrics"
        action={<Button variant="ghost" icon={<Icons.Download className="h-4 w-4" />}>Export Report</Button>} />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard icon="Users" label="Total Users" value="15,400" trend="+12%" trendUp color="brand" delay={0} />
        <StatCard icon="TrendingUp" label="Active Today" value="3,280" trend="+8%" trendUp color="success" delay={80} />
        <StatCard icon="Briefcase" label="Job Posts" value="1,240" trend="+15%" trendUp color="accent" delay={160} />
        <StatCard icon="Brain" label="AI Sessions" value="48K" trend="+22%" trendUp color="warning" delay={240} />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <SectionCard title="User Growth" subtitle="Monthly new user signups" icon="TrendingUp" className="lg:col-span-2">
          <LineChart data={adminAnalytics.userGrowth.map((u) => ({ label: u.month, value: u.users }))} color="#3b82f6" height={200} />
        </SectionCard>
        <SectionCard title="Role Distribution" subtitle="Users by role" icon="PieChart">
          <DonutChart data={adminAnalytics.roleDistribution} size={140} />
        </SectionCard>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <SectionCard title="Weekly Engagement" subtitle="DAU/MAU ratio trend" icon="Activity">
          <BarChart data={adminAnalytics.engagementTrend.map((e) => ({ label: e.day, value: e.value }))} height={180} />
        </SectionCard>
        <SectionCard title="Platform Health" subtitle="System status overview" icon="Server">
          <div className="space-y-3">
            {[{ l: 'API Response Time', v: '142ms', s: 92, c: 'success' }, { l: 'AI Service Status', v: 'Operational', s: 98, c: 'success' }, { l: 'Database Load', v: '34%', s: 66, c: 'brand' }, { l: 'Storage Used', v: '2.4TB / 5TB', s: 48, c: 'warning' }].map((m) => (
              <div key={m.l}><div className="flex justify-between text-xs"><span className="font-semibold">{m.l}</span><span className="font-bold">{m.v}</span></div><div className="mt-1.5"><ProgressBar value={m.s} size="sm" color={m.c as any} /></div></div>
            ))}
          </div>
        </SectionCard>
      </div>

      <SectionCard title="Recent Activity" subtitle="Latest platform events" icon="Activity">
        <div className="space-y-2">
          {[
            { icon: 'UserPlus', text: 'New student registered: Karan Malhotra', time: '5 min ago' },
            { icon: 'Briefcase', text: 'New job posted: Data Analyst at Swiggy', time: '20 min ago' },
            { icon: 'Award', text: 'Scholarship deadline updated: Tata STEM', time: '1 hr ago' },
            { icon: 'Shield', text: 'Admin logged in from new device', time: '2 hr ago' },
            { icon: 'Sparkles', text: 'AI prompt updated: Career recommendation v2.3', time: '3 hr ago' },
          ].map((a, i) => {
            const Icon = (Icons as any)[a.icon];
            return <div key={i} className="glass-soft flex items-center gap-3 rounded-xl p-3"><div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-brand-soft"><Icon className="h-4 w-4 text-brand-600 dark:text-brand-400" /></div><p className="flex-1 text-xs">{a.text}</p><span className="text-[10px] text-ink-400">{a.time}</span></div>;
          })}
        </div>
      </SectionCard>
    </div>
  );
}

export function AdminUsers() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [showAdd, setShowAdd] = useState(false);
  const [users, setUsers] = useState(adminUsers);

  const filtered = users.filter((u) => (filter === 'All' || u.role === filter || u.status === filter) && u.name.toLowerCase().includes(search.toLowerCase()));
  const roles: (UserRole | 'active' | 'suspended' | 'pending' | 'All')[] = ['All', 'student', 'parent', 'mentor', 'recruiter', 'admin', 'active', 'suspended', 'pending'];

  const toggleStatus = (id: string) => setUsers(users.map((u) => u.id === id ? { ...u, status: u.status === 'active' ? 'suspended' : 'active' } : u));

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <PageHeader title="User Management" subtitle={`${users.length} users on the platform`}
        action={<Button onClick={() => setShowAdd(true)} icon={<Icons.UserPlus className="h-4 w-4" />}>Add User</Button>} />

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative"><Icons.Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" /><input className="input-field w-56 pl-10" placeholder="Search users..." value={search} onChange={(e) => setSearch(e.target.value)} /></div>
        <div className="flex flex-wrap gap-2">{['All', 'student', 'parent', 'mentor', 'recruiter', 'admin'].map((r) => <button key={r} onClick={() => setFilter(r)} className={`chip capitalize ${filter === r ? 'bg-gradient-to-r from-brand-500 to-accent-500 text-white' : 'bg-ink-100 text-ink-600 dark:bg-ink-800 dark:text-ink-300'}`}>{r}</button>)}</div>
      </div>

      <GlassCard className="overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-ink-200/50 text-left text-xs text-ink-400 dark:border-ink-800/50">
              <th className="px-4 py-3 font-semibold">User</th><th className="px-4 py-3 font-semibold">Role</th><th className="px-4 py-3 font-semibold">Status</th><th className="hidden px-4 py-3 font-semibold sm:table-cell">Joined</th><th className="hidden px-4 py-3 font-semibold sm:table-cell">Last Active</th><th className="px-4 py-3 font-semibold">Actions</th>
            </tr></thead>
            <tbody>
              {filtered.map((u) => (
                <tr key={u.id} className="border-b border-ink-100/50 transition hover:bg-ink-50 dark:border-ink-800/30 dark:hover:bg-ink-800/30">
                  <td className="px-4 py-3"><div className="flex items-center gap-2.5"><div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-accent-500 text-xs font-bold text-white">{u.avatar}</div><div><p className="font-semibold">{u.name}</p><p className="text-[11px] text-ink-400">{u.email}</p></div></div></td>
                  <td className="px-4 py-3"><Badge variant="brand">{u.role}</Badge></td>
                  <td className="px-4 py-3"><Badge variant={u.status === 'active' ? 'success' : u.status === 'suspended' ? 'danger' : 'warning'}>{u.status}</Badge></td>
                  <td className="hidden px-4 py-3 text-xs text-ink-500 sm:table-cell">{u.joinedAt}</td>
                  <td className="hidden px-4 py-3 text-xs text-ink-500 sm:table-cell">{u.lastActive}</td>
                  <td className="px-4 py-3"><div className="flex gap-1.5">
                    <button className="rounded-lg p-1.5 text-ink-400 hover:bg-ink-100 hover:text-brand-500 dark:hover:bg-ink-800" title="Edit"><Icons.Pencil className="h-4 w-4" /></button>
                    <button onClick={() => toggleStatus(u.id)} className="rounded-lg p-1.5 text-ink-400 hover:bg-ink-100 hover:text-warning-500 dark:hover:bg-ink-800" title={u.status === 'active' ? 'Suspend' : 'Activate'}>{u.status === 'active' ? <Icons.Ban className="h-4 w-4" /> : <Icons.CheckCircle className="h-4 w-4" />}</button>
                    <button className="rounded-lg p-1.5 text-ink-400 hover:bg-ink-100 hover:text-danger-500 dark:hover:bg-ink-800" title="Delete"><Icons.Trash2 className="h-4 w-4" /></button>
                  </div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>

      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Add New User" size="sm"
        footer={<div className="flex gap-2"><Button variant="ghost" onClick={() => setShowAdd(false)}>Cancel</Button><Button onClick={() => setShowAdd(false)} icon={<Icons.UserPlus className="h-4 w-4" />}>Add User</Button></div>}>
        <div className="space-y-4">
          <div><label className="mb-1.5 block text-xs font-semibold">Full Name</label><input className="input-field" placeholder="Enter name" /></div>
          <div><label className="mb-1.5 block text-xs font-semibold">Email</label><input className="input-field" placeholder="email@example.com" /></div>
          <div><label className="mb-1.5 block text-xs font-semibold">Role</label><select className="input-field"><option>student</option><option>parent</option><option>mentor</option><option>recruiter</option><option>admin</option></select></div>
        </div>
      </Modal>
    </div>
  );
}

export function AdminGenericManager({ title, subtitle, items, columns }: { title: string; subtitle: string; items: any[]; columns: { key: string; label: string; badge?: boolean }[] }) {
  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <PageHeader title={title} subtitle={subtitle} action={<Button icon={<Icons.Plus className="h-4 w-4" />}>Add New</Button>} />
      <GlassCard className="overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-ink-200/50 text-left text-xs text-ink-400 dark:border-ink-800/50">{columns.map((c) => <th key={c.key} className="px-4 py-3 font-semibold">{c.label}</th>)}<th className="px-4 py-3 font-semibold">Actions</th></tr></thead>
            <tbody>
              {items.map((item, i) => (
                <tr key={i} className="border-b border-ink-100/50 transition hover:bg-ink-50 dark:border-ink-800/30 dark:hover:bg-ink-800/30">
                  {columns.map((c) => <td key={c.key} className="px-4 py-3">{c.badge ? <Badge variant="brand">{item[c.key]}</Badge> : <span className="text-xs">{item[c.key]}</span>}</td>)}
                  <td className="px-4 py-3"><div className="flex gap-1.5"><button className="rounded-lg p-1.5 text-ink-400 hover:bg-ink-100 hover:text-brand-500 dark:hover:bg-ink-800"><Icons.Pencil className="h-4 w-4" /></button><button className="rounded-lg p-1.5 text-ink-400 hover:bg-ink-100 hover:text-danger-500 dark:hover:bg-ink-800"><Icons.Trash2 className="h-4 w-4" /></button></div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  );
}

export function AdminCareers() {
  return <AdminGenericManager title="Career Management" subtitle="Manage career listings" items={careers} columns={[{ key: 'title', label: 'Career' }, { key: 'category', label: 'Category', badge: true }, { key: 'avgSalary', label: 'Avg Salary' }, { key: 'demand', label: 'Demand' }]} />;
}
export function AdminColleges() {
  return <AdminGenericManager title="Colleges & Courses" subtitle="Manage college listings" items={colleges} columns={[{ key: 'name', label: 'College' }, { key: 'location', label: 'Location' }, { key: 'ranking', label: 'Rank' }, { key: 'placement', label: 'Placement' }]} />;
}
export function AdminScholarships() {
  return <AdminGenericManager title="Scholarships" subtitle="Manage scholarship listings" items={scholarships} columns={[{ key: 'name', label: 'Scholarship' }, { key: 'amount', label: 'Amount' }, { key: 'deadline', label: 'Deadline' }, { key: 'category', label: 'Category', badge: true }]} />;
}
export function AdminJobs() {
  return <AdminGenericManager title="Jobs Directory" subtitle="All jobs on the platform" items={jobs} columns={[{ key: 'title', label: 'Job' }, { key: 'company', label: 'Company' }, { key: 'type', label: 'Type', badge: true }, { key: 'applicants', label: 'Applicants' }]} />;
}

export function AdminQuestionBank() {
  const [questions] = useState(interviewQuestions);
  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <PageHeader title="Interview Question Bank" subtitle={`${questions.length} questions across categories`} action={<Button icon={<Icons.Plus className="h-4 w-4" />}>Add Question</Button>} />
      <SectionCard title="All Questions" icon="Library">
        <div className="space-y-3">
          {questions.map((q) => (
            <GlassCard key={q.id} className="p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1"><Badge variant="brand">{q.category}</Badge><Badge variant={q.difficulty === 'Easy' ? 'success' : 'warning'}>{q.difficulty}</Badge></div>
                  <p className="text-sm font-semibold">{q.question}</p>
                </div>
                <div className="flex gap-1.5"><button className="rounded-lg p-1.5 text-ink-400 hover:text-brand-500"><Icons.Pencil className="h-4 w-4" /></button><button className="rounded-lg p-1.5 text-ink-400 hover:text-danger-500"><Icons.Trash2 className="h-4 w-4" /></button></div>
              </div>
            </GlassCard>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}

export function AdminPrompts() {
  const [prompts, setPrompts] = useState([
    { id: 1, name: 'Career Recommendation', model: 'GPT-4', status: 'active', version: '2.3', lastUpdated: '2 days ago' },
    { id: 2, name: 'Skill Gap Analysis', model: 'GPT-4', status: 'active', version: '1.8', lastUpdated: '1 week ago' },
    { id: 3, name: 'Resume Optimizer', model: 'GPT-4', status: 'active', version: '2.1', lastUpdated: '3 days ago' },
    { id: 4, name: 'Interview Feedback', model: 'GPT-4', status: 'active', version: '1.5', lastUpdated: '5 days ago' },
    { id: 5, name: 'Chatbot Persona (Aria)', model: 'GPT-4', status: 'active', version: '3.0', lastUpdated: '1 day ago' },
    { id: 6, name: 'What-If Simulator', model: 'Claude-3', status: 'draft', version: '0.9', lastUpdated: '4 hours ago' },
  ]);
  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <PageHeader title="AI Prompt Management" subtitle="Manage AI model prompts and configurations" action={<Button icon={<Icons.Plus className="h-4 w-4" />}>New Prompt</Button>} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {prompts.map((p, i) => (
          <GlassCard key={p.id} className="animate-fade-in p-5" >
            <div style={{ animationDelay: `${i * 60}ms` }}>
              <div className="flex items-start justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-accent-500 text-white shadow-lg"><Icons.Sparkles className="h-5 w-5" /></div>
                <Badge variant={p.status === 'active' ? 'success' : 'warning'}>{p.status}</Badge>
              </div>
              <h3 className="mt-3 font-display text-sm font-bold">{p.name}</h3>
              <div className="mt-2 flex items-center gap-3 text-xs text-ink-400"><span>Model: {p.model}</span><span>v{p.version}</span></div>
              <p className="mt-1 text-[10px] text-ink-400">Updated {p.lastUpdated}</p>
              <div className="mt-3 flex gap-2"><Button size="sm" variant="soft" className="flex-1" icon={<Icons.Pencil className="h-3.5 w-3.5" />}>Edit</Button><Button size="sm" variant="ghost" icon={<Icons.Copy className="h-3.5 w-3.5" />}>Duplicate</Button></div>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}

export function AdminContent() {
  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <PageHeader title="Content Management" subtitle="Manage platform content and resources" action={<Button icon={<Icons.Plus className="h-4 w-4" />}>Add Content</Button>} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[{ t: 'Blog Articles', c: 42, i: 'FileText' }, { t: 'Career Guides', c: 18, i: 'BookOpen' }, { t: 'Video Tutorials', c: 67, i: 'PlayCircle' }, { t: 'Help Articles', c: 89, i: 'HelpCircle' }, { t: 'FAQs', c: 124, i: 'MessageCircle' }, { t: 'Landing Pages', c: 8, i: 'Layout' }].map((item) => {
          const Icon = (Icons as any)[item.i];
          return (
            <GlassCard key={item.t} className="p-5" hover>
              <div className="flex items-center justify-between"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-brand-soft"><Icon className="h-5 w-5 text-brand-600 dark:text-brand-400" /></div><span className="font-display text-2xl font-extrabold">{item.c}</span></div>
              <p className="mt-3 text-sm font-bold">{item.t}</p>
              <Button size="sm" variant="soft" className="mt-2 w-full">Manage</Button>
            </GlassCard>
          );
        })}
      </div>
    </div>
  );
}

export function AdminNotifications() {
  const [notif, setNotif] = useState({ title: '', body: '', target: 'all' });
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <PageHeader title="Notifications" subtitle="Send platform-wide notifications" />
      <div className="grid gap-6 lg:grid-cols-2">
        <SectionCard title="Send Notification" icon="Bell">
          <div className="space-y-4">
            <div><label className="mb-1.5 block text-xs font-semibold">Title</label><input className="input-field" placeholder="Notification title" value={notif.title} onChange={(e) => setNotif({ ...notif, title: e.target.value })} /></div>
            <div><label className="mb-1.5 block text-xs font-semibold">Message</label><textarea className="input-field min-h-[100px] resize-none" placeholder="Notification message..." value={notif.body} onChange={(e) => setNotif({ ...notif, body: e.target.value })} /></div>
            <div><label className="mb-1.5 block text-xs font-semibold">Target Audience</label><select className="input-field" value={notif.target} onChange={(e) => setNotif({ ...notif, target: e.target.value })}><option value="all">All Users</option><option value="student">Students</option><option value="parent">Parents</option><option value="mentor">Mentors</option><option value="recruiter">Recruiters</option></select></div>
            <Button className="w-full" icon={<Icons.Send className="h-4 w-4" />}>Send Notification</Button>
          </div>
        </SectionCard>
        <SectionCard title="Recent Notifications" icon="History">
          <div className="space-y-2">
            {[
              { t: 'New feature: What-If Simulator', time: '2h ago', target: 'All Users' },
              { t: 'Scholarship deadline reminder', time: '5h ago', target: 'Students' },
              { t: 'Weekly progress report available', time: '1d ago', target: 'Parents' },
              { t: 'New applicants on your jobs', time: '2d ago', target: 'Recruiters' },
            ].map((n, i) => <div key={i} className="glass-soft rounded-xl p-3"><div className="flex justify-between"><p className="text-sm font-semibold">{n.t}</p><span className="text-[10px] text-ink-400">{n.time}</span></div><p className="text-[10px] text-ink-400 mt-0.5">To: {n.target}</p></div>)}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}

export function AdminReports() {
  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <PageHeader title="Reports" subtitle="Platform-wide analytics and reports" action={<Button icon={<Icons.Download className="h-4 w-4" />}>Export All</Button>} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[
          { t: 'User Growth Report', d: 'Monthly signup and retention metrics', i: 'TrendingUp' },
          { t: 'Engagement Report', d: 'DAU/MAU, session time, feature usage', i: 'Activity' },
          { t: 'Revenue Report', d: 'Subscription and revenue analytics', i: 'Wallet' },
          { t: 'AI Usage Report', d: 'AI sessions, tokens, model performance', i: 'Brain' },
          { t: 'Job Market Report', d: 'Job posts, applications, hiring trends', i: 'Briefcase' },
          { t: 'Security Report', d: 'Login attempts, flagged activities', i: 'Shield' },
        ].map((r, i) => {
          const Icon = (Icons as any)[r.i];
          return (
            <GlassCard key={r.t} className="animate-fade-in p-5" hover>
              <div style={{ animationDelay: `${i * 60}ms` }}>
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-accent-500 text-white shadow-lg"><Icon className="h-5 w-5" /></div>
                <h3 className="mt-3 font-display text-sm font-bold">{r.t}</h3>
                <p className="mt-1 text-xs text-ink-500">{r.d}</p>
                <Button size="sm" variant="soft" className="mt-3 w-full" icon={<Icons.Download className="h-3.5 w-3.5" />}>Download</Button>
              </div>
            </GlassCard>
          );
        })}
      </div>
    </div>
  );
}

export function AdminRBAC() {
  const roles: { role: UserRole; users: number; permissions: string[] }[] = [
    { role: 'student', users: 12800, permissions: ['Assessments', 'Roadmap', 'Resume', 'Mock Interviews', 'Jobs', 'Chatbot', 'Goals'] },
    { role: 'parent', users: 1800, permissions: ['View Child Progress', 'Reports', 'Recommendations'] },
    { role: 'mentor', users: 420, permissions: ['Manage Students', 'Sessions', 'Resume Reviews', 'Feedback'] },
    { role: 'recruiter', users: 280, permissions: ['Post Jobs', 'Review Applicants', 'Shortlist', 'Hiring Pipeline'] },
    { role: 'admin', users: 20, permissions: ['Full Access', 'User Management', 'Analytics', 'Settings', 'Security Logs'] },
  ];
  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <PageHeader title="Roles & Access Control" subtitle="Manage role-based permissions" action={<Button icon={<Icons.Plus className="h-4 w-4" />}>New Role</Button>} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {roles.map((r, i) => (
          <GlassCard key={r.role} className="animate-fade-in p-5" >
            <div style={{ animationDelay: `${i * 60}ms` }}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-accent-500 text-white"><Icons.Shield className="h-5 w-5" /></div><h3 className="font-display text-sm font-bold capitalize">{r.role}</h3></div>
                <Badge variant="brand">{r.users} users</Badge>
              </div>
              <div className="mt-3"><p className="mb-2 text-[10px] font-bold uppercase text-ink-400">Permissions</p><div className="flex flex-wrap gap-1.5">{r.permissions.map((p) => <Badge key={p} variant="neutral">{p}</Badge>)}</div></div>
              <Button size="sm" variant="soft" className="mt-3 w-full" icon={<Icons.Pencil className="h-3.5 w-3.5" />}>Edit Permissions</Button>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}

export function AdminSettings() {
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <PageHeader title="System Settings" subtitle="Configure platform-wide settings" />
      <SectionCard title="General" icon="Settings">
        <div className="space-y-4">
          {[{ l: 'Platform Name', v: 'CareerVerse AI' }, { l: 'Support Email', v: 'support@careerverse.ai' }, { l: 'Default Language', v: 'English' }, { l: 'Timezone', v: 'IST (UTC+5:30)' }].map((s) => (
            <div key={s.l} className="flex items-center justify-between"><span className="text-sm font-semibold">{s.l}</span><input className="input-field w-56" defaultValue={s.v} /></div>
          ))}
        </div>
      </SectionCard>
      <SectionCard title="AI Configuration" icon="Sparkles">
        <div className="space-y-4">
          {[{ l: 'Default AI Model', v: 'GPT-4' }, { l: 'Max Tokens Per Session', v: '8000' }, { l: 'Rate Limit (req/min)', v: '60' }].map((s) => (
            <div key={s.l} className="flex items-center justify-between"><span className="text-sm font-semibold">{s.l}</span><input className="input-field w-56" defaultValue={s.v} /></div>
          ))}
          {[{ l: 'Enable AI Chatbot', on: true }, { l: 'Enable Voice Interviews', on: true }, { l: 'Enable Resume Analysis', on: true }].map((s) => (
            <div key={s.l} className="flex items-center justify-between"><span className="text-sm font-semibold">{s.l}</span><button className={`relative h-6 w-11 rounded-full transition ${s.on ? 'bg-brand-500' : 'bg-ink-300 dark:bg-ink-700'}`}><span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition ${s.on ? 'left-5' : 'left-0.5'}`} /></button></div>
          ))}
        </div>
      </SectionCard>
      <Button icon={<Icons.Save className="h-4 w-4" />}>Save Settings</Button>
    </div>
  );
}

export function AdminLogs() {
  const logs = [
    { id: 1, type: 'auth', user: 'admin@careerverse.ai', action: 'Logged in', ip: '192.168.1.1', time: '2 min ago', status: 'success' },
    { id: 2, type: 'security', user: 'unknown@external', action: 'Failed login attempt (3x)', ip: '45.12.34.89', time: '15 min ago', status: 'failed' },
    { id: 3, type: 'data', user: 'rajesh@careerverse.ai', action: 'Exported student data', ip: '192.168.1.45', time: '1 hr ago', status: 'success' },
    { id: 4, type: 'admin', user: 'admin@careerverse.ai', action: 'Suspended user: vivaan@careerverse.ai', ip: '192.168.1.1', time: '2 hr ago', status: 'warning' },
    { id: 5, type: 'auth', user: 'neha@careerverse.ai', action: 'Logged in from new device', ip: '10.0.0.23', time: '3 hr ago', status: 'success' },
    { id: 6, type: 'security', user: 'system', action: 'Automated security scan completed', ip: 'localhost', time: '6 hr ago', status: 'success' },
    { id: 7, type: 'data', user: 'admin@careerverse.ai', action: 'Modified AI prompt: Career Recommendation v2.3', ip: '192.168.1.1', time: '8 hr ago', status: 'success' },
  ];
  const typeColor: Record<string, string> = { auth: 'brand', security: 'danger', data: 'warning', admin: 'accent' };
  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <PageHeader title="Security Logs" subtitle="Audit trail of all platform activities" action={<Button variant="ghost" icon={<Icons.Download className="h-4 w-4" />}>Export Logs</Button>} />
      <GlassCard className="overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-ink-200/50 text-left text-xs text-ink-400 dark:border-ink-800/50">
              <th className="px-4 py-3 font-semibold">Type</th><th className="px-4 py-3 font-semibold">User</th><th className="hidden px-4 py-3 font-semibold sm:table-cell">Action</th><th className="hidden px-4 py-3 font-semibold md:table-cell">IP</th><th className="px-4 py-3 font-semibold">Time</th><th className="px-4 py-3 font-semibold">Status</th>
            </tr></thead>
            <tbody>
              {logs.map((l) => (
                <tr key={l.id} className="border-b border-ink-100/50 transition hover:bg-ink-50 dark:border-ink-800/30 dark:hover:bg-ink-800/30">
                  <td className="px-4 py-3"><Badge variant={typeColor[l.type] as any}>{l.type}</Badge></td>
                  <td className="px-4 py-3 text-xs">{l.user}</td>
                  <td className="hidden px-4 py-3 text-xs sm:table-cell">{l.action}</td>
                  <td className="hidden px-4 py-3 text-xs text-ink-400 md:table-cell">{l.ip}</td>
                  <td className="px-4 py-3 text-xs text-ink-400">{l.time}</td>
                  <td className="px-4 py-3"><Badge variant={l.status === 'success' ? 'success' : l.status === 'failed' ? 'danger' : 'warning'}>{l.status}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  );
}
