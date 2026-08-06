import type { ResumeData, ResumeTemplateId } from '@/types';
import { resumeTemplates } from '@/data/resumeData';
import * as Icons from 'lucide-react';

interface PreviewProps {
  data: ResumeData;
  templateId: ResumeTemplateId;
  scale?: number;
}

export function ResumePreview({ data, templateId, scale = 1 }: PreviewProps) {
  const template = resumeTemplates.find((t) => t.id === templateId) || resumeTemplates[0];

  switch (templateId) {
    case 'classic':
      return <ClassicTemplate data={data} accent={template.accentColor} font={template.fontFamily} scale={scale} />;
    case 'minimal':
      return <MinimalTemplate data={data} accent={template.accentColor} font={template.fontFamily} scale={scale} />;
    case 'creative':
      return <CreativeTemplate data={data} accent={template.accentColor} font={template.fontFamily} scale={scale} />;
    default:
      return <ModernTemplate data={data} accent={template.accentColor} font={template.fontFamily} scale={scale} />;
  }
}

function formatDateRange(start: string, end: string, current?: boolean): string {
  return `${start} — ${current ? 'Present' : end}`;
}

function SectionTitle({ children, accent, variant }: { children: React.ReactNode; accent: string; variant: 'bar' | 'underline' | 'icon' }) {
  if (variant === 'underline') {
    return <h3 className="mb-2 text-[13px] font-bold uppercase tracking-wider" style={{ color: accent, borderBottom: `2px solid ${accent}33`, paddingBottom: '4px' }}>{children}</h3>;
  }
  if (variant === 'icon') {
    return <h3 className="mb-2 flex items-center gap-1.5 text-[13px] font-bold uppercase tracking-wider" style={{ color: accent }}><span className="inline-block h-3 w-1 rounded-full" style={{ background: accent }} />{children}</h3>;
  }
  return <h3 className="mb-2 text-[13px] font-bold uppercase tracking-wider" style={{ color: accent, borderLeft: `3px solid ${accent}`, paddingLeft: '8px' }}>{children}</h3>;
}

