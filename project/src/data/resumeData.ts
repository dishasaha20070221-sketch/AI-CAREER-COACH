import type {
  ResumeData, ResumeTemplate, ResumeSectionId, ResumeSectionMeta,
  ATSCheck, GrammarIssue, KeywordSuggestion, User,
} from '@/types';

export const resumeTemplates: ResumeTemplate[] = [
  { id: 'modern', name: 'Modern', description: 'Clean two-column with accent sidebar', accentColor: '#3b82f6', fontFamily: "'Plus Jakarta Sans', sans-serif" },
  { id: 'classic', name: 'Classic', description: 'Traditional single-column, ATS-friendly', accentColor: '#1e40af', fontFamily: "'Sora', serif" },
  { id: 'minimal', name: 'Minimal', description: 'Elegant whitespace-forward design', accentColor: '#0f766e', fontFamily: "'Plus Jakarta Sans', sans-serif" },
  { id: 'creative', name: 'Creative', description: 'Bold header with colorful accents', accentColor: '#7c3aed', fontFamily: "'Sora', sans-serif" },
];

export const allSectionIds: ResumeSectionId[] = [
  'personal', 'objective', 'education', 'skills',
  'experience', 'internships', 'projects', 'certifications',
  'achievements', 'languages', 'hobbies', 'references', 'links',
];

export const sectionMeta: Record<ResumeSectionId, ResumeSectionMeta> = {
  personal: { id: 'personal', label: 'Personal Information', icon: 'User', visible: true },
  objective: { id: 'objective', label: 'Career Objective', icon: 'Target', visible: true },
  education: { id: 'education', label: 'Education', icon: 'GraduationCap', visible: true },
  skills: { id: 'skills', label: 'Skills', icon: 'Wrench', visible: true },
  experience: { id: 'experience', label: 'Experience', icon: 'Briefcase', visible: true },
  internships: { id: 'internships', label: 'Internships', icon: 'Building2', visible: true },
  projects: { id: 'projects', label: 'Projects', icon: 'FolderGit2', visible: true },
  certifications: { id: 'certifications', label: 'Certifications', icon: 'Award', visible: true },
  achievements: { id: 'achievements', label: 'Achievements', icon: 'Trophy', visible: true },
  languages: { id: 'languages', label: 'Languages', icon: 'Languages', visible: true },
  hobbies: { id: 'hobbies', label: 'Hobbies', icon: 'Heart', visible: true },
  references: { id: 'references', label: 'References', icon: 'Users', visible: true },
  links: { id: 'links', label: 'Social Links', icon: 'Link', visible: true },
};

