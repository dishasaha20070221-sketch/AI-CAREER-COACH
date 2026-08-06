import { useState } from 'react';
import type { ResumeData, ResumeSectionId, EducationEntry, ExperienceEntry, ProjectEntry, CertificationEntry, AchievementEntry, LanguageEntry, HobbyEntry, ReferenceEntry } from '@/types';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Badge } from '@/components/ui/Badge';
import * as Icons from 'lucide-react';

interface EditorProps {
  data: ResumeData;
  section: ResumeSectionId;
  onUpdate: (patch: Partial<ResumeData>) => void;
}

const genId = () => `id-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;

export function ResumeEditor({ data, section, onUpdate }: EditorProps) {
  switch (section) {
    case 'personal': return <PersonalEditor data={data} onUpdate={onUpdate} />;
    case 'objective': return <ObjectiveEditor data={data} onUpdate={onUpdate} />;
    case 'education': return <ListEditor data={data} onUpdate={onUpdate} field="education" />;
    case 'skills': return <SkillsEditor data={data} onUpdate={onUpdate} />;
    case 'experience': return <ListEditor data={data} onUpdate={onUpdate} field="experience" />;
    case 'internships': return <ListEditor data={data} onUpdate={onUpdate} field="internships" />;
    case 'projects': return <ListEditor data={data} onUpdate={onUpdate} field="projects" />;
    case 'certifications': return <ListEditor data={data} onUpdate={onUpdate} field="certifications" />;
    case 'achievements': return <ListEditor data={data} onUpdate={onUpdate} field="achievements" />;
    case 'languages': return <ListEditor data={data} onUpdate={onUpdate} field="languages" />;
    case 'hobbies': return <ListEditor data={data} onUpdate={onUpdate} field="hobbies" />;
    case 'references': return <ListEditor data={data} onUpdate={onUpdate} field="references" />;
    case 'links': return <LinksEditor data={data} onUpdate={onUpdate} />;
    default: return null;
  }
}

function EditorShell({ title, children }: { title: string; children: React.ReactNode }) {
  return <div className="space-y-4"><h4 className="font-display text-sm font-bold text-ink-800 dark:text-ink-100">{title}</h4>{children}</div>;
}

function PersonalEditor({ data, onUpdate }: EditorProps) {
  const [photoInput, setPhotoInput] = useState('');
  const initials = data.fullName.split(' ').map((p) => p[0]).slice(0, 2).join('').toUpperCase();

  const handlePhoto = () => {
    if (photoInput.trim()) { onUpdate({ photo: photoInput.trim() }); setPhotoInput(''); }
  };

  return (
    <EditorShell title="Personal Information">
      {/* Photo */}
      <div className="flex items-center gap-4">
        {data.photo ? (
          <img src={data.photo} alt="Profile" className="h-16 w-16 rounded-2xl object-cover" />
        ) : (
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-accent-500 text-xl font-bold text-white">{initials}</div>
        )}
        <div className="flex-1 space-y-2">
          <input className="input-field" placeholder="Paste image URL..." value={photoInput} onChange={(e) => setPhotoInput(e.target.value)} />
          <div className="flex gap-2">
            <Button size="sm" variant="soft" onClick={handlePhoto} icon={<Icons.Upload className="h-3.5 w-3.5" />}>Upload Photo</Button>
            {data.photo && <Button size="sm" variant="ghost" onClick={() => onUpdate({ photo: '' })} icon={<Icons.Trash2 className="h-3.5 w-3.5" />}>Remove</Button>}
          </div>
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div><label className="mb-1.5 block text-xs font-semibold">Full Name</label><input className="input-field" value={data.fullName} onChange={(e) => onUpdate({ fullName: e.target.value })} /></div>
        <div><label className="mb-1.5 block text-xs font-semibold">Job Title</label><input className="input-field" value={data.jobTitle} onChange={(e) => onUpdate({ jobTitle: e.target.value })} /></div>
        <div><label className="mb-1.5 block text-xs font-semibold">Email</label><input className="input-field" value={data.email} onChange={(e) => onUpdate({ email: e.target.value })} /></div>
        <div><label className="mb-1.5 block text-xs font-semibold">Phone</label><input className="input-field" value={data.phone} onChange={(e) => onUpdate({ phone: e.target.value })} /></div>
        <div><label className="mb-1.5 block text-xs font-semibold">Location</label><input className="input-field" value={data.location} onChange={(e) => onUpdate({ location: e.target.value })} /></div>
        <div><label className="mb-1.5 block text-xs font-semibold">Website</label><input className="input-field" value={data.website} onChange={(e) => onUpdate({ website: e.target.value })} /></div>
      </div>
    </EditorShell>
  );
}

function ObjectiveEditor({ data, onUpdate }: EditorProps) {
  const words = data.objective.trim().split(/\s+/).length;
  return (
    <EditorShell title="Career Objective">
      <div>
        <div className="mb-1.5 flex items-center justify-between">
          <label className="text-xs font-semibold">Professional Summary / Objective</label>
          <span className={`text-[10px] font-bold ${words < 30 ? 'text-warning-500' : words > 80 ? 'text-warning-500' : 'text-success-500'}`}>{words} words {words < 30 ? '(too short)' : words > 80 ? '(too long)' : '(good)'}</span>
        </div>
        <textarea className="input-field min-h-[120px] resize-none" value={data.objective} onChange={(e) => onUpdate({ objective: e.target.value })} placeholder="Write a compelling 2-3 sentence summary..." />
        <p className="mt-1.5 text-[10px] text-ink-400">Aim for 30-80 words. Include your target role, key skills, and what you bring to the table.</p>
      </div>
    </EditorShell>
  );
}

function SkillsEditor({ data, onUpdate }: EditorProps) {
  const [input, setInput] = useState('');
  const add = () => { if (input.trim()) { onUpdate({ skills: [...data.skills, input.trim()] }); setInput(''); } };
  const remove = (s: string) => onUpdate({ skills: data.skills.filter((sk) => sk !== s) });

  return (
    <EditorShell title="Skills">
      <div className="flex gap-2">
        <input className="input-field flex-1" placeholder="Add a skill..." value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), add())} />
        <Button size="sm" variant="soft" onClick={add} icon={<Icons.Plus className="h-4 w-4" />}>Add</Button>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {data.skills.map((s) => (
          <span key={s} className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 dark:bg-brand-500/10 dark:text-brand-300">
            {s}<button onClick={() => remove(s)} className="text-brand-400 hover:text-danger-500"><Icons.X className="h-3 w-3" /></button>
          </span>
        ))}
        {data.skills.length === 0 && <p className="text-xs text-ink-400">No skills added yet.</p>}
      </div>
    </EditorShell>
  );
}

function LinksEditor({ data, onUpdate }: EditorProps) {
  return (
    <EditorShell title="Social Links">
      <div className="grid gap-4">
        <div><label className="mb-1.5 block text-xs font-semibold flex items-center gap-1.5"><Icons.Linkedin className="h-3.5 w-3.5 text-brand-500" />LinkedIn</label><input className="input-field" placeholder="linkedin.com/in/username" value={data.linkedin} onChange={(e) => onUpdate({ linkedin: e.target.value })} /></div>
        <div><label className="mb-1.5 block text-xs font-semibold flex items-center gap-1.5"><Icons.Github className="h-3.5 w-3.5" />GitHub</label><input className="input-field" placeholder="github.com/username" value={data.github} onChange={(e) => onUpdate({ github: e.target.value })} /></div>
        <div><label className="mb-1.5 block text-xs font-semibold flex items-center gap-1.5"><Icons.Globe className="h-3.5 w-3.5" />Portfolio</label><input className="input-field" placeholder="yourname.dev" value={data.portfolio} onChange={(e) => onUpdate({ portfolio: e.target.value })} /></div>
      </div>
    </EditorShell>
  );
}

// ==================== Generic List Editor with Add/Edit/Delete ====================
type ListField = 'education' | 'experience' | 'internships' | 'projects' | 'certifications' | 'achievements' | 'languages' | 'hobbies' | 'references';

function ListEditor({ data, onUpdate, field }: EditorProps & { field: ListField }) {
  const items = data[field] as any[];
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState<any>(null);

  const handleAdd = () => {
    setForm(getEmptyItem(field));
    setShowAdd(true);
    setEditingId(null);
  };

  const handleEdit = (item: any) => {
    setForm({ ...item });
    setEditingId(item.id);
    setShowAdd(false);
  };

  const handleSave = () => {
    if (editingId) {
      onUpdate({ [field]: items.map((i) => i.id === editingId ? form : i) } as any);
    } else {
      onUpdate({ [field]: [...items, { ...form, id: genId() }] } as any);
    }
    setEditingId(null); setShowAdd(false); setForm(null);
  };

  const handleDelete = (id: string) => {
    onUpdate({ [field]: items.filter((i) => i.id !== id) } as any);
  };

  const handleCancel = () => { setEditingId(null); setShowAdd(false); setForm(null); };

  const labels = getLabels(field);

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h4 className="font-display text-sm font-bold text-ink-800 dark:text-ink-100">{labels.title}</h4>
        <Button size="sm" variant="soft" onClick={handleAdd} icon={<Icons.Plus className="h-3.5 w-3.5" />}>Add</Button>
      </div>

      {/* List items */}
      {items.length === 0 ? (
        <p className="py-4 text-center text-xs text-ink-400">No entries yet. Click "Add" to create one.</p>
      ) : (
        <div className="space-y-2">
          {items.map((item) => (
            <div key={item.id} className="glass-soft flex items-center gap-3 rounded-xl p-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-brand-soft"><labels.Icon className="h-4 w-4 text-brand-600 dark:text-brand-400" /></div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold text-ink-800 dark:text-ink-100">{labels.primary(item)}</p>
                <p className="text-[10px] text-ink-400">{labels.secondary(item)}</p>
              </div>
              <button onClick={() => handleEdit(item)} className="rounded-lg p-1.5 text-ink-400 transition hover:bg-ink-100 hover:text-brand-500 dark:hover:bg-ink-800"><Icons.Pencil className="h-3.5 w-3.5" /></button>
              <button onClick={() => handleDelete(item.id)} className="rounded-lg p-1.5 text-ink-400 transition hover:bg-ink-100 hover:text-danger-500 dark:hover:bg-ink-800"><Icons.Trash2 className="h-3.5 w-3.5" /></button>
            </div>
          ))}
        </div>
      )}

      {/* Add/Edit modal */}
      <Modal open={!!form} onClose={handleCancel} title={editingId ? `Edit ${labels.singular}` : `Add ${labels.singular}`} size="md"
        footer={<div className="flex justify-between"><Button variant="ghost" onClick={handleCancel}>Cancel</Button><Button onClick={handleSave} icon={<Icons.Check className="h-4 w-4" />}>Save</Button></div>}>
        {form && <ItemForm field={field} form={form} setForm={setForm} />}
      </Modal>
    </div>
  );
}

function ItemForm({ field, form, setForm }: { field: ListField; form: any; setForm: (f: any) => void }) {
  const upd = (key: string, val: any) => setForm({ ...form, [key]: val });

  switch (field) {
    case 'education':
      return (
        <div className="grid gap-4 sm:grid-cols-2">
          <div><label className="mb-1.5 block text-xs font-semibold">Institution</label><input className="input-field" value={form.institution || ''} onChange={(e) => upd('institution', e.target.value)} /></div>
          <div><label className="mb-1.5 block text-xs font-semibold">Degree</label><input className="input-field" value={form.degree || ''} onChange={(e) => upd('degree', e.target.value)} /></div>
          <div><label className="mb-1.5 block text-xs font-semibold">Field of Study</label><input className="input-field" value={form.field || ''} onChange={(e) => upd('field', e.target.value)} /></div>
          <div><label className="mb-1.5 block text-xs font-semibold">Grade / Percentage</label><input className="input-field" value={form.grade || ''} onChange={(e) => upd('grade', e.target.value)} /></div>
          <div><label className="mb-1.5 block text-xs font-semibold">Start Date</label><input className="input-field" placeholder="2024" value={form.startDate || ''} onChange={(e) => upd('startDate', e.target.value)} /></div>
          <div><label className="mb-1.5 block text-xs font-semibold">End Date</label><input className="input-field" placeholder="2026" value={form.endDate || ''} onChange={(e) => upd('endDate', e.target.value)} /></div>
          <div className="sm:col-span-2"><label className="mb-1.5 block text-xs font-semibold">Location</label><input className="input-field" value={form.location || ''} onChange={(e) => upd('location', e.target.value)} /></div>
        </div>
      );
    case 'experience':
    case 'internships':
      return (
        <div className="grid gap-4 sm:grid-cols-2">
          <div><label className="mb-1.5 block text-xs font-semibold">Role</label><input className="input-field" value={form.role || ''} onChange={(e) => upd('role', e.target.value)} /></div>
          <div><label className="mb-1.5 block text-xs font-semibold">Company</label><input className="input-field" value={form.company || ''} onChange={(e) => upd('company', e.target.value)} /></div>
          <div><label className="mb-1.5 block text-xs font-semibold">Location</label><input className="input-field" value={form.location || ''} onChange={(e) => upd('location', e.target.value)} /></div>
          <div className="flex items-center gap-2 pt-6">
            <input type="checkbox" checked={form.current || false} onChange={(e) => upd('current', e.target.checked)} className="h-4 w-4 rounded text-brand-500" />
            <label className="text-xs font-semibold">Currently working here</label>
          </div>
          <div><label className="mb-1.5 block text-xs font-semibold">Start Date</label><input className="input-field" placeholder="Jan 2025" value={form.startDate || ''} onChange={(e) => upd('startDate', e.target.value)} /></div>
          <div><label className="mb-1.5 block text-xs font-semibold">End Date</label><input className="input-field" placeholder="Present" value={form.endDate || ''} onChange={(e) => upd('endDate', e.target.value)} /></div>
          <div className="sm:col-span-2"><label className="mb-1.5 block text-xs font-semibold">Description</label><textarea className="input-field min-h-[80px] resize-none" value={form.description || ''} onChange={(e) => upd('description', e.target.value)} /></div>
        </div>
      );
    case 'projects':
      return (
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2"><label className="mb-1.5 block text-xs font-semibold">Project Title</label><input className="input-field" value={form.title || ''} onChange={(e) => upd('title', e.target.value)} /></div>
          <div className="sm:col-span-2"><label className="mb-1.5 block text-xs font-semibold">Technologies Used</label><input className="input-field" placeholder="React, Node.js, MongoDB" value={form.tech || ''} onChange={(e) => upd('tech', e.target.value)} /></div>
          <div className="sm:col-span-2"><label className="mb-1.5 block text-xs font-semibold">Link</label><input className="input-field" placeholder="github.com/username/project" value={form.link || ''} onChange={(e) => upd('link', e.target.value)} /></div>
          <div className="sm:col-span-2"><label className="mb-1.5 block text-xs font-semibold">Description</label><textarea className="input-field min-h-[80px] resize-none" value={form.description || ''} onChange={(e) => upd('description', e.target.value)} /></div>
        </div>
      );
    case 'certifications':
      return (
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2"><label className="mb-1.5 block text-xs font-semibold">Certification Name</label><input className="input-field" value={form.name || ''} onChange={(e) => upd('name', e.target.value)} /></div>
          <div><label className="mb-1.5 block text-xs font-semibold">Issuer</label><input className="input-field" value={form.issuer || ''} onChange={(e) => upd('issuer', e.target.value)} /></div>
          <div><label className="mb-1.5 block text-xs font-semibold">Date</label><input className="input-field" placeholder="Jun 2025" value={form.date || ''} onChange={(e) => upd('date', e.target.value)} /></div>
          <div className="sm:col-span-2"><label className="mb-1.5 block text-xs font-semibold">Credential ID</label><input className="input-field" value={form.credentialId || ''} onChange={(e) => upd('credentialId', e.target.value)} /></div>
        </div>
      );
    case 'achievements':
      return (
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2"><label className="mb-1.5 block text-xs font-semibold">Title</label><input className="input-field" value={form.title || ''} onChange={(e) => upd('title', e.target.value)} /></div>
          <div><label className="mb-1.5 block text-xs font-semibold">Date</label><input className="input-field" placeholder="Aug 2025" value={form.date || ''} onChange={(e) => upd('date', e.target.value)} /></div>
          <div className="sm:col-span-2"><label className="mb-1.5 block text-xs font-semibold">Description</label><textarea className="input-field min-h-[60px] resize-none" value={form.description || ''} onChange={(e) => upd('description', e.target.value)} /></div>
        </div>
      );
    case 'languages':
      return (
        <div className="grid gap-4 sm:grid-cols-2">
          <div><label className="mb-1.5 block text-xs font-semibold">Language</label><input className="input-field" value={form.name || ''} onChange={(e) => upd('name', e.target.value)} /></div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold">Proficiency</label>
            <select className="input-field" value={form.proficiency || 'Intermediate'} onChange={(e) => upd('proficiency', e.target.value)}>
              <option>Native</option><option>Fluent</option><option>Intermediate</option><option>Basic</option>
            </select>
          </div>
        </div>
      );
    case 'hobbies':
      return <div><label className="mb-1.5 block text-xs font-semibold">Hobby / Interest</label><input className="input-field" value={form.name || ''} onChange={(e) => upd('name', e.target.value)} /></div>;
    case 'references':
      return (
        <div className="grid gap-4 sm:grid-cols-2">
          <div><label className="mb-1.5 block text-xs font-semibold">Name</label><input className="input-field" value={form.name || ''} onChange={(e) => upd('name', e.target.value)} /></div>
          <div><label className="mb-1.5 block text-xs font-semibold">Role / Title</label><input className="input-field" value={form.role || ''} onChange={(e) => upd('role', e.target.value)} /></div>
          <div><label className="mb-1.5 block text-xs font-semibold">Company</label><input className="input-field" value={form.company || ''} onChange={(e) => upd('company', e.target.value)} /></div>
          <div><label className="mb-1.5 block text-xs font-semibold">Email</label><input className="input-field" value={form.email || ''} onChange={(e) => upd('email', e.target.value)} /></div>
          <div><label className="mb-1.5 block text-xs font-semibold">Phone</label><input className="input-field" value={form.phone || ''} onChange={(e) => upd('phone', e.target.value)} /></div>
        </div>
      );
    default: return null;
  }
}

function getEmptyItem(field: ListField): any {
  switch (field) {
    case 'education': return { institution: '', degree: '', field: '', startDate: '', endDate: '', grade: '', location: '' };
    case 'experience':
    case 'internships': return { role: '', company: '', location: '', startDate: '', endDate: '', current: false, description: '' };
    case 'projects': return { title: '', tech: '', link: '', description: '' };
    case 'certifications': return { name: '', issuer: '', date: '', credentialId: '' };
    case 'achievements': return { title: '', description: '', date: '' };
    case 'languages': return { name: '', proficiency: 'Intermediate' };
    case 'hobbies': return { name: '' };
    case 'references': return { name: '', role: '', company: '', email: '', phone: '' };
    default: return {};
  }
}

function getLabels(field: ListField): { title: string; singular: string; Icon: any; primary: (i: any) => string; secondary: (i: any) => string } {
  switch (field) {
    case 'education': return { title: 'Education', singular: 'Education Entry', Icon: Icons.GraduationCap, primary: (i) => `${i.degree} — ${i.field}`, secondary: (i) => `${i.institution} · ${i.startDate}–${i.endDate}` };
    case 'experience': return { title: 'Work Experience', singular: 'Experience', Icon: Icons.Briefcase, primary: (i) => i.role, secondary: (i) => `${i.company} · ${i.startDate}–${i.endDate}` };
    case 'internships': return { title: 'Internships', singular: 'Internship', Icon: Icons.Building2, primary: (i) => i.role, secondary: (i) => `${i.company} · ${i.startDate}–${i.endDate}` };
    case 'projects': return { title: 'Projects', singular: 'Project', Icon: Icons.FolderGit2, primary: (i) => i.title, secondary: (i) => i.tech };
    case 'certifications': return { title: 'Certifications', singular: 'Certification', Icon: Icons.Award, primary: (i) => i.name, secondary: (i) => `${i.issuer} · ${i.date}` };
    case 'achievements': return { title: 'Achievements', singular: 'Achievement', Icon: Icons.Trophy, primary: (i) => i.title, secondary: (i) => `${i.date} · ${i.description}` };
    case 'languages': return { title: 'Languages', singular: 'Language', Icon: Icons.Languages, primary: (i) => i.name, secondary: (i) => i.proficiency };
    case 'hobbies': return { title: 'Hobbies & Interests', singular: 'Hobby', Icon: Icons.Heart, primary: (i) => i.name, secondary: () => '' };
    case 'references': return { title: 'References', singular: 'Reference', Icon: Icons.Users, primary: (i) => i.name, secondary: (i) => `${i.role} · ${i.company}` };
    default: return { title: '', singular: '', Icon: Icons.Circle, primary: () => '', secondary: () => '' };
  }
}