// ==================== Modern Template (two-column) ====================
function ModernTemplate({ data, accent, font, scale }: { data: ResumeData; accent: string; font: string; scale: number }) {
  const initials = data.fullName.split(' ').map((p) => p[0]).slice(0, 2).join('').toUpperCase();
  return (
    <div className="resume-page bg-white text-gray-800" style={{ fontFamily: font, transform: `scale(${scale})`, transformOrigin: 'top center', width: `${100 / scale}%` }}>
      <div className="flex">
        {/* Sidebar */}
        <div className="w-1/3 p-5 text-white" style={{ background: accent, minHeight: '100%' }}>
          {data.photo ? (
            <img src={data.photo} alt={data.fullName} className="mx-auto mb-4 h-24 w-24 rounded-full object-cover border-4 border-white/30" />
          ) : (
            <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-white/20 text-3xl font-bold border-4 border-white/30">{initials}</div>
          )}
          <div className="space-y-4 text-xs">
            <div>
              <h4 className="mb-1.5 font-bold uppercase tracking-wider text-white/80 text-[10px]">Contact</h4>
              <div className="space-y-1.5 text-white/95">
                <p className="flex items-start gap-1.5"><Icons.Mail className="mt-0.5 h-3 w-3 shrink-0" />{data.email}</p>
                <p className="flex items-start gap-1.5"><Icons.Phone className="mt-0.5 h-3 w-3 shrink-0" />{data.phone}</p>
                <p className="flex items-start gap-1.5"><Icons.MapPin className="mt-0.5 h-3 w-3 shrink-0" />{data.location}</p>
              </div>
            </div>
            {data.sectionVisibility.skills && data.skills.length > 0 && (
              <div>
                <h4 className="mb-1.5 font-bold uppercase tracking-wider text-white/80 text-[10px]">Skills</h4>
                <div className="flex flex-wrap gap-1">
                  {data.skills.map((s) => <span key={s} className="rounded bg-white/20 px-1.5 py-0.5 text-[10px]">{s}</span>)}
                </div>
              </div>
            )}
            {data.sectionVisibility.languages && data.languages.length > 0 && (
              <div>
                <h4 className="mb-1.5 font-bold uppercase tracking-wider text-white/80 text-[10px]">Languages</h4>
                {data.languages.map((l) => <p key={l.id} className="text-white/95 text-[11px]">{l.name} — <span className="text-white/70">{l.proficiency}</span></p>)}
              </div>
            )}
            {data.sectionVisibility.hobbies && data.hobbies.length > 0 && (
              <div>
                <h4 className="mb-1.5 font-bold uppercase tracking-wider text-white/80 text-[10px]">Hobbies</h4>
                <p className="text-white/95 text-[11px]">{data.hobbies.map((h) => h.name).join(', ')}</p>
              </div>
            )}
            {data.sectionVisibility.links && (
              <div>
                <h4 className="mb-1.5 font-bold uppercase tracking-wider text-white/80 text-[10px]">Links</h4>
                <div className="space-y-1 text-white/95 text-[11px]">
                  {data.linkedin && <p>{data.linkedin}</p>}
                  {data.github && <p>{data.github}</p>}
                  {data.portfolio && <p>{data.portfolio}</p>}
                </div>
              </div>
            )}
          </div>
        </div>
        {/* Main */}
        <div className="w-2/3 p-5">
          <h1 className="text-2xl font-extrabold text-gray-900">{data.fullName}</h1>
          <p className="mb-3 text-sm font-semibold" style={{ color: accent }}>{data.jobTitle}</p>
          {data.sectionVisibility.objective && data.objective && (
            <div className="mb-3">
              <SectionTitle accent={accent} variant="bar">Profile</SectionTitle>
              <p className="text-[11px] leading-relaxed text-gray-600">{data.objective}</p>
            </div>
          )}
          {data.sectionVisibility.experience && data.experience.length > 0 && (
            <div className="mb-3">
              <SectionTitle accent={accent} variant="bar">Experience</SectionTitle>
              {data.experience.map((e) => (
                <div key={e.id} className="mb-2">
                  <div className="flex justify-between"><p className="text-[12px] font-bold text-gray-800">{e.role}</p><p className="text-[10px] text-gray-400">{formatDateRange(e.startDate, e.endDate, e.current)}</p></div>
                  <p className="text-[11px] text-gray-500">{e.company} · {e.location}</p>
                  <p className="mt-0.5 text-[11px] leading-relaxed text-gray-600">{e.description}</p>
                </div>
              ))}
            </div>
          )}
          {data.sectionVisibility.internships && data.internships.length > 0 && (
            <div className="mb-3">
              <SectionTitle accent={accent} variant="bar">Internships</SectionTitle>
              {data.internships.map((e) => (
                <div key={e.id} className="mb-2">
                  <div className="flex justify-between"><p className="text-[12px] font-bold text-gray-800">{e.role}</p><p className="text-[10px] text-gray-400">{formatDateRange(e.startDate, e.endDate)}</p></div>
                  <p className="text-[11px] text-gray-500">{e.company} · {e.location}</p>
                  <p className="mt-0.5 text-[11px] leading-relaxed text-gray-600">{e.description}</p>
                </div>
              ))}
            </div>
          )}
          {data.sectionVisibility.education && data.education.length > 0 && (
            <div className="mb-3">
              <SectionTitle accent={accent} variant="bar">Education</SectionTitle>
              {data.education.map((e) => (
                <div key={e.id} className="mb-1.5">
                  <div className="flex justify-between"><p className="text-[12px] font-bold text-gray-800">{e.degree} — {e.field}</p><p className="text-[10px] text-gray-400">{e.startDate}–{e.endDate}</p></div>
                  <p className="text-[11px] text-gray-500">{e.institution} · {e.location}</p>
                  <p className="text-[10px] text-gray-400">{e.grade}</p>
                </div>
              ))}
            </div>
          )}
          {data.sectionVisibility.projects && data.projects.length > 0 && (
            <div className="mb-3">
              <SectionTitle accent={accent} variant="bar">Projects</SectionTitle>
              {data.projects.map((p) => (
                <div key={p.id} className="mb-1.5">
                  <p className="text-[12px] font-bold text-gray-800">{p.title}</p>
                  <p className="text-[10px] text-gray-400">{p.tech}</p>
                  <p className="mt-0.5 text-[11px] leading-relaxed text-gray-600">{p.description}</p>
                </div>
              ))}
            </div>
          )}
          {data.sectionVisibility.certifications && data.certifications.length > 0 && (
            <div className="mb-3">
              <SectionTitle accent={accent} variant="bar">Certifications</SectionTitle>
              {data.certifications.map((c) => (
                <div key={c.id} className="mb-1">
                  <p className="text-[12px] font-bold text-gray-800">{c.name}</p>
                  <p className="text-[10px] text-gray-400">{c.issuer} · {c.date}</p>
                </div>
              ))}
            </div>
          )}
          {data.sectionVisibility.achievements && data.achievements.length > 0 && (
            <div className="mb-3">
              <SectionTitle accent={accent} variant="bar">Achievements</SectionTitle>
              {data.achievements.map((a) => (
                <div key={a.id} className="mb-1">
                  <p className="text-[12px] font-bold text-gray-800">{a.title}</p>
                  <p className="text-[10px] leading-relaxed text-gray-500">{a.description}</p>
                </div>
              ))}
            </div>
          )}
          {data.sectionVisibility.references && data.references.length > 0 && (
            <div>
              <SectionTitle accent={accent} variant="bar">References</SectionTitle>
              {data.references.map((r) => (
                <div key={r.id} className="mb-1">
                  <p className="text-[12px] font-bold text-gray-800">{r.name}</p>
                  <p className="text-[10px] text-gray-500">{r.role} · {r.company}</p>
                  <p className="text-[10px] text-gray-400">{r.email} · {r.phone}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ==================== Classic Template ====================
function ClassicTemplate({ data, accent, font, scale }: { data: ResumeData; accent: string; font: string; scale: number }) {
  const initials = data.fullName.split(' ').map((p) => p[0]).slice(0, 2).join('').toUpperCase();
  return (
    <div className="resume-page bg-white text-gray-800 p-8" style={{ fontFamily: font, transform: `scale(${scale})`, transformOrigin: 'top center', width: `${100 / scale}%` }}>
      <div className="mb-4 border-b-2 text-center" style={{ borderColor: accent, paddingBottom: '12px' }}>
        {data.photo ? (
          <img src={data.photo} alt={data.fullName} className="mx-auto mb-2 h-20 w-20 rounded-full object-cover" />
        ) : (
          <div className="mx-auto mb-2 flex h-16 w-16 items-center justify-center rounded-full text-2xl font-bold text-white" style={{ background: accent }}>{initials}</div>
        )}
        <h1 className="text-3xl font-bold text-gray-900" style={{ letterSpacing: '1px' }}>{data.fullName}</h1>
        <p className="text-sm font-semibold uppercase tracking-widest" style={{ color: accent }}>{data.jobTitle}</p>
        <div className="mt-2 flex flex-wrap justify-center gap-3 text-[11px] text-gray-500">
          <span>{data.email}</span><span>·</span><span>{data.phone}</span><span>·</span><span>{data.location}</span>
          {data.linkedin && <><span>·</span><span>{data.linkedin}</span></>}
          {data.github && <><span>·</span><span>{data.github}</span></>}
        </div>
      </div>
      <div className="space-y-4">
        {data.sectionVisibility.objective && data.objective && (
          <div><SectionTitle accent={accent} variant="underline">Professional Summary</SectionTitle><p className="text-[12px] leading-relaxed text-gray-600">{data.objective}</p></div>
        )}
        {data.sectionVisibility.experience && data.experience.length > 0 && (
          <div><SectionTitle accent={accent} variant="underline">Work Experience</SectionTitle>
            {data.experience.map((e) => (
              <div key={e.id} className="mb-2">
                <div className="flex justify-between"><p className="text-[13px] font-bold text-gray-800">{e.role}, {e.company}</p><p className="text-[11px] text-gray-400">{formatDateRange(e.startDate, e.endDate, e.current)}</p></div>
                <p className="text-[11px] italic text-gray-500">{e.location}</p>
                <p className="mt-0.5 text-[12px] leading-relaxed text-gray-600">{e.description}</p>
              </div>
            ))}
          </div>
        )}
        {data.sectionVisibility.internships && data.internships.length > 0 && (
          <div><SectionTitle accent={accent} variant="underline">Internships</SectionTitle>
            {data.internships.map((e) => (
              <div key={e.id} className="mb-2">
                <div className="flex justify-between"><p className="text-[13px] font-bold text-gray-800">{e.role}, {e.company}</p><p className="text-[11px] text-gray-400">{formatDateRange(e.startDate, e.endDate)}</p></div>
                <p className="mt-0.5 text-[12px] leading-relaxed text-gray-600">{e.description}</p>
              </div>
            ))}
          </div>
        )}
        {data.sectionVisibility.education && data.education.length > 0 && (
          <div><SectionTitle accent={accent} variant="underline">Education</SectionTitle>
            {data.education.map((e) => (
              <div key={e.id} className="mb-1.5">
                <div className="flex justify-between"><p className="text-[13px] font-bold text-gray-800">{e.degree} in {e.field}</p><p className="text-[11px] text-gray-400">{e.startDate}–{e.endDate}</p></div>
                <p className="text-[12px] text-gray-600">{e.institution}, {e.location}</p><p className="text-[11px] text-gray-400">{e.grade}</p>
              </div>
            ))}
          </div>
        )}
        {data.sectionVisibility.projects && data.projects.length > 0 && (
          <div><SectionTitle accent={accent} variant="underline">Projects</SectionTitle>
            {data.projects.map((p) => (
              <div key={p.id} className="mb-1.5"><p className="text-[13px] font-bold text-gray-800">{p.title}</p><p className="text-[11px] italic text-gray-400">{p.tech}</p><p className="mt-0.5 text-[12px] leading-relaxed text-gray-600">{p.description}</p></div>
            ))}
          </div>
        )}
        {data.sectionVisibility.skills && data.skills.length > 0 && (
          <div><SectionTitle accent={accent} variant="underline">Skills</SectionTitle><p className="text-[12px] text-gray-600">{data.skills.join(' · ')}</p></div>
        )}
        {data.sectionVisibility.certifications && data.certifications.length > 0 && (
          <div><SectionTitle accent={accent} variant="underline">Certifications</SectionTitle>
            {data.certifications.map((c) => <p key={c.id} className="text-[12px] text-gray-600"><strong>{c.name}</strong> — {c.issuer} ({c.date})</p>)}
          </div>
        )}
        {data.sectionVisibility.achievements && data.achievements.length > 0 && (
          <div><SectionTitle accent={accent} variant="underline">Achievements</SectionTitle>
            {data.achievements.map((a) => <p key={a.id} className="text-[12px] text-gray-600"><strong>{a.title}</strong> ({a.date}) — {a.description}</p>)}
          </div>
        )}
        {data.sectionVisibility.languages && data.languages.length > 0 && (
          <div><SectionTitle accent={accent} variant="underline">Languages</SectionTitle><p className="text-[12px] text-gray-600">{data.languages.map((l) => `${l.name} (${l.proficiency})`).join(' · ')}</p></div>
        )}
        {data.sectionVisibility.hobbies && data.hobbies.length > 0 && (
          <div><SectionTitle accent={accent} variant="underline">Interests</SectionTitle><p className="text-[12px] text-gray-600">{data.hobbies.map((h) => h.name).join(' · ')}</p></div>
        )}
        {data.sectionVisibility.references && data.references.length > 0 && (
          <div><SectionTitle accent={accent} variant="underline">References</SectionTitle>
            {data.references.map((r) => <p key={r.id} className="text-[12px] text-gray-600"><strong>{r.name}</strong> — {r.role}, {r.company} ({r.email}, {r.phone})</p>)}
          </div>
        )}
      </div>
    </div>
  );
}

// ==================== Minimal Template ====================
function MinimalTemplate({ data, accent, font, scale }: { data: ResumeData; accent: string; font: string; scale: number }) {
  const initials = data.fullName.split(' ').map((p) => p[0]).slice(0, 2).join('').toUpperCase();
  return (
    <div className="resume-page bg-white text-gray-800 p-10" style={{ fontFamily: font, transform: `scale(${scale})`, transformOrigin: 'top center', width: `${100 / scale}%` }}>
      <div className="mb-6 flex items-center gap-5">
        {data.photo ? (
          <img src={data.photo} alt={data.fullName} className="h-16 w-16 rounded-full object-cover" />
        ) : (
          <div className="flex h-16 w-16 items-center justify-center rounded-full text-xl font-bold text-gray-300 border-2" style={{ borderColor: accent + '40' }}>{initials}</div>
        )}
        <div>
          <h1 className="text-3xl font-extralight tracking-tight text-gray-900">{data.fullName}</h1>
          <p className="text-sm font-light tracking-wide" style={{ color: accent }}>{data.jobTitle}</p>
          <div className="mt-1 flex flex-wrap gap-2 text-[11px] font-light text-gray-400">
            <span>{data.email}</span><span>·</span><span>{data.phone}</span><span>·</span><span>{data.location}</span>
          </div>
          {data.sectionVisibility.links && (data.linkedin || data.github || data.portfolio) && (
            <div className="mt-0.5 flex flex-wrap gap-2 text-[11px] font-light text-gray-400">
              {data.linkedin && <span>{data.linkedin}</span>}
              {data.github && <span>· {data.github}</span>}
              {data.portfolio && <span>· {data.portfolio}</span>}
            </div>
          )}
        </div>
      </div>
      <div className="space-y-5">
        {data.sectionVisibility.objective && data.objective && (
          <div><SectionTitle accent={accent} variant="icon">About</SectionTitle><p className="text-[12px] font-light leading-relaxed text-gray-600">{data.objective}</p></div>
        )}
        {data.sectionVisibility.experience && data.experience.length > 0 && (
          <div><SectionTitle accent={accent} variant="icon">Experience</SectionTitle>
            {data.experience.map((e) => (
              <div key={e.id} className="mb-3 pl-3" style={{ borderLeft: `2px solid ${accent}20` }}>
                <div className="flex justify-between"><p className="text-[13px] font-semibold text-gray-800">{e.role}</p><p className="text-[11px] font-light text-gray-400">{formatDateRange(e.startDate, e.endDate, e.current)}</p></div>
                <p className="text-[11px] font-light text-gray-500">{e.company} · {e.location}</p>
                <p className="mt-1 text-[12px] font-light leading-relaxed text-gray-600">{e.description}</p>
              </div>
            ))}
          </div>
        )}
        {data.sectionVisibility.internships && data.internships.length > 0 && (
          <div><SectionTitle accent={accent} variant="icon">Internships</SectionTitle>
            {data.internships.map((e) => (
              <div key={e.id} className="mb-2 pl-3" style={{ borderLeft: `2px solid ${accent}20` }}>
                <div className="flex justify-between"><p className="text-[13px] font-semibold text-gray-800">{e.role}</p><p className="text-[11px] font-light text-gray-400">{formatDateRange(e.startDate, e.endDate)}</p></div>
                <p className="text-[11px] font-light text-gray-500">{e.company}</p>
                <p className="mt-1 text-[12px] font-light leading-relaxed text-gray-600">{e.description}</p>
              </div>
            ))}
          </div>
        )}
        {data.sectionVisibility.education && data.education.length > 0 && (
          <div><SectionTitle accent={accent} variant="icon">Education</SectionTitle>
            {data.education.map((e) => (
              <div key={e.id} className="mb-1.5">
                <div className="flex justify-between"><p className="text-[13px] font-semibold text-gray-800">{e.degree} — {e.field}</p><p className="text-[11px] font-light text-gray-400">{e.startDate}–{e.endDate}</p></div>
                <p className="text-[12px] font-light text-gray-600">{e.institution}</p><p className="text-[11px] font-light text-gray-400">{e.grade}</p>
              </div>
            ))}
          </div>
        )}
        {data.sectionVisibility.projects && data.projects.length > 0 && (
          <div><SectionTitle accent={accent} variant="icon">Projects</SectionTitle>
            {data.projects.map((p) => (
              <div key={p.id} className="mb-2"><p className="text-[13px] font-semibold text-gray-800">{p.title}</p><p className="text-[11px] font-light text-gray-400">{p.tech}</p><p className="mt-0.5 text-[12px] font-light leading-relaxed text-gray-600">{p.description}</p></div>
            ))}
          </div>
        )}
        {data.sectionVisibility.skills && data.skills.length > 0 && (
          <div><SectionTitle accent={accent} variant="icon">Skills</SectionTitle><div className="flex flex-wrap gap-2">{data.skills.map((s) => <span key={s} className="rounded-full px-2.5 py-0.5 text-[11px] font-light text-gray-600" style={{ background: accent + '12' }}>{s}</span>)}</div></div>
        )}
        {data.sectionVisibility.certifications && data.certifications.length > 0 && (
          <div><SectionTitle accent={accent} variant="icon">Certifications</SectionTitle>{data.certifications.map((c) => <p key={c.id} className="text-[12px] font-light text-gray-600"><strong className="font-semibold">{c.name}</strong> — {c.issuer} · {c.date}</p>)}</div>
        )}
        {data.sectionVisibility.achievements && data.achievements.length > 0 && (
          <div><SectionTitle accent={accent} variant="icon">Achievements</SectionTitle>{data.achievements.map((a) => <p key={a.id} className="text-[12px] font-light text-gray-600"><strong className="font-semibold">{a.title}</strong> — {a.description}</p>)}</div>
        )}
        {data.sectionVisibility.languages && data.languages.length > 0 && (
          <div><SectionTitle accent={accent} variant="icon">Languages</SectionTitle><p className="text-[12px] font-light text-gray-600">{data.languages.map((l) => `${l.name} (${l.proficiency})`).join(' · ')}</p></div>
        )}
        {data.sectionVisibility.hobbies && data.hobbies.length > 0 && (
          <div><SectionTitle accent={accent} variant="icon">Interests</SectionTitle><p className="text-[12px] font-light text-gray-600">{data.hobbies.map((h) => h.name).join(' · ')}</p></div>
        )}
        {data.sectionVisibility.references && data.references.length > 0 && (
          <div><SectionTitle accent={accent} variant="icon">References</SectionTitle>{data.references.map((r) => <p key={r.id} className="text-[12px] font-light text-gray-600"><strong className="font-semibold">{r.name}</strong> — {r.role}, {r.company}</p>)}</div>
        )}
      </div>
    </div>
  );
}

// ==================== Creative Template ====================
function CreativeTemplate({ data, accent, font, scale }: { data: ResumeData; accent: string; font: string; scale: number }) {
  const initials = data.fullName.split(' ').map((p) => p[0]).slice(0, 2).join('').toUpperCase();
  return (
    <div className="resume-page bg-white text-gray-800" style={{ fontFamily: font, transform: `scale(${scale})`, transformOrigin: 'top center', width: `${100 / scale}%` }}>
      <div className="px-8 pb-4 pt-8 text-white" style={{ background: `linear-gradient(135deg, ${accent}, ${accent}dd)` }}>
        <div className="flex items-center gap-5">
          {data.photo ? (
            <img src={data.photo} alt={data.fullName} className="h-20 w-20 rounded-2xl object-cover border-4 border-white/20 shadow-lg" />
          ) : (
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-white/20 text-2xl font-extrabold border-4 border-white/20">{initials}</div>
          )}
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">{data.fullName}</h1>
            <p className="text-sm font-semibold uppercase tracking-widest text-white/80">{data.jobTitle}</p>
            <div className="mt-1.5 flex flex-wrap gap-3 text-[11px] text-white/90">
              <span>{data.email}</span><span>·</span><span>{data.phone}</span><span>·</span><span>{data.location}</span>
            </div>
            {data.sectionVisibility.links && (data.linkedin || data.github || data.portfolio) && (
              <div className="mt-0.5 flex flex-wrap gap-3 text-[11px] text-white/80">
                {data.linkedin && <span>{data.linkedin}</span>}
                {data.github && <span>· {data.github}</span>}
                {data.portfolio && <span>· {data.portfolio}</span>}
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-0">
        <div className="col-span-1 p-5" style={{ background: accent + '08' }}>
          {data.sectionVisibility.skills && data.skills.length > 0 && (
            <div className="mb-4"><SectionTitle accent={accent} variant="bar">Skills</SectionTitle><div className="flex flex-wrap gap-1">{data.skills.map((s) => <span key={s} className="rounded-lg px-2 py-0.5 text-[10px] font-semibold" style={{ background: accent + '15', color: accent }}>{s}</span>)}</div></div>
          )}
          {data.sectionVisibility.languages && data.languages.length > 0 && (
            <div className="mb-4"><SectionTitle accent={accent} variant="bar">Languages</SectionTitle>{data.languages.map((l) => <p key={l.id} className="text-[11px] text-gray-600">{l.name} — <span className="text-gray-400">{l.proficiency}</span></p>)}</div>
          )}
          {data.sectionVisibility.hobbies && data.hobbies.length > 0 && (
            <div className="mb-4"><SectionTitle accent={accent} variant="bar">Interests</SectionTitle><p className="text-[11px] text-gray-600">{data.hobbies.map((h) => h.name).join(', ')}</p></div>
          )}
          {data.sectionVisibility.certifications && data.certifications.length > 0 && (
            <div className="mb-4"><SectionTitle accent={accent} variant="bar">Certifications</SectionTitle>{data.certifications.map((c) => <p key={c.id} className="mb-1 text-[11px] text-gray-600"><strong>{c.name}</strong><br/><span className="text-gray-400">{c.issuer} · {c.date}</span></p>)}</div>
          )}
          {data.sectionVisibility.references && data.references.length > 0 && (
            <div><SectionTitle accent={accent} variant="bar">References</SectionTitle>{data.references.map((r) => <p key={r.id} className="mb-1 text-[11px] text-gray-600"><strong>{r.name}</strong><br/><span className="text-gray-400">{r.role}, {r.company}</span></p>)}</div>
          )}
        </div>
        <div className="col-span-2 p-5">
          {data.sectionVisibility.objective && data.objective && (
            <div className="mb-4"><SectionTitle accent={accent} variant="bar">Profile</SectionTitle><p className="text-[12px] leading-relaxed text-gray-600">{data.objective}</p></div>
          )}
          {data.sectionVisibility.experience && data.experience.length > 0 && (
            <div className="mb-4"><SectionTitle accent={accent} variant="bar">Experience</SectionTitle>
              {data.experience.map((e) => (
                <div key={e.id} className="mb-2"><div className="flex justify-between"><p className="text-[13px] font-bold text-gray-800">{e.role}</p><p className="text-[10px] text-gray-400">{formatDateRange(e.startDate, e.endDate, e.current)}</p></div>
                <p className="text-[11px] text-gray-500">{e.company} · {e.location}</p><p className="mt-0.5 text-[11px] leading-relaxed text-gray-600">{e.description}</p></div>
              ))}
            </div>
          )}
          {data.sectionVisibility.internships && data.internships.length > 0 && (
            <div className="mb-4"><SectionTitle accent={accent} variant="bar">Internships</SectionTitle>
              {data.internships.map((e) => (
                <div key={e.id} className="mb-2"><div className="flex justify-between"><p className="text-[13px] font-bold text-gray-800">{e.role}</p><p className="text-[10px] text-gray-400">{formatDateRange(e.startDate, e.endDate)}</p></div>
                <p className="text-[11px] text-gray-500">{e.company}</p><p className="mt-0.5 text-[11px] leading-relaxed text-gray-600">{e.description}</p></div>
              ))}
            </div>
          )}
          {data.sectionVisibility.education && data.education.length > 0 && (
            <div className="mb-4"><SectionTitle accent={accent} variant="bar">Education</SectionTitle>
              {data.education.map((e) => (
                <div key={e.id} className="mb-1.5"><div className="flex justify-between"><p className="text-[13px] font-bold text-gray-800">{e.degree} — {e.field}</p><p className="text-[10px] text-gray-400">{e.startDate}–{e.endDate}</p></div>
                <p className="text-[11px] text-gray-500">{e.institution}</p><p className="text-[10px] text-gray-400">{e.grade}</p></div>
              ))}
            </div>
          )}
          {data.sectionVisibility.projects && data.projects.length > 0 && (
            <div className="mb-4"><SectionTitle accent={accent} variant="bar">Projects</SectionTitle>
              {data.projects.map((p) => (
                <div key={p.id} className="mb-1.5"><p className="text-[13px] font-bold text-gray-800">{p.title}</p><p className="text-[10px] text-gray-400">{p.tech}</p><p className="mt-0.5 text-[11px] leading-relaxed text-gray-600">{p.description}</p></div>
              ))}
            </div>
          )}
          {data.sectionVisibility.achievements && data.achievements.length > 0 && (
            <div><SectionTitle accent={accent} variant="bar">Achievements</SectionTitle>
              {data.achievements.map((a) => <div key={a.id} className="mb-1"><p className="text-[13px] font-bold text-gray-800">{a.title}</p><p className="text-[10px] leading-relaxed text-gray-500">{a.description}</p></div>)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