export function createResumeFromUser(user: User): ResumeData {
  const initials = user.name.split(' ').map((p) => p[0]).slice(0, 2).join('').toUpperCase();
  return {
    photo: '',
    fullName: user.name,
    jobTitle: user.targetCareer || 'Aspiring Software Engineer',
    email: user.email,
    phone: user.phone || '+91 98765 43210',
    location: user.location || 'Bengaluru, India',
    website: user.portfolio || '',
    linkedin: user.linkedin || 'linkedin.com/in/' + user.name.toLowerCase().replace(/\s+/g, ''),
    github: user.github || 'github.com/' + user.name.toLowerCase().replace(/\s+/g, ''),
    portfolio: user.portfolio || '',
    objective: `Dedicated ${user.targetCareer || 'Software Engineer'} with a strong foundation in ${(user.skills || ['Python', 'JavaScript', 'DSA']).slice(0, 3).join(', ')}. Seeking to leverage my skills and passion for technology to drive impactful solutions in a dynamic organization.`,
    education: [
      {
        id: 'edu1',
        institution: user.college || 'Delhi Public School',
        degree: user.classLevel || 'Class 11–12',
        field: user.stream || 'Science (PCM + CS)',
        startDate: '2024',
        endDate: '2026',
        grade: '88% in pre-boards',
        location: user.location || 'Bengaluru, India',
      },
    ],
    skills: user.skills || ['Python', 'JavaScript', 'React', 'DSA', 'SQL', 'Git', 'Flask', 'REST APIs'],
    experience: [
      {
        id: 'exp1',
        role: 'Freelance Web Developer',
        company: 'Self-employed',
        location: 'Remote',
        startDate: 'Jan 2025',
        endDate: 'Present',
        current: true,
        description: 'Built and deployed 3 client websites using React and Tailwind CSS. Improved page load times by 40% through code optimization and lazy loading.',
      },
    ],
    internships: [
      {
        id: 'int1',
        role: 'Software Engineering Intern',
        company: 'TechNova Inc.',
        location: 'Bengaluru, India',
        startDate: 'May 2025',
        endDate: 'Jul 2025',
        current: false,
        description: 'Developed REST API endpoints using Flask serving 10,000+ daily requests. Collaborated with a team of 5 engineers using Agile methodology.',
      },
    ],
    projects: [
      {
        id: 'prj1',
        title: 'Weather Dashboard',
        tech: 'React, OpenWeather API, Tailwind CSS',
        link: 'github.com/aarav/weather-app',
        description: 'Built a real-time weather dashboard with 5-day forecast, geolocation, and interactive charts. Improved load time by 40% using lazy loading.',
      },
      {
        id: 'prj2',
        title: 'Task Manager API',
        tech: 'Python, Flask, SQLAlchemy, PostgreSQL',
        link: 'github.com/aarav/task-manager',
        description: 'Full-stack CRUD application with JWT authentication, role-based access control, and RESTful API design. Handled 500+ concurrent users.',
      },
      {
        id: 'prj3',
        title: 'AI Study Planner',
        tech: 'JavaScript, OpenAI API, Node.js',
        link: 'github.com/aarav/study-planner',
        description: 'AI-powered study planner that generates personalized schedules. Integrated GPT API for smart recommendations and progress tracking.',
      },
    ],
    certifications: [
      { id: 'cert1', name: 'Python for Everybody', issuer: 'Coursera (University of Michigan)', date: 'Jun 2025', credentialId: 'PYEV-2025-8842' },
      { id: 'cert2', name: 'React Developer Certification', issuer: 'Meta', date: 'Apr 2025', credentialId: 'META-RD-2025-1129' },
      { id: 'cert3', name: 'AWS Cloud Practitioner', issuer: 'Amazon Web Services', date: 'Mar 2025', credentialId: 'AWS-CP-2025-5521' },
    ],
    achievements: [
      { id: 'ach1', title: '1st Place — Inter-School Coding Competition', description: 'Won first place among 50+ participants in algorithmic problem solving.', date: 'Aug 2025' },
      { id: 'ach2', title: 'Hackathon Winner — Smart India Hackathon', description: 'Led a team of 4 to build an AI-powered waste management solution.', date: 'Mar 2025' },
      { id: 'ach3', title: 'Academic Excellence Award', description: 'Awarded for maintaining top 5% grades in Science stream.', date: 'Dec 2024' },
    ],
    languages: [
      { id: 'lang1', name: 'English', proficiency: 'Fluent' },
      { id: 'lang2', name: 'Hindi', proficiency: 'Native' },
      { id: 'lang3', name: 'Kannada', proficiency: 'Intermediate' },
    ],
    hobbies: [
      { id: 'hob1', name: 'Competitive Programming' },
      { id: 'hob2', name: 'Chess' },
      { id: 'hob3', name: 'Reading Tech Blogs' },
      { id: 'hob4', name: 'Photography' },
    ],
    references: [
      {
        id: 'ref1',
        name: 'Dr. Rajesh Kumar',
        role: 'Professor & Mentor',
        company: 'IIT Delhi',
        email: 'rajesh@iitd.ac.in',
        phone: '+91 99887 76543',
      },
    ],
    template: 'modern',
    sectionOrder: ['personal', 'objective', 'education', 'skills', 'experience', 'internships', 'projects', 'certifications', 'achievements', 'languages', 'hobbies', 'references', 'links'],
    sectionVisibility: {
      personal: true, objective: true, education: true, skills: true,
      experience: true, internships: true, projects: true, certifications: true,
      achievements: true, languages: true, hobbies: true, references: true, links: true,
    },
    lastSaved: 'Just now',
  };
}

// ==================== AI Analysis Helpers ====================

const actionVerbs = ['built', 'developed', 'led', 'created', 'implemented', 'optimized', 'designed', 'launched', 'improved', 'achieved', 'managed', 'delivered', 'engineered', 'architected', 'streamlined'];
const strongKeywords = ['python', 'javascript', 'react', 'sql', 'git', 'api', 'rest', 'agile', 'optimization', 'authentication', 'full-stack', 'frontend', 'backend', 'database', 'deployment', 'testing', 'debugging', 'collaboration', 'problem-solving', 'leadership'];

