import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { PageHeader, SectionCard, StatCard } from '@/components/ui/Layout';
import { GlassCard } from '@/components/ui/GlassCard';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { achievements } from '@/data/mockData';
import * as Icons from 'lucide-react';
import type { User, SavedType } from '@/types';

const profileFields: { key: keyof User; weight: number }[] = [
  { key: 'name', weight: 5 },
  { key: 'email', weight: 5 },
  { key: 'phone', weight: 5 },
  { key: 'dob', weight: 5 },
  { key: 'gender', weight: 5 },
  { key: 'bio', weight: 10 },
  { key: 'classLevel', weight: 8 },
  { key: 'stream', weight: 8 },
  { key: 'college', weight: 8 },
  { key: 'targetCareer', weight: 8 },
  { key: 'location', weight: 5 },
  { key: 'careerInterests', weight: 8 },
  { key: 'skills', weight: 8 },
  { key: 'linkedin', weight: 4 },
  { key: 'github', weight: 4 },
  { key: 'portfolio', weight: 4 },
  { key: 'resumeUploaded', weight: 4 },
];

function calcCompletion(user: User): number {
  let total = 0;
  let filled = 0;
  for (const field of profileFields) {
    total += field.weight;
    const val = user[field.key];
    if (val && (typeof val === 'string' ? val.trim().length > 0 : Array.isArray(val) ? val.length > 0 : val === true)) {
      filled += field.weight;
    }
  }
  return Math.round((filled / total) * 100);
}

const avatarColors = [
  'from-brand-500 to-accent-500',
  'from-success-500 to-accent-500',
  'from-warning-500 to-danger-500',
  'from-accent-500 to-brand-600',
  'from-danger-500 to-warning-500',
  'from-brand-600 to-success-500',
];

const savedTypeConfig: Record<SavedType, { icon: string; color: string; label: string }> = {
  career: { icon: 'Telescope', color: 'brand', label: 'Career' },
  college: { icon: 'Building2', color: 'accent', label: 'College' },
  scholarship: { icon: 'Award', color: 'success', label: 'Scholarship' },
  job: { icon: 'Briefcase', color: 'warning', label: 'Job' },
};

