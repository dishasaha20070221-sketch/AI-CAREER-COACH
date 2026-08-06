import { useState, useEffect, useRef, useCallback } from 'react';
import { useApp } from '@/context/AppContext';
import { PageHeader, SectionCard } from '@/components/ui/Layout';
import { GlassCard } from '@/components/ui/GlassCard';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { ResumePreview } from '@/components/resume/ResumePreview';
import { ResumeAIPanel } from '@/components/resume/ResumeAIPanel';
import { ResumeEditor } from '@/components/resume/ResumeEditor';
import { createResumeFromUser, resumeTemplates, sectionMeta, downloadAsPDF, downloadAsDOCX, downloadAsJSON, shareResume } from '@/data/resumeData';
import * as Icons from 'lucide-react';
import type { ResumeData, ResumeSectionId, ResumeTemplateId } from '@/types';

type ViewMode = 'split' | 'edit' | 'preview';

export function StudentResume() {
  const { user, logActivity } = useApp();
  const [resumeData, setResumeData] = useState<ResumeData>(() => createResumeFromUser(user!));
  const [viewMode, setViewMode] = useState<ViewMode>('split');
  const [activeSection, setActiveSection] = useState<ResumeSectionId>('personal');
  const [showTemplates, setShowTemplates] = useState(false);
  const [showShare, setShowShare] = useState(false);
  const [savedToast, setSavedToast] = useState('');
  const [lastSaved, setLastSaved] = useState('Just now');
  const [isDirty, setIsDirty] = useState(false);
  const [draggedSection, setDraggedSection] = useState<ResumeSectionId | null>(null);
  const [dragOverSection, setDragOverSection] = useState<ResumeSectionId | null>(null);
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Sync with user when user changes
  useEffect(() => {
    if (user) {
      setResumeData((prev) => ({
        ...prev,
        fullName: user.name,
        email: user.email,
        phone: user.phone || prev.phone,
        location: user.location || prev.location,
        linkedin: user.linkedin || prev.linkedin,
        github: user.github || prev.github,
        portfolio: user.portfolio || prev.portfolio,
        jobTitle: user.targetCareer || prev.jobTitle,
        skills: user.skills && user.skills.length > 0 ? user.skills : prev.skills,
      }));
    }
  }, [user]);

  // Auto-save
  const performSave = useCallback(() => {
    setLastSaved('Just now');
    setIsDirty(false);
    setSavedToast('Resume auto-saved');
    setTimeout(() => setSavedToast(''), 2000);
  }, []);

  useEffect(() => {
    if (!isDirty) return;
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(performSave, 2000);
    return () => { if (saveTimer.current) clearTimeout(saveTimer.current); };
  }, [resumeData, isDirty, performSave]);

  const updateData = (patch: Partial<ResumeData>) => {
    setResumeData((prev) => ({ ...prev, ...patch }));
    setIsDirty(true);
  };

  const applyFullData = (data: ResumeData) => {
    setResumeData(data);
    setIsDirty(true);
  };

  const applySummary = (summary: string) => {
    updateData({ objective: summary });
  };

  const handleManualSave = () => {
    performSave();
    logActivity({ type: 'resume', title: 'Resume saved', description: 'Manual save completed', icon: 'Save' });
  };

  const handleDuplicate = () => {
    const blob = new Blob([JSON.stringify(resumeData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${resumeData.fullName.replace(/\s+/g, '_')}_Resume_Copy.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setSavedToast('Resume duplicated and downloaded');
    setTimeout(() => setSavedToast(''), 2500);
  };

  const moveSection = (from: number, to: number) => {
    const order = [...resumeData.sectionOrder];
    const [moved] = order.splice(from, 1);
    order.splice(to, 0, moved);
    updateData({ sectionOrder: order });
  };

  const toggleSectionVisibility = (id: ResumeSectionId) => {
    updateData({
      sectionVisibility: { ...resumeData.sectionVisibility, [id]: !resumeData.sectionVisibility[id] },
    });
  };

  const handleTemplateChange = (id: ResumeTemplateId) => {
    updateData({ template: id });
    setShowTemplates(false);
  };

  const currentTemplate = resumeTemplates.find((t) => t.id === resumeData.template) || resumeTemplates[0];

  return (
    <div className="mx-auto max-w-7xl space-y-4">
      <PageHeader title="AI Resume Builder" subtitle={`Building resume for ${resumeData.fullName} · ${isDirty ? 'Unsaved changes' : `Saved ${lastSaved}`}`}
        action={
          <div className="flex flex-wrap gap-2">
            {/* View mode toggle */}
            <div className="flex rounded-xl border border-ink-200 bg-white/60 p-1 dark:border-ink-700 dark:bg-ink-800/60">
              {(['edit', 'split', 'preview'] as ViewMode[]).map((m) => (
                <button key={m} onClick={() => setViewMode(m)} className={`rounded-lg px-3 py-1.5 text-xs font-bold capitalize transition ${viewMode === m ? 'bg-gradient-to-r from-brand-500 to-accent-500 text-white' : 'text-ink-400 hover:text-ink-600 dark:hover:text-ink-200'}`}>{m}</button>
              ))}
            </div>
            <Button variant="ghost" size="sm" onClick={() => setShowTemplates(true)} icon={<Icons.LayoutTemplate className="h-4 w-4" />}>Templates</Button>
            <Button variant="ghost" size="sm" onClick={handleManualSave} icon={isDirty ? <Icons.Save className="h-4 w-4" /> : <Icons.Check className="h-4 w-4 text-success-500" />}>{isDirty ? 'Save' : 'Saved'}</Button>
            <Button variant="ghost" size="sm" onClick={() => window.print()} icon={<Icons.Printer className="h-4 w-4" />}>Print</Button>
          </div>
        }
      />

      {/* Action toolbar */}
      <GlassCard className="p-3">
        <div className="flex flex-wrap items-center gap-2">
          <Button size="sm" onClick={() => downloadAsPDF(resumeData)} icon={<Icons.FileDown className="h-3.5 w-3.5" />}>PDF</Button>
          <Button size="sm" variant="soft" onClick={() => downloadAsDOCX(resumeData)} icon={<Icons.FileText className="h-3.5 w-3.5" />}>DOCX</Button>
          <Button size="sm" variant="ghost" onClick={() => downloadAsJSON(resumeData)} icon={<Icons.Braces className="h-3.5 w-3.5" />}>Export JSON</Button>
          <div className="mx-1 h-5 w-px bg-ink-200 dark:bg-ink-700" />
          <Button size="sm" variant="ghost" onClick={() => setShowShare(true)} icon={<Icons.Share2 className="h-3.5 w-3.5" />}>Share</Button>
          <Button size="sm" variant="ghost" onClick={handleDuplicate} icon={<Icons.Copy className="h-3.5 w-3.5" />}>Duplicate</Button>
          <div className="mx-1 h-5 w-px bg-ink-200 dark:bg-ink-700" />
          <div className="flex items-center gap-2 text-xs text-ink-400">
            <Icons.LayoutTemplate className="h-3.5 w-3.5" />
            <span>Template:</span>
            <button onClick={() => setShowTemplates(true)} className="font-bold text-brand-600 dark:text-brand-400">{currentTemplate.name}</button>
          </div>
          <div className="ml-auto flex items-center gap-1.5 text-xs text-ink-400">
            {isDirty ? <Icons.Loader2 className="h-3 w-3 animate-spin" /> : <Icons.CheckCircle className="h-3.5 w-3.5 text-success-500" />}
            {isDirty ? 'Auto-saving...' : 'All changes saved'}
          </div>
        </div>
      </GlassCard>

      <div className={`grid gap-4 ${viewMode === 'split' ? 'lg:grid-cols-3' : viewMode === 'edit' ? 'lg:grid-cols-3' : 'lg:grid-cols-1'}`}>
        {/* Left: Section navigator + Editor */}
        {(viewMode === 'split' || viewMode === 'edit') && (
          <div className="space-y-4 lg:col-span-1">
            {/* Section navigator with DnD */}
            <SectionCard title="Resume Sections" subtitle="Drag to reorder · Click to edit" icon="List">
              <div className="space-y-1.5">
                {resumeData.sectionOrder.map((secId, index) => {
                  const meta = sectionMeta[secId];
                  const Icon = (Icons as any)[meta.icon] || Icons.Circle;
                  const isActive = activeSection === secId;
                  const isVisible = resumeData.sectionVisibility[secId];
                  const isDragOver = dragOverSection === secId;
                  return (
                    <div
                      key={secId}
                      draggable
                      onDragStart={() => setDraggedSection(secId)}
                      onDragOver={(e) => { e.preventDefault(); setDragOverSection(secId); }}
                      onDragLeave={() => setDragOverSection(null)}
                      onDrop={() => {
                        if (draggedSection && draggedSection !== secId) {
                          const fromIdx = resumeData.sectionOrder.indexOf(draggedSection);
                          moveSection(fromIdx, index);
                        }
                        setDraggedSection(null); setDragOverSection(null);
                      }}
                      className={`group flex items-center gap-2 rounded-xl p-2.5 transition cursor-pointer ${isActive ? 'bg-gradient-brand-soft' : 'hover:bg-ink-50 dark:hover:bg-ink-800/40'} ${isDragOver ? 'ring-2 ring-brand-400' : ''} ${draggedSection === secId ? 'opacity-50' : ''}`}
                      onClick={() => setActiveSection(secId)}
                    >
                      <Icons.GripVertical className="h-3.5 w-3.5 cursor-grab text-ink-300 hover:text-ink-500" />
                      <Icon className={`h-4 w-4 ${isActive ? 'text-brand-600 dark:text-brand-400' : 'text-ink-400'}`} />
                      <span className={`flex-1 text-xs font-semibold ${isActive ? 'text-brand-700 dark:text-brand-300' : 'text-ink-600 dark:text-ink-300'}`}>{meta.label}</span>
                      <button
                        onClick={(e) => { e.stopPropagation(); toggleSectionVisibility(secId); }}
                        className={`rounded p-0.5 transition ${isVisible ? 'text-brand-500' : 'text-ink-300 hover:text-ink-400'}`}
                        title={isVisible ? 'Hide section' : 'Show section'}
                      >
                        {isVisible ? <Icons.Eye className="h-3.5 w-3.5" /> : <Icons.EyeOff className="h-3.5 w-3.5" />}
                      </button>
                    </div>
                  );
                })}
              </div>
            </SectionCard>

            {/* Active section editor */}
            <SectionCard title={sectionMeta[activeSection].label} icon={sectionMeta[activeSection].icon}
              action={<Badge variant="brand" className="text-[10px]">Editing</Badge>}>
              <ResumeEditor data={resumeData} section={activeSection} onUpdate={updateData} />
            </SectionCard>
          </div>
        )}

        {/* Center: Live preview */}
        {(viewMode === 'split' || viewMode === 'preview') && (
          <div className={viewMode === 'preview' ? 'lg:col-span-1' : 'lg:col-span-1'}>
            <div className="sticky top-4">
              <div className="mb-2 flex items-center justify-between">
                <p className="text-xs font-bold uppercase tracking-wider text-ink-400">Live Preview</p>
                <div className="flex items-center gap-2">
                  <Badge variant="neutral" className="text-[10px]">{currentTemplate.name}</Badge>
                  <span className="text-[10px] text-ink-400">A4</span>
                </div>
              </div>
              <div className="overflow-hidden rounded-2xl border border-ink-200 bg-gray-100 shadow-lg dark:border-ink-700 dark:bg-ink-800 max-h-[calc(100vh-200px)] overflow-y-auto no-scrollbar">
                <ResumePreview data={resumeData} templateId={resumeData.template} scale={0.72} />
              </div>
            </div>
          </div>
        )}

        {/* Right: AI Panel */}
        {(viewMode === 'split' || viewMode === 'edit') && (
          <div className="lg:col-span-1">
            <div className="sticky top-4">
              <SectionCard title="AI Assistant" subtitle="Smart analysis & improvements" icon="Sparkles">
                <ResumeAIPanel data={resumeData} onApplyChanges={applyFullData} onApplySummary={applySummary} />
              </SectionCard>
            </div>
          </div>
        )}
      </div>

      {/* Template picker modal */}
      <Modal open={showTemplates} onClose={() => setShowTemplates(false)} title="Choose Template" subtitle="Select a professional template for your resume" size="xl">
        <div className="grid gap-4 sm:grid-cols-2">
          {resumeTemplates.map((tpl) => (
            <button key={tpl.id} onClick={() => handleTemplateChange(tpl.id)} className={`group relative overflow-hidden rounded-2xl border-2 transition ${resumeData.template === tpl.id ? 'border-brand-500 ring-2 ring-brand-500/30' : 'border-ink-200 hover:border-brand-300 dark:border-ink-700'}`}>
              <div className="aspect-[3/4] overflow-hidden bg-gray-100 dark:bg-ink-800">
                <div className="origin-top-left scale-[0.35]" style={{ width: '285%' }}>
                  <ResumePreview data={resumeData} templateId={tpl.id} scale={1} />
                </div>
              </div>
              <div className="flex items-center justify-between p-3">
                <div className="text-left">
                  <p className="text-sm font-bold">{tpl.name}</p>
                  <p className="text-[10px] text-ink-400">{tpl.description}</p>
                </div>
                {resumeData.template === tpl.id && <Icons.CheckCircle className="h-5 w-5 text-brand-500" />}
              </div>
            </button>
          ))}
        </div>
      </Modal>

      {/* Share modal */}
      <Modal open={showShare} onClose={() => setShowShare(false)} title="Share Resume" subtitle="Share your resume with recruiters and mentors" size="sm">
        <div className="space-y-3">
          <Button className="w-full" onClick={() => { shareResume(resumeData); setShowShare(false); }} icon={<Icons.Link className="h-4 w-4" />}>Copy Share Link</Button>
          <div className="grid grid-cols-3 gap-2">
            <button className="flex flex-col items-center gap-1.5 rounded-xl border border-ink-200 p-3 transition hover:bg-ink-50 dark:border-ink-700 dark:hover:bg-ink-800"><Icons.Mail className="h-5 w-5 text-brand-500" /><span className="text-[10px] font-semibold">Email</span></button>
            <button className="flex flex-col items-center gap-1.5 rounded-xl border border-ink-200 p-3 transition hover:bg-ink-50 dark:border-ink-700 dark:hover:bg-ink-800"><Icons.MessageSquare className="h-5 w-5 text-success-500" /><span className="text-[10px] font-semibold">WhatsApp</span></button>
            <button className="flex flex-col items-center gap-1.5 rounded-xl border border-ink-200 p-3 transition hover:bg-ink-50 dark:border-ink-700 dark:hover:bg-ink-800"><Icons.Linkedin className="h-5 w-5 text-accent-500" /><span className="text-[10px] font-semibold">LinkedIn</span></button>
          </div>
        </div>
      </Modal>

      {/* Save toast */}
      {savedToast && (
        <div className="fixed bottom-6 right-6 z-[200] animate-fade-in-scale">
          <div className="glass-card flex items-center gap-3 px-5 py-3 shadow-xl">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-success-500"><Icons.Check className="h-4 w-4 text-white" /></div>
            <p className="text-sm font-bold text-ink-800 dark:text-ink-100">{savedToast}</p>
          </div>
        </div>
      )}
    </div>
  );
}