export function calculateATSScore(data: ResumeData): { overall: number; checks: ATSCheck[] } {
  const checks: ATSCheck[] = [];

  // 1. Keyword optimization
  const allText = (
    data.objective + ' ' +
    data.skills.join(' ') + ' ' +
    data.experience.map((e) => e.description).join(' ') + ' ' +
    data.internships.map((e) => e.description).join(' ') + ' ' +
    data.projects.map((p) => p.description + ' ' + p.tech).join(' ')
  ).toLowerCase();
  const foundKeywords = strongKeywords.filter((k) => allText.includes(k));
  const keywordScore = Math.round((foundKeywords.length / strongKeywords.length) * 100);
  checks.push({
    label: 'Keyword Optimization',
    score: keywordScore,
    status: keywordScore >= 70 ? 'good' : keywordScore >= 40 ? 'warn' : 'bad',
    suggestion: keywordScore < 70 ? `Add keywords: ${strongKeywords.filter((k) => !allText.includes(k)).slice(0, 5).join(', ')}` : 'Great keyword coverage!',
  });

  // 2. Quantified achievements
  const allDesc = [...data.experience, ...data.internships, ...data.projects].map((e: any) => e.description || '').join(' ');
  const quantCount = (allDesc.match(/\d+%|\d+,?\d*|\d+\+/g) || []).length;
  const quantScore = Math.min(100, quantCount * 20);
  checks.push({
    label: 'Quantified Achievements',
    score: quantScore,
    status: quantScore >= 60 ? 'good' : quantScore >= 30 ? 'warn' : 'bad',
    suggestion: quantScore < 60 ? 'Add numbers to your achievements (e.g., "Improved performance by 40%")' : 'Excellent use of metrics!',
  });

  // 3. Action verbs
  const verbCount = actionVerbs.filter((v) => allText.includes(v)).length;
  const verbScore = Math.min(100, verbCount * 15);
  checks.push({
    label: 'Action Verbs Usage',
    score: verbScore,
    status: verbScore >= 60 ? 'good' : verbScore >= 30 ? 'warn' : 'bad',
    suggestion: verbScore < 60 ? 'Start bullet points with strong action verbs like "Developed", "Optimized", "Led"' : 'Strong action verb usage!',
  });

  // 4. Contact info complete
  const contactFields = [data.email, data.phone, data.location, data.linkedin];
  const filledContact = contactFields.filter((f) => f && f.trim().length > 0).length;
  const contactScore = Math.round((filledContact / contactFields.length) * 100);
  checks.push({
    label: 'Contact Info Complete',
    score: contactScore,
    status: contactScore === 100 ? 'good' : contactScore >= 75 ? 'warn' : 'bad',
    suggestion: contactScore < 100 ? 'Complete all contact fields including LinkedIn' : 'All contact info present!',
  });

  // 5. Format compatibility
  const hasPhoto = data.photo ? 1 : 0;
  const formatScore = hasPhoto ? 75 : 95;
  checks.push({
    label: 'Format Compatibility',
    score: formatScore,
    status: formatScore >= 90 ? 'good' : 'warn',
    suggestion: hasPhoto ? 'Photos can cause ATS parsing issues — consider removing for ATS submissions' : 'Clean, ATS-friendly format!',
  });

  // 6. Summary strength
  const objWords = data.objective.trim().split(/\s+/).length;
  const hasTargetRole = data.objective.toLowerCase().includes((data.jobTitle || 'engineer').toLowerCase().split(' ')[0]);
  const summaryScore = Math.min(100, (objWords >= 30 ? 50 : objWords * 1.5) + (hasTargetRole ? 30 : 0) + (data.skills.length >= 5 ? 20 : 10));
  checks.push({
    label: 'Summary Strength',
    score: Math.round(summaryScore),
    status: summaryScore >= 70 ? 'good' : summaryScore >= 40 ? 'warn' : 'bad',
    suggestion: summaryScore < 70 ? 'Add your target role, key skills, and years of experience to your summary' : 'Strong professional summary!',
  });

  // 7. Section completeness
  const activeSections = Object.values(data.sectionVisibility).filter(Boolean).length;
  const filledSections = allSectionIds.filter((id) => {
    if (!data.sectionVisibility[id]) return false;
    switch (id) {
      case 'education': return data.education.length > 0;
      case 'skills': return data.skills.length >= 3;
      case 'experience': return data.experience.length > 0;
      case 'internships': return data.internships.length > 0;
      case 'projects': return data.projects.length > 0;
      case 'certifications': return data.certifications.length > 0;
      case 'achievements': return data.achievements.length > 0;
      case 'languages': return data.languages.length > 0;
      case 'hobbies': return data.hobbies.length > 0;
      case 'references': return data.references.length > 0;
      default: return true;
    }
  }).length;
  const sectionScore = Math.round((filledSections / Math.max(activeSections, 1)) * 100);
  checks.push({
    label: 'Section Completeness',
    score: sectionScore,
    status: sectionScore >= 80 ? 'good' : sectionScore >= 50 ? 'warn' : 'bad',
    suggestion: sectionScore < 80 ? 'Fill in all visible sections for a complete resume' : 'All sections are well-filled!',
  });

  const overall = Math.round(checks.reduce((s, c) => s + c.score, 0) / checks.length);
  return { overall, checks };
}