export function ProfilePage() {
  const { user, updateUser, savedItems, toggleSave, activityHistory, logActivity, setView } = useApp();
  const [editing, setEditing] = useState(false);
  const [showAvatarPicker, setShowAvatarPicker] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [form, setForm] = useState<Partial<User>>({});
  const [skillInput, setSkillInput] = useState('');
  const [interestInput, setInterestInput] = useState('');
  const [savedTab, setSavedTab] = useState<SavedType | 'all'>('all');
  const [savedSuccess, setSavedSuccess] = useState(false);

  if (!user) return null;

  const completion = calcCompletion(user);
  const firstName = user.name.split(' ')[0];
  const initials = user.name.split(' ').map((p) => p[0]).slice(0, 2).join('').toUpperCase();
  const avatarColor = avatarColors[user.name.charCodeAt(0) % avatarColors.length];

  const startEdit = () => { setForm({ ...user }); setEditing(true); };

  const saveProfile = () => {
    updateUser(form);
    setEditing(false);
    setSavedSuccess(true);
    logActivity({ type: 'profile', title: 'Profile updated', description: 'Updated profile information', icon: 'UserCog' });
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const updateField = (key: keyof User, value: any) => setForm({ ...form, [key]: value });

  const addSkill = () => {
    if (!skillInput.trim()) return;
    const skills = [...(form.skills || user.skills || []), skillInput.trim()];
    setForm({ ...form, skills });
    setSkillInput('');
  };
  const removeSkill = (s: string) => setForm({ ...form, skills: (form.skills || user.skills || []).filter((sk) => sk !== s) });

  const addInterest = () => {
    if (!interestInput.trim()) return;
    const interests = [...(form.careerInterests || user.careerInterests || []), interestInput.trim()];
    setForm({ ...form, careerInterests: interests });
    setInterestInput('');
  };
  const removeInterest = (s: string) => setForm({ ...form, careerInterests: (form.careerInterests || user.careerInterests || []).filter((i) => i !== s) });

  const pickAvatar = (initials: string, colorIdx: number) => {
    updateUser({ avatar: initials });
    setShowAvatarPicker(false);
  };

  const filteredSaved = savedTab === 'all' ? savedItems : savedItems.filter((s) => s.type === savedTab);
  const earnedAchievements = achievements.filter((a) => a.earned);

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <PageHeader title="My Profile" subtitle="Manage your personal information and account"
        action={<div className="flex gap-2">
          <Button variant="ghost" onClick={() => setView('settings')} icon={<Icons.Settings className="h-4 w-4" />}>Settings</Button>
          <Button onClick={startEdit} icon={<Icons.Pencil className="h-4 w-4" />}>Edit Profile</Button>
        </div>} />

      {/* Profile banner */}
      <GlassCard className="relative overflow-hidden p-0">
        <div className="h-28 bg-gradient-to-r from-brand-500 via-accent-500 to-success-500 bg-[length:200%_100%] animate-gradient-x" />
        <div className="px-6 pb-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between -mt-12">
            <div className="flex items-end gap-4">
              <div className="relative">
                <div className={`flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br ${avatarColor} text-2xl font-extrabold text-white shadow-xl ring-4 ring-white dark:ring-ink-900`}>
                  {initials}
                </div>
                <button onClick={() => setShowAvatarPicker(true)} className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full bg-white text-ink-600 shadow-lg transition hover:bg-brand-50 dark:bg-ink-800 dark:text-ink-300">
                  <Icons.Camera className="h-4 w-4" />
                </button>
              </div>
              <div className="pb-1">
                <h2 className="font-display text-xl font-extrabold text-ink-900 dark:text-white">{user.name}</h2>
                <p className="text-sm text-ink-500 dark:text-ink-400">{user.email}</p>
                <div className="mt-1 flex flex-wrap items-center gap-2">
                  <Badge variant="brand" icon={<Icons.User className="h-3 w-3" />}>{user.role}</Badge>
                  {user.targetCareer && <Badge variant="accent" icon={<Icons.Target className="h-3 w-3" />}>{user.targetCareer}</Badge>}
                  {user.location && <Badge variant="neutral" icon={<Icons.MapPin className="h-3 w-3" />}>{user.location}</Badge>}
                </div>
              </div>
            </div>
            <div className="text-center sm:text-right">
              <p className="font-display text-3xl font-extrabold gradient-text-soft">{completion}%</p>
              <p className="text-xs text-ink-400">Profile Complete</p>
            </div>
          </div>
          <div className="mt-4"><ProgressBar value={completion} size="md" color={completion > 80 ? 'success' : completion > 50 ? 'brand' : 'warning'} /></div>
          {completion < 100 && (
            <p className="mt-2 text-xs text-ink-400">Complete your profile to improve AI recommendations and job matches. {100 - completion}% to go!</p>
          )}
          {user.bio && <p className="mt-4 max-w-2xl text-sm text-ink-600 dark:text-ink-300">{user.bio}</p>}
        </div>
      </GlassCard>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard icon="Trophy" label="Badges Earned" value={`${earnedAchievements.length}/${achievements.length}`} color="warning" delay={0} />
        <StatCard icon="Bookmark" label="Saved Items" value={savedItems.length} color="brand" delay={80} />
        <StatCard icon="Activity" label="Activities" value={activityHistory.length} color="accent" delay={160} />
        <StatCard icon="Calendar" label="Member Since" value={new Date(user.joinedAt).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })} color="success" delay={240} />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left column: personal info */}
        <div className="space-y-6 lg:col-span-2">
          {/* Personal info display */}
          <SectionCard title="Personal Information" subtitle="Your basic profile details" icon="User"
            action={<Button size="sm" variant="ghost" onClick={startEdit} icon={<Icons.Pencil className="h-3.5 w-3.5" />}>Edit</Button>}>
            <div className="grid gap-4 sm:grid-cols-2">
              <InfoField icon="User" label="Full Name" value={user.name} />
              <InfoField icon="Mail" label="Email" value={user.email} />
              <InfoField icon="Phone" label="Phone" value={user.phone || '—'} />
              <InfoField icon="Calendar" label="Date of Birth" value={user.dob ? new Date(user.dob).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : '—'} />
              <InfoField icon="Users" label="Gender" value={user.gender ? user.gender.charAt(0).toUpperCase() + user.gender.slice(1) : '—'} />
              <InfoField icon="MapPin" label="Location" value={user.location || '—'} />
            </div>
          </SectionCard>

          {/* Education & Career */}
          <SectionCard title="Education & Career" subtitle="Your academic and career details" icon="GraduationCap"
            action={<Button size="sm" variant="ghost" onClick={startEdit} icon={<Icons.Pencil className="h-3.5 w-3.5" />}>Edit</Button>}>
            <div className="grid gap-4 sm:grid-cols-2">
              <InfoField icon="BookOpen" label="Class Level" value={user.classLevel || user.education || '—'} />
              <InfoField icon="FlaskConical" label="Stream" value={user.stream || '—'} />
              <InfoField icon="Building2" label="School / College" value={user.college || '—'} />
              <InfoField icon="Target" label="Target Career" value={user.targetCareer || '—'} />
            </div>
            <div className="mt-4">
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-ink-400">Career Interests</p>
              <div className="flex flex-wrap gap-1.5">
                {(user.careerInterests || []).length > 0 ? user.careerInterests!.map((i) => <Badge key={i} variant="accent">{i}</Badge>) : <span className="text-xs text-ink-400">No interests added yet</span>}
              </div>
            </div>
            <div className="mt-4">
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-ink-400">Skills</p>
              <div className="flex flex-wrap gap-1.5">
                {(user.skills || []).length > 0 ? user.skills!.map((s) => <Badge key={s} variant="brand">{s}</Badge>) : <span className="text-xs text-ink-400">No skills added yet</span>}
              </div>
            </div>
          </SectionCard>

          {/* Social links */}
          <SectionCard title="Social & Links" subtitle="Your professional profiles and resume" icon="Link"
            action={<Button size="sm" variant="ghost" onClick={startEdit} icon={<Icons.Pencil className="h-3.5 w-3.5" />}>Edit</Button>}>
            <div className="grid gap-4 sm:grid-cols-2">
              <InfoField icon="Linkedin" label="LinkedIn" value={user.linkedin || '—'} />
              <InfoField icon="Github" label="GitHub" value={user.github || '—'} />
              <InfoField icon="Globe" label="Portfolio" value={user.portfolio || '—'} />
              <InfoField icon="FileText" label="Resume" value={user.resumeUploaded ? 'Uploaded ✓' : 'Not uploaded'} />
            </div>
          </SectionCard>

          {/* Saved items */}
          <SectionCard title="Saved Items" subtitle="Careers, colleges, scholarships, and jobs you've saved" icon="Bookmark">
            <div className="mb-4 flex flex-wrap gap-2">
              {(['all', 'career', 'college', 'scholarship', 'job'] as const).map((t) => (
                <button key={t} onClick={() => setSavedTab(t)} className={`chip capitalize ${savedTab === t ? 'bg-gradient-to-r from-brand-500 to-accent-500 text-white' : 'bg-ink-100 text-ink-600 dark:bg-ink-800 dark:text-ink-300'}`}>
                  {t === 'all' ? 'All' : `${t}s`}
                  {t === 'all' ? ` (${savedItems.length})` : ` (${savedItems.filter((s) => s.type === t).length})`}
                </button>
              ))}
            </div>
            <div className="space-y-2.5">
              {filteredSaved.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-8 text-center">
                  <Icons.Bookmark className="mb-2 h-8 w-8 text-ink-300 dark:text-ink-600" />
                  <p className="text-sm font-medium text-ink-400">No saved {savedTab === 'all' ? 'items' : `${savedTab}s`} yet</p>
                  <p className="mt-1 text-xs text-ink-400">Browse and save items to find them here</p>
                </div>
              ) : (
                filteredSaved.map((item) => {
                  const cfg = savedTypeConfig[item.type];
                  const Icon = (Icons as any)[cfg.icon];
                  return (
                    <div key={item.id} className="glass-soft flex items-center gap-3 rounded-xl p-3">
                      <div className={`flex h-9 w-9 items-center justify-center rounded-xl bg-${cfg.color}-100 text-${cfg.color}-600 dark:bg-${cfg.color}-500/15 dark:text-${cfg.color}-400`}>
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-bold text-ink-800 dark:text-ink-100">{item.title}</p>
                        <p className="text-[11px] text-ink-400">{item.subtitle} · Saved {item.savedAt}</p>
                      </div>
                      <Badge variant={cfg.color as any}>{cfg.label}</Badge>
                      <button onClick={() => toggleSave(item)} className="rounded-lg p-1.5 text-ink-400 transition hover:bg-ink-100 hover:text-danger-500 dark:hover:bg-ink-800" title="Remove">
                        <Icons.Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          </SectionCard>
        </div>

        {/* Right column: achievements, activity, bio */}
        <div className="space-y-6">
          {/* About / Bio */}
          <SectionCard title="About Me" icon="Info">
            <p className="text-sm text-ink-600 dark:text-ink-300">{user.bio || 'No bio added yet. Click Edit Profile to add one!'}</p>
          </SectionCard>

          {/* Achievements */}
          <SectionCard title="Achievements" subtitle={`${earnedAchievements.length} of ${achievements.length} earned`} icon="Trophy">
            <div className="grid grid-cols-4 gap-2">
              {achievements.map((a) => {
                const Icon = (Icons as any)[a.icon] || Icons.Award;
                return (
                  <div key={a.id} className="group relative">
                    <div className={`flex aspect-square items-center justify-center rounded-xl transition ${a.earned ? 'bg-gradient-to-br from-brand-500 to-accent-500 text-white shadow-lg' : 'bg-ink-100/50 text-ink-300 dark:bg-ink-800/40 dark:text-ink-600'}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="pointer-events-none absolute -top-2 left-1/2 z-20 -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-lg bg-ink-900 px-2 py-1 text-[10px] font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100 dark:bg-ink-700">
                      {a.title}
                    </div>
                  </div>
                );
              })}
            </div>
          </SectionCard>

          {/* Activity history */}
          <SectionCard title="Activity History" subtitle="Your recent actions" icon="Activity">
            <div className="space-y-2.5 max-h-80 overflow-y-auto no-scrollbar">
              {activityHistory.slice(0, 8).map((event) => {
                const Icon = (Icons as any)[event.icon] || Icons.Activity;
                return (
                  <div key={event.id} className="flex gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-brand-soft">
                      <Icon className="h-4 w-4 text-brand-600 dark:text-brand-400" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-ink-800 dark:text-ink-100">{event.title}</p>
                      <p className="text-[11px] text-ink-500 dark:text-ink-400">{event.description}</p>
                      <p className="text-[10px] text-ink-400">{event.time}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </SectionCard>
        </div>
      </div>

      {/* Edit profile modal */}
      <Modal open={editing} onClose={() => setEditing(false)} title="Edit Profile" subtitle="Update your personal information" size="xl"
        footer={<div className="flex justify-between">
          <Button variant="ghost" onClick={() => setEditing(false)}>Cancel</Button>
          <Button onClick={saveProfile} icon={<Icons.Check className="h-4 w-4" />}>Save Changes</Button>
        </div>}>
        <div className="space-y-6">
          {/* Personal */}
          <div>
            <h4 className="mb-3 flex items-center gap-2 font-display text-sm font-bold"><Icons.User className="h-4 w-4 text-brand-500" />Personal Information</h4>
            <div className="grid gap-4 sm:grid-cols-2">
              <div><label className="mb-1.5 block text-xs font-semibold text-ink-600 dark:text-ink-300">Full Name</label><input className="input-field" value={form.name ?? user.name ?? ''} onChange={(e) => updateField('name', e.target.value)} /></div>
              <div><label className="mb-1.5 block text-xs font-semibold text-ink-600 dark:text-ink-300">Email</label><input className="input-field" type="email" value={form.email ?? user.email ?? ''} onChange={(e) => updateField('email', e.target.value)} /></div>
              <div><label className="mb-1.5 block text-xs font-semibold text-ink-600 dark:text-ink-300">Phone</label><input className="input-field" placeholder="+91 98765 43210" value={form.phone ?? user.phone ?? ''} onChange={(e) => updateField('phone', e.target.value)} /></div>
              <div><label className="mb-1.5 block text-xs font-semibold text-ink-600 dark:text-ink-300">Date of Birth</label><input className="input-field" type="date" value={form.dob ?? user.dob ?? ''} onChange={(e) => updateField('dob', e.target.value)} /></div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-ink-600 dark:text-ink-300">Gender</label>
                <select className="input-field" value={form.gender ?? user.gender ?? ''} onChange={(e) => updateField('gender', e.target.value)}>
                  <option value="">Select...</option><option value="male">Male</option><option value="female">Female</option><option value="other">Other</option>
                </select>
              </div>
              <div><label className="mb-1.5 block text-xs font-semibold text-ink-600 dark:text-ink-300">Location</label><input className="input-field" placeholder="City, Country" value={form.location ?? user.location ?? ''} onChange={(e) => updateField('location', e.target.value)} /></div>
            </div>
            <div className="mt-4"><label className="mb-1.5 block text-xs font-semibold text-ink-600 dark:text-ink-300">Bio</label><textarea className="input-field min-h-[80px] resize-none" placeholder="Tell us about yourself..." value={form.bio ?? user.bio ?? ''} onChange={(e) => updateField('bio', e.target.value)} /></div>
          </div>

          {/* Education */}
          <div>
            <h4 className="mb-3 flex items-center gap-2 font-display text-sm font-bold"><Icons.GraduationCap className="h-4 w-4 text-brand-500" />Education & Career</h4>
            <div className="grid gap-4 sm:grid-cols-2">
              <div><label className="mb-1.5 block text-xs font-semibold text-ink-600 dark:text-ink-300">Class Level</label>
                <select className="input-field" value={form.classLevel ?? user.classLevel ?? ''} onChange={(e) => updateField('classLevel', e.target.value)}>
                  <option value="">Select...</option><option>Class 10</option><option>Class 11</option><option>Class 12</option><option>1st Year</option><option>2nd Year</option><option>3rd Year</option><option>Final Year</option><option>Graduate</option>
                </select>
              </div>
              <div><label className="mb-1.5 block text-xs font-semibold text-ink-600 dark:text-ink-300">Stream</label>
                <select className="input-field" value={form.stream ?? user.stream ?? ''} onChange={(e) => updateField('stream', e.target.value)}>
                  <option value="">Select...</option><option>Science (PCM+CS)</option><option>Science (PCM)</option><option>Science (PCB)</option><option>Commerce</option><option>Arts/Humanities</option><option>Diploma</option><option>Other</option>
                </select>
              </div>
              <div><label className="mb-1.5 block text-xs font-semibold text-ink-600 dark:text-ink-300">School / College</label><input className="input-field" placeholder="e.g. Delhi Public School" value={form.college ?? user.college ?? ''} onChange={(e) => updateField('college', e.target.value)} /></div>
              <div><label className="mb-1.5 block text-xs font-semibold text-ink-600 dark:text-ink-300">Target Career</label><input className="input-field" placeholder="e.g. Software Engineer" value={form.targetCareer ?? user.targetCareer ?? ''} onChange={(e) => updateField('targetCareer', e.target.value)} /></div>
            </div>

            {/* Career interests */}
            <div className="mt-4">
              <label className="mb-1.5 block text-xs font-semibold text-ink-600 dark:text-ink-300">Career Interests</label>
              <div className="flex gap-2">
                <input className="input-field flex-1" placeholder="Add an interest..." value={interestInput} onChange={(e) => setInterestInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addInterest())} />
                <Button size="sm" variant="soft" onClick={addInterest} icon={<Icons.Plus className="h-4 w-4" />}>Add</Button>
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {(form.careerInterests ?? user.careerInterests ?? []).map((i) => (
                  <span key={i} className="inline-flex items-center gap-1 rounded-full bg-accent-50 px-3 py-1 text-xs font-semibold text-accent-700 dark:bg-accent-500/15 dark:text-accent-300">
                    {i}<button onClick={() => removeInterest(i)} className="text-accent-400 hover:text-danger-500"><Icons.X className="h-3 w-3" /></button>
                  </span>
                ))}
              </div>
            </div>

            {/* Skills */}
            <div className="mt-4">
              <label className="mb-1.5 block text-xs font-semibold text-ink-600 dark:text-ink-300">Skills</label>
              <div className="flex gap-2">
                <input className="input-field flex-1" placeholder="Add a skill..." value={skillInput} onChange={(e) => setSkillInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())} />
                <Button size="sm" variant="soft" onClick={addSkill} icon={<Icons.Plus className="h-4 w-4" />}>Add</Button>
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {(form.skills ?? user.skills ?? []).map((s) => (
                  <span key={s} className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 dark:bg-brand-500/15 dark:text-brand-300">
                    {s}<button onClick={() => removeSkill(s)} className="text-brand-400 hover:text-danger-500"><Icons.X className="h-3 w-3" /></button>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Social */}
          <div>
            <h4 className="mb-3 flex items-center gap-2 font-display text-sm font-bold"><Icons.Link className="h-4 w-4 text-brand-500" />Social & Links</h4>
            <div className="grid gap-4 sm:grid-cols-2">
              <div><label className="mb-1.5 block text-xs font-semibold text-ink-600 dark:text-ink-300">LinkedIn</label><input className="input-field" placeholder="linkedin.com/in/username" value={form.linkedin ?? user.linkedin ?? ''} onChange={(e) => updateField('linkedin', e.target.value)} /></div>
              <div><label className="mb-1.5 block text-xs font-semibold text-ink-600 dark:text-ink-300">GitHub</label><input className="input-field" placeholder="github.com/username" value={form.github ?? user.github ?? ''} onChange={(e) => updateField('github', e.target.value)} /></div>
              <div><label className="mb-1.5 block text-xs font-semibold text-ink-600 dark:text-ink-300">Portfolio</label><input className="input-field" placeholder="yourname.dev" value={form.portfolio ?? user.portfolio ?? ''} onChange={(e) => updateField('portfolio', e.target.value)} /></div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-ink-600 dark:text-ink-300">Resume</label>
                <div className="flex items-center gap-2">
                  <button className="input-field flex items-center justify-center gap-2 text-sm text-ink-500 transition hover:border-brand-400 hover:text-brand-600" onClick={() => updateField('resumeUploaded', true)}>
                    <Icons.Upload className="h-4 w-4" /> {form.resumeUploaded ?? user.resumeUploaded ? 'Resume uploaded ✓' : 'Upload resume (PDF)'}
                  </button>
                  {(form.resumeUploaded ?? user.resumeUploaded) && <button onClick={() => updateField('resumeUploaded', false)} className="rounded-lg p-2 text-ink-400 hover:text-danger-500"><Icons.X className="h-4 w-4" /></button>}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Modal>

      {/* Avatar picker modal */}
      <Modal open={showAvatarPicker} onClose={() => setShowAvatarPicker(false)} title="Choose Avatar" subtitle="Pick initials and a color theme" size="sm">
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-3">
            {avatarColors.map((color, idx) => (
              <button key={idx} onClick={() => pickAvatar(initials, idx)} className={`flex h-16 items-center justify-center rounded-2xl bg-gradient-to-br ${color} text-lg font-extrabold text-white shadow-lg transition hover:scale-105`}>
                {initials}
              </button>
            ))}
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-ink-600 dark:text-ink-300">Custom initials</label>
            <input className="input-field" maxLength={2} placeholder="AB" defaultValue={initials} onChange={(e) => { }} />
            <p className="mt-1 text-[11px] text-ink-400">Enter 1-2 characters for your avatar</p>
          </div>
        </div>
      </Modal>

      {/* Success toast */}
      {savedSuccess && (
        <div className="fixed bottom-6 right-6 z-[200] animate-fade-in-scale">
          <div className="glass-card flex items-center gap-3 px-5 py-3 shadow-xl">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-success-500"><Icons.Check className="h-4 w-4 text-white" /></div>
            <p className="text-sm font-bold text-ink-800 dark:text-ink-100">Profile saved successfully!</p>
          </div>
        </div>
      )}
    </div>
  );
}

function InfoField({ icon, label, value }: { icon: string; label: string; value: string }) {
  const Icon = (Icons as any)[icon] || Icons.Circle;
  return (
    <div className="glass-soft rounded-xl p-3">
      <div className="flex items-center gap-2 text-ink-400">
        <Icon className="h-3.5 w-3.5" />
        <span className="text-[10px] font-bold uppercase tracking-wider">{label}</span>
      </div>
      <p className="mt-1.5 text-sm font-semibold text-ink-800 dark:text-ink-100">{value}</p>
    </div>
  );
}