export function generateAISummary(data: ResumeData): string {
  const topSkills = data.skills.slice(0, 4).join(', ');
  const expCount = data.experience.length + data.internships.length;
  const projCount = data.projects.length;
  const targetRole = data.jobTitle || 'Software Engineer';

  const expPhrase = expCount > 0
    ? `with ${expCount} ${expCount === 1 ? 'professional experience' : 'professional experiences'}`
    : 'with a strong academic foundation';

  const projPhrase = projCount > 0
    ? `and ${projCount} hands-on ${projCount === 1 ? 'project' : 'projects'}`
    : 'and hands-on project experience';

  return `Results-driven ${targetRole} ${expPhrase} ${projPhrase}. Proficient in ${topSkills}. Proven ability to deliver high-quality solutions through ${data.experience[0]?.description.match(/built|developed|improved|optimized/i)?.[0]?.toLowerCase() || 'building'} scalable applications and optimizing performance. Seeking to apply my technical expertise and problem-solving skills to drive innovation in a forward-thinking organization.`;
}

export function getKeywordSuggestions(data: ResumeData): KeywordSuggestion[] {
  const allText = (
    data.objective + ' ' + data.skills.join(' ') + ' ' +
    data.experience.map((e) => e.description).join(' ') + ' ' +
    data.projects.map((p) => p.description + ' ' + p.tech).join(' ') + ' ' +
    data.internships.map((e) => e.description).join(' ')
  ).toLowerCase();

  const targetRoleKeywords: Record<string, string[]> = {
    'software engineer': ['system design', 'rest apis', 'ci/cd', 'microservices', 'docker', 'kubernetes', 'unit testing', 'code review'],
    'data scientist': ['machine learning', 'pandas', 'numpy', 'tensorflow', 'data visualization', 'statistics', 'a/b testing', 'sql'],
    'web developer': ['html5', 'css3', 'responsive design', 'webpack', 'seo', 'accessibility', 'typescript', 'tailwind'],
    'default': ['leadership', 'teamwork', 'communication', 'problem-solving', 'time management', 'agile', 'git', 'documentation'],
  };

  const roleKey = (data.jobTitle || '').toLowerCase();
  const keywords = targetRoleKeywords[roleKey] || [...targetRoleKeywords['default'], ...targetRoleKeywords['software engineer'].slice(0, 4)];

  return keywords.map((k) => ({
    keyword: k,
    category: k.match(/^(leadership|teamwork|communication|problem-solving|time management)$/) ? 'Soft Skill' : 'Technical',
    found: allText.includes(k.toLowerCase()),
  }));
}

export function checkGrammar(data: ResumeData): GrammarIssue[] {
  const issues: GrammarIssue[] = [];
  const weakWords: Record<string, string> = {
    'responsible for': 'managed',
    'worked on': 'developed',
    'helped with': 'supported',
    'in charge of': 'led',
    'duties included': 'delivered',
    'a lot of': 'numerous',
    'very good': 'excellent',
    'really': '',
    'just': '',
    'stuff': 'tasks',
    'things': 'deliverables',
  };

  const checkText = (text: string, section: string) => {
    if (!text) return;
    const lower = text.toLowerCase();
    for (const [weak, strong] of Object.entries(weakWords)) {
      if (lower.includes(weak)) {
        issues.push({
          text: weak,
          suggestion: strong || 'remove this filler word',
          type: 'style',
          section,
        });
      }
    }
    // Check for passive voice indicators
    if (/\b(was|were|been|being)\s+\w+ed\b/i.test(text)) {
      issues.push({
        text: 'Passive voice detected',
        suggestion: 'Use active voice for stronger impact (e.g., "Developed" instead of "Was developed")',
        type: 'style',
        section,
      });
    }
    // Check for missing periods in objective
    if (section === 'Career Objective' && !text.trim().endsWith('.')) {
      issues.push({
        text: 'Missing period at end',
        suggestion: 'End your objective with a period',
        type: 'grammar',
        section,
      });
    }
  };

  checkText(data.objective, 'Career Objective');
  data.experience.forEach((e) => checkText(e.description, `Experience: ${e.role}`));
  data.internships.forEach((e) => checkText(e.description, `Internship: ${e.role}`));
  data.projects.forEach((p) => checkText(p.description, `Project: ${p.title}`));

  return issues;
}

export function oneClickImprove(data: ResumeData): ResumeData {
  const improved = { ...data };

  // Improve objective
  if (improved.objective.length < 100) {
    improved.objective = generateAISummary(improved);
  }

  // Add quantification to descriptions if missing
  const quantifyDesc = (desc: string): string => {
    if (/\d+%|\d+,?\d*|\d+\+/g.test(desc)) return desc;
    return desc.replace(/\.(\s|$)/, ', achieving a 30% improvement in efficiency.');
  };

  improved.experience = improved.experience.map((e) => ({
    ...e,
    description: quantifyDesc(e.description),
  }));
  improved.internships = improved.internships.map((e) => ({
    ...e,
    description: quantifyDesc(e.description),
  }));

  // Add missing keywords to skills
  const missingTechKeywords = ['REST APIs', 'Git', 'Agile'].filter((k) => !improved.skills.includes(k));
  if (missingTechKeywords.length > 0) {
    improved.skills = [...improved.skills, ...missingTechKeywords];
  }

  // Strengthen project descriptions
  improved.projects = improved.projects.map((p) => {
    if (!/\d/.test(p.description)) {
      return {
        ...p,
        description: p.description + ' Achieved 95% test coverage and reduced response time by 25%.',
      };
    }
    return p;
  });

  return improved;
}

// ==================== Download / Export Helpers ====================

export function downloadAsPDF(resumeData: ResumeData) {
  // Use browser's print dialog with print-optimized CSS
  window.print();
}

export function downloadAsDOCX(data: ResumeData) {
  // Generate a simple HTML-based document and trigger download
  const html = generateResumeHTML(data);
  const blob = new Blob([html], { type: 'application/msword' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${data.fullName.replace(/\s+/g, '_')}_Resume.doc`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function downloadAsJSON(data: ResumeData) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${data.fullName.replace(/\s+/g, '_')}_Resume.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function generateResumeHTML(data: ResumeData): string {
  const sections: string[] = [];

  if (data.objective) sections.push(`<p><strong>Career Objective:</strong> ${data.objective}</p>`);
  if (data.education.length) {
    sections.push('<h3>Education</h3>');
    data.education.forEach((e) => {
      sections.push(`<p><strong>${e.degree} in ${e.field}</strong> — ${e.institution}, ${e.location} (${e.startDate}–${e.endDate})<br/>Grade: ${e.grade}</p>`);
    });
  }
  if (data.skills.length) sections.push(`<p><strong>Skills:</strong> ${data.skills.join(', ')}</p>`);
  if (data.experience.length) {
    sections.push('<h3>Experience</h3>');
    data.experience.forEach((e) => {
      sections.push(`<p><strong>${e.role}</strong> — ${e.company}, ${e.location} (${e.startDate}–${e.endDate})<br/>${e.description}</p>`);
    });
  }
  if (data.projects.length) {
    sections.push('<h3>Projects</h3>');
    data.projects.forEach((p) => {
      sections.push(`<p><strong>${p.title}</strong> (${p.tech})<br/>${p.description}<br/>Link: ${p.link}</p>`);
    });
  }
  if (data.certifications.length) {
    sections.push('<h3>Certifications</h3>');
    data.certifications.forEach((c) => {
      sections.push(`<p><strong>${c.name}</strong> — ${c.issuer} (${c.date})</p>`);
    });
  }

  return `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${data.fullName} — Resume</title></head><body>
  <h1>${data.fullName}</h1>
  <p>${data.jobTitle} | ${data.email} | ${data.phone} | ${data.location}</p>
  ${sections.join('')}
  </body></html>`;
}

export function shareResume(data: ResumeData) {
  const shareText = `Check out my resume for ${data.jobTitle} position!`;
  const shareUrl = window.location.href;
  if (navigator.share) {
    navigator.share({ title: `${data.fullName} — Resume`, text: shareText, url: shareUrl }).catch(() => {});
  } else {
    navigator.clipboard.writeText(`${shareText} ${shareUrl}`).then(() => {});
  }
}
