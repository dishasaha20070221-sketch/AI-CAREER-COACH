import type {
  User, AssessmentQuestion, StreamRecommendation, Career, College,
  Scholarship, RoadmapPhase, SkillGap, Job, Goal, Achievement,
  ChatMessage, Notification, MentorStudent, RecruiterApplicant,
  AdminUser, TimelineEvent, ResourceItem,
  ActivityEvent, NotificationPrefs, PrivacySettings,
} from '@/types';

export const usersByRole: Record<string, User> = {
  student: {
    id: 'u-stu-1', name: 'Aarav Sharma', email: 'aarav@careerverse.ai', role: 'student',
    avatar: 'AS', joinedAt: '2024-03-12', bio: 'Class 12 Science student aspiring to be a Software Engineer. Passionate about coding, AI, and building things that matter.',
    phone: '+91 98765 43210', dob: '2008-05-14', gender: 'male',
    classLevel: 'Class 12', stream: 'Science (PCM + CS)', college: 'Delhi Public School', education: 'Class 11–12 (Science)',
    targetCareer: 'Software Engineer', location: 'Bengaluru, India',
    careerInterests: ['Software Engineering', 'AI/ML', 'Web Development', 'Data Science'],
    skills: ['Python', 'JavaScript', 'React', 'DSA', 'SQL', 'Git', 'Flask'],
    linkedin: 'linkedin.com/in/aaravsharma', github: 'github.com/aaravsharma', portfolio: 'aarav.dev', resumeUploaded: true,
  },
  parent: {
    id: 'u-par-1', name: 'Priya Sharma', email: 'priya@careerverse.ai', role: 'parent',
    avatar: 'PS', joinedAt: '2024-03-12', childName: 'Aarav Sharma',
    phone: '+91 98765 11111', dob: '1978-09-22', gender: 'female',
    location: 'Bengaluru, India', bio: 'Parent of Aarav. Monitoring his career journey and supporting his goals.',
  },
  mentor: {
    id: 'u-men-1', name: 'Dr. Rajesh Kumar', email: 'rajesh@careerverse.ai', role: 'mentor',
    avatar: 'RK', joinedAt: '2023-11-02', company: 'IIT Delhi', expertise: ['Career Counseling', 'Engineering', 'AI/ML'],
    studentsCount: 18, phone: '+91 99887 76543', dob: '1975-02-10', gender: 'male',
    location: 'New Delhi, India', bio: 'Professor at IIT Delhi with 20+ years guiding students into top engineering careers.',
    linkedin: 'linkedin.com/in/drrajeshkumar', careerInterests: ['Career Counseling', 'Engineering Education'],
    skills: ['Mentoring', 'Career Guidance', 'Research', 'AI/ML'],
  },
  recruiter: {
    id: 'u-rec-1', name: 'Neha Gupta', email: 'neha@careerverse.ai', role: 'recruiter',
    avatar: 'NG', joinedAt: '2024-01-15', company: 'TechNova Inc.',
    phone: '+91 90011 22334', dob: '1990-12-03', gender: 'female',
    location: 'Bengaluru, India', bio: 'Talent Acquisition Lead at TechNova Inc. Hiring for engineering and AI roles.',
    linkedin: 'linkedin.com/in/nehaaptagupta',
  },
  admin: {
    id: 'u-adm-1', name: 'Admin User', email: 'admin@careerverse.ai', role: 'admin',
    avatar: 'AD', joinedAt: '2023-06-01', phone: '+91 90000 00000', dob: '1992-07-18', gender: 'other',
    location: 'Mumbai, India', bio: 'Platform administrator managing CareerVerse AI operations and content.',
  },
};

export const assessmentQuestions: AssessmentQuestion[] = [
  {
    id: 'q1', text: 'You enjoy solving logical puzzles and math problems.', dimension: 'aptitude',
    options: [
      { id: 'a', text: 'Strongly agree', weights: { Science: 3, Commerce: 1 } },
      { id: 'b', text: 'Agree', weights: { Science: 2 } },
      { id: 'c', text: 'Neutral', weights: {} },
      { id: 'd', text: 'Disagree', weights: { Arts: 1 } },
    ],
  },
  {
    id: 'q2', text: 'You like expressing ideas through writing, art, or performance.', dimension: 'interest',
    options: [
      { id: 'a', text: 'Strongly agree', weights: { Arts: 3 } },
      { id: 'b', text: 'Agree', weights: { Arts: 2 } },
      { id: 'c', text: 'Neutral', weights: {} },
      { id: 'd', text: 'Disagree', weights: { Science: 1 } },
    ],
  },
  {
    id: 'q3', text: 'You are interested in how businesses and markets work.', dimension: 'interest',
    options: [
      { id: 'a', text: 'Strongly agree', weights: { Commerce: 3 } },
      { id: 'b', text: 'Agree', weights: { Commerce: 2 } },
      { id: 'c', text: 'Neutral', weights: {} },
      { id: 'd', text: 'Disagree', weights: { Arts: 1 } },
    ],
  },
  {
    id: 'q4', text: 'You prefer working with technology and computers.', dimension: 'aptitude',
    options: [
      { id: 'a', text: 'Strongly agree', weights: { Science: 3 } },
      { id: 'b', text: 'Agree', weights: { Science: 2, Commerce: 1 } },
      { id: 'c', text: 'Neutral', weights: {} },
      { id: 'd', text: 'Disagree', weights: { Arts: 1 } },
    ],
  },
  {
    id: 'q5', text: 'You enjoy helping and understanding people.', dimension: 'personality',
    options: [
      { id: 'a', text: 'Strongly agree', weights: { Arts: 2, Commerce: 1 } },
      { id: 'b', text: 'Agree', weights: { Arts: 1 } },
      { id: 'c', text: 'Neutral', weights: {} },
      { id: 'd', text: 'Disagree', weights: { Science: 1 } },
    ],
  },
  {
    id: 'q6', text: 'You are drawn to experiments, labs, and discovering how things work.', dimension: 'interest',
    options: [
      { id: 'a', text: 'Strongly agree', weights: { Science: 3 } },
      { id: 'b', text: 'Agree', weights: { Science: 2 } },
      { id: 'c', text: 'Neutral', weights: {} },
      { id: 'd', text: 'Disagree', weights: { Commerce: 1 } },
    ],
  },
  {
    id: 'q7', text: 'You like organizing events, leading teams, and planning.', dimension: 'personality',
    options: [
      { id: 'a', text: 'Strongly agree', weights: { Commerce: 3 } },
      { id: 'b', text: 'Agree', weights: { Commerce: 2 } },
      { id: 'c', text: 'Neutral', weights: {} },
      { id: 'd', text: 'Disagree', weights: { Arts: 1 } },
    ],
  },
  {
    id: 'q8', text: 'Numbers, data, and patterns fascinate you.', dimension: 'aptitude',
    options: [
      { id: 'a', text: 'Strongly agree', weights: { Science: 2, Commerce: 2 } },
      { id: 'b', text: 'Agree', weights: { Commerce: 2 } },
      { id: 'c', text: 'Neutral', weights: {} },
      { id: 'd', text: 'Disagree', weights: { Arts: 1 } },
    ],
  },
];

export const streamRecommendations: StreamRecommendation[] = [
  {
    stream: 'Science (PCM + Computer Science)', matchPercent: 92,
    description: 'Ideal for engineering, technology, research, and data-driven careers. Strong alignment with analytical and technical aptitude.',
    careers: ['Software Engineer', 'Data Scientist', 'AI Researcher', 'Mechanical Engineer', 'Architect'],
    subjects: ['Physics', 'Chemistry', 'Mathematics', 'Computer Science', 'English'],
    color: 'from-brand-500 to-accent-500', icon: 'FlaskConical',
  },
  {
    stream: 'Commerce (with Mathematics)', matchPercent: 78,
    description: 'Great for business, finance, economics, and management careers. Combines analytical thinking with commercial awareness.',
    careers: ['Chartered Accountant', 'Investment Banker', 'Business Analyst', 'Entrepreneur', 'Economist'],
    subjects: ['Accountancy', 'Business Studies', 'Economics', 'Mathematics', 'English'],
    color: 'from-success-500 to-accent-500', icon: 'TrendingUp',
  },
  {
    stream: 'Arts / Humanities', matchPercent: 64,
    description: 'For creative, social, and communication-driven careers. Strong for design, law, psychology, journalism, and civil services.',
    careers: ['UX Designer', 'Lawyer', 'Psychologist', 'Journalist', 'Civil Services'],
    subjects: ['History', 'Political Science', 'Psychology', 'Sociology', 'English Literature'],
    color: 'from-warning-500 to-danger-500', icon: 'Palette',
  },
];

export const careers: Career[] = [
  {
    id: 'c1', title: 'Software Engineer', category: 'Technology', icon: 'Code2',
    avgSalary: '₹8–40 LPA', salaryRange: '₹4L – ₹80L', demand: 'Very High', demandPercent: 95,
    futureScope: 'Excellent',
    requiredSkills: ['Data Structures', 'Algorithms', 'System Design', 'Python/Java', 'Cloud', 'Databases'],
    description: 'Design, build, and maintain software systems. One of the most in-demand and future-proof careers globally.',
    growth: 22, openings: '45,000+', matchPercent: 91,
    topCompanies: ['Google', 'Microsoft', 'Amazon', 'Meta', 'Flipkart'],
    educationPath: 'B.Tech Computer Science → Internships → Specialization',
  },
  {
    id: 'c2', title: 'Data Scientist', category: 'Technology', icon: 'BarChart3',
    avgSalary: '₹10–35 LPA', salaryRange: '₹6L – ₹60L', demand: 'Very High', demandPercent: 92,
    futureScope: 'Excellent',
    requiredSkills: ['Python', 'Statistics', 'Machine Learning', 'SQL', 'Data Visualization', 'Deep Learning'],
    description: 'Extract insights from data to drive business decisions. Hybrid of statistics, programming, and domain expertise.',
    growth: 35, openings: '28,000+', matchPercent: 84,
    topCompanies: ['Netflix', 'Spotify', 'Swiggy', 'LinkedIn', 'IBM'],
    educationPath: 'B.Tech/Stats → M.Sc Data Science → Kaggle + Projects',
  },
  {
    id: 'c3', title: 'UX Designer', category: 'Design', icon: 'Palette',
    avgSalary: '₹6–25 LPA', salaryRange: '₹4L – ₹45L', demand: 'High', demandPercent: 78,
    futureScope: 'Very Good',
    requiredSkills: ['Figma', 'User Research', 'Prototyping', 'Visual Design', 'Psychology', 'Wireframing'],
    description: 'Design intuitive, delightful user experiences. Bridges human behavior and product design.',
    growth: 18, openings: '12,000+', matchPercent: 72,
    topCompanies: ['Adobe', 'Figma', 'Razorpay', 'Zomato', 'CRED'],
    educationPath: 'Design/Any field → UX Certification → Portfolio',
  },
  {
    id: 'c4', title: 'Chartered Accountant', category: 'Finance', icon: 'Calculator',
    avgSalary: '₹7–30 LPA', salaryRange: '₹5L – ₹50L', demand: 'High', demandPercent: 72,
    futureScope: 'Good',
    requiredSkills: ['Accounting', 'Taxation', 'Auditing', 'Financial Analysis', 'Regulations', 'Analytics'],
    description: 'Manage financial accounts, audits, and taxation. Prestigious and stable finance profession.',
    growth: 12, openings: '15,000+', matchPercent: 68,
    topCompanies: ['Deloitte', 'EY', 'PwC', 'KPMG', 'ICICI'],
    educationPath: 'CA Foundation → Intermediate → Articleship → Final',
  },
  {
    id: 'c5', title: 'AI Research Engineer', category: 'Technology', icon: 'Brain',
    avgSalary: '₹15–60 LPA', salaryRange: '₹10L – ₹1.2Cr', demand: 'Very High', demandPercent: 96,
    futureScope: 'Excellent',
    requiredSkills: ['Deep Learning', 'NLP', 'PyTorch', 'Mathematics', 'Research', 'MLOps'],
    description: 'Build next-generation AI systems. Frontier career with explosive growth and impact.',
    growth: 45, openings: '8,500+', matchPercent: 88,
    topCompanies: ['OpenAI', 'Google DeepMind', 'Anthropic', 'Nvidia', 'Sarvam AI'],
    educationPath: 'B.Tech → M.Tech/MS AI → Research Publications',
  },
  {
    id: 'c6', title: 'Product Manager', category: 'Business', icon: 'Target',
    avgSalary: '₹12–45 LPA', salaryRange: '₹8L – ₹70L', demand: 'High', demandPercent: 80,
    futureScope: 'Very Good',
    requiredSkills: ['Strategy', 'Analytics', 'Communication', 'User Research', 'Agile', 'Roadmapping'],
    description: 'Own product vision and execution. Cross-functional leader connecting users, business, and engineering.',
    growth: 20, openings: '9,000+', matchPercent: 65,
    topCompanies: ['Google', 'Microsoft', 'PhonePe', 'Flipkart', 'Swiggy'],
    educationPath: 'Any degree → MBA or PM bootcamp → APM roles',
  },
];

export const colleges: College[] = [
  {
    id: 'col1', name: 'IIT Bombay', location: 'Mumbai, India', ranking: 1,
    courses: ['B.Tech CSE', 'B.Tech AI', 'B.Tech Data Science'], acceptanceRate: '2%',
    avgFee: '₹2.3L/year', rating: 4.9, placement: '₹21 LPA avg', matchPercent: 88,
    tags: ['Top Ranked', 'High Placement', 'Research'], image: 'campus1',
  },
  {
    id: 'col2', name: 'BITS Pilani', location: 'Pilani, India', ranking: 3,
    courses: ['B.E. CSE', 'B.E. Electronics', 'M.Sc CS'], acceptanceRate: '3.5%',
    avgFee: '₹4.8L/year', rating: 4.8, placement: '₹18 LPA avg', matchPercent: 84,
    tags: ['Premium', 'Industry Network', 'Flexible'], image: 'campus2',
  },
  {
    id: 'col3', name: 'IIIT Hyderabad', location: 'Hyderabad, India', ranking: 5,
    courses: ['B.Tech CSE', 'B.Tech AI', 'Dual Degree'], acceptanceRate: '5%',
    avgFee: '₹3L/year', rating: 4.7, placement: '₹23 LPA avg', matchPercent: 90,
    tags: ['AI Focused', 'Research', 'High Package'], image: 'campus3',
  },
  {
    id: 'col4', name: 'VIT Vellore', location: 'Vellore, India', ranking: 8,
    courses: ['B.Tech CSE', 'B.Tech IT', 'B.Tech AI&ML'], acceptanceRate: '12%',
    avgFee: '₹3.9L/year', rating: 4.5, placement: '₹9 LPA avg', matchPercent: 76,
    tags: ['Good Placement', 'Large Campus', 'Accessible'], image: 'campus4',
  },
];

export const scholarships: Scholarship[] = [
  {
    id: 's1', name: 'National Merit Scholarship', provider: 'Government of India',
    amount: '₹50,000/year', eligibility: 'Class 12 with 85%+ (Science)', deadline: '2026-03-15',
    category: 'Merit', matchPercent: 95, status: 'open', level: 'Undergraduate',
  },
  {
    id: 's2', name: 'Tata Scholarship for STEM', provider: 'Tata Trust',
    amount: '₹2,00,000/year', eligibility: 'PCM students, family income < ₹8L', deadline: '2026-02-28',
    category: 'STEM', matchPercent: 88, status: 'closing-soon', level: 'Undergraduate',
  },
  {
    id: 's3', name: 'Aditya Birla Scholarship', provider: 'Aditya Birla Group',
    amount: '₹1,80,000/year', eligibility: 'IIT/BITS students, top 25 rank', deadline: '2026-04-30',
    category: 'Engineering', matchPercent: 72, status: 'open', level: 'Undergraduate',
  },
  {
    id: 's4', name: 'Prime Minister Research Fellowship', provider: 'PMRF',
    amount: '₹80,000/month', eligibility: 'B.Tech final year, CGPA 8.5+', deadline: '2026-05-20',
    category: 'Research', matchPercent: 80, status: 'open', level: 'Postgraduate',
  },
  {
    id: 's5', name: 'Girl Child STEM Scholarship', provider: 'Cognizant Foundation',
    amount: '₹1,20,000/year', eligibility: 'Female PCM students', deadline: '2026-03-10',
    category: 'STEM', matchPercent: 60, status: 'applied', level: 'Undergraduate',
  },
];

export const roadmap: RoadmapPhase[] = [
  {
    id: 'r1', title: 'Stream Selection & Foundation', timeframe: 'Class 11 — Year 1',
    status: 'completed', progress: 100, icon: 'Compass',
    tasks: [
      { id: 't1', text: 'Complete aptitude assessment', done: true },
      { id: 't2', text: 'Choose Science (PCM + CS) stream', done: true },
      { id: 't3', text: 'Build foundational coding skills (Python)', done: true },
      { id: 't4', text: 'Research top 5 career paths', done: true },
    ],
  },
  {
    id: 'r2', title: 'Skill Building & Board Prep', timeframe: 'Class 12 — Year 2',
    status: 'current', progress: 65, icon: 'Rocket',
    tasks: [
      { id: 't5', text: 'Score 90%+ in board pre-boards', done: true },
      { id: 't6', text: 'Complete DSA basics course', done: true },
      { id: 't7', text: 'Build 2 personal projects', done: false },
      { id: 't8', text: 'Prepare for JEE Main', done: false },
      { id: 't9', text: 'Shortlist 8 target colleges', done: false },
    ],
  },
  {
    id: 'r3', title: 'College & Entrance', timeframe: 'Post Class 12',
    status: 'upcoming', progress: 15, icon: 'GraduationCap',
    tasks: [
      { id: 't10', text: 'Appear for JEE Main + Advanced', done: false },
      { id: 't11', text: 'Apply to 10 colleges', done: false },
      { id: 't12', text: 'Secure admission', done: false },
      { id: 't13', text: 'Apply for 3 scholarships', done: false },
    ],
  },
  {
    id: 'r4', title: 'College Years & Internships', timeframe: 'B.Tech 1–4',
    status: 'upcoming', progress: 0, icon: 'Briefcase',
    tasks: [
      { id: 't14', text: 'Maintain CGPA 8.5+', done: false },
      { id: 't15', text: 'Complete 2 internships', done: false },
      { id: 't16', text: 'Build strong GitHub portfolio', done: false },
      { id: 't17', text: 'Participate in hackathons', done: false },
    ],
  },
  {
    id: 'r5', title: 'Job & Career Launch', timeframe: 'Final Year +',
    status: 'upcoming', progress: 0, icon: 'Trophy',
    tasks: [
      { id: 't18', text: 'Complete mock interviews (20+)', done: false },
      { id: 't19', text: 'Build ATS-scored resume', done: false },
      { id: 't20', text: 'Secure dream job offer', done: false },
      { id: 't21', text: 'Continue upskilling', done: false },
    ],
  },
];

export const skillGaps: SkillGap[] = [
  {
    skill: 'Data Structures & Algorithms', current: 55, required: 90, gap: 35,
    resources: [
      { name: 'LeetCode Patterns Course', type: 'Course', duration: '8 weeks' },
      { name: 'DSA Bootcamp (NeetCode)', type: 'Video', duration: '40 hrs' },
      { name: 'Cracking the Coding Interview', type: 'Book', duration: 'Self-paced' },
    ],
  },
  {
    skill: 'System Design', current: 20, required: 75, gap: 55,
    resources: [
      { name: 'System Design Primer', type: 'Course', duration: '6 weeks' },
      { name: 'Designing Data-Intensive Apps', type: 'Book', duration: 'Self-paced' },
    ],
  },
  {
    skill: 'Python Programming', current: 70, required: 85, gap: 15,
    resources: [
      { name: 'Advanced Python (Coursera)', type: 'Course', duration: '4 weeks' },
    ],
  },
  {
    skill: 'Machine Learning Basics', current: 40, required: 80, gap: 40,
    resources: [
      { name: 'ML by Andrew Ng', type: 'Course', duration: '12 weeks' },
      { name: 'Hands-On ML with Scikit-Learn', type: 'Book', duration: 'Self-paced' },
    ],
  },
  {
    skill: 'Cloud & DevOps', current: 25, required: 70, gap: 45,
    resources: [
      { name: 'AWS Cloud Practitioner', type: 'Course', duration: '6 weeks' },
      { name: 'Docker & Kubernetes', type: 'Video', duration: '20 hrs' },
    ],
  },
];

export const jobs: Job[] = [
  {
    id: 'j1', title: 'Software Engineer Intern', company: 'TechNova Inc.', location: 'Bengaluru (Remote)',
    type: 'Internship', salary: '₹40,000/month', matchPercent: 94, posted: '2 days ago',
    skills: ['Python', 'DSA', 'React', 'SQL'], applicants: 124,
    description: 'Join our core engineering team to build scalable products used by millions. Real impact from day one.',
    requirements: ['Pursuing B.Tech CS/IT', 'Strong DSA fundamentals', '1+ live project', 'Good communication'],
    logo: 'TN', tags: ['Fast-growing', 'Remote', 'Stipend', 'PPO'],
  },
  {
    id: 'j2', title: 'AI/ML Research Intern', company: 'Sarvam AI', location: 'Bengaluru',
    type: 'Internship', salary: '₹60,000/month', matchPercent: 87, posted: '5 days ago',
    skills: ['Python', 'PyTorch', 'NLP', 'Mathematics'], applicants: 89,
    description: 'Work on cutting-edge LLM research for Indian languages. Mentorship from top AI researchers.',
    requirements: ['B.Tech/M.Tech', 'ML coursework', '1 research project', 'Python fluency'],
    logo: 'SA', tags: ['Research', 'High Stipend', 'Mentorship'],
  },
  {
    id: 'j3', title: 'Full Stack Developer', company: 'FinEdge', location: 'Mumbai (Hybrid)',
    type: 'Full-time', salary: '₹12–18 LPA', matchPercent: 82, posted: '1 week ago',
    skills: ['React', 'Node.js', 'PostgreSQL', 'AWS'], applicants: 210,
    description: 'Build the next gen of fintech products serving 1M+ users. Strong ownership and growth culture.',
    requirements: ['2+ yrs experience', 'Full-stack proficiency', 'System design basics', 'AWS exposure'],
    logo: 'FE', tags: ['Fintech', 'Hybrid', 'Equity'],
  },
  {
    id: 'j4', title: 'Data Analyst', company: 'Swiggy', location: 'Bengaluru',
    type: 'Full-time', salary: '₹8–14 LPA', matchPercent: 76, posted: '3 days ago',
    skills: ['SQL', 'Python', 'Tableau', 'Statistics'], applicants: 156,
    description: 'Analyze food delivery data at scale to drive business decisions and optimize operations.',
    requirements: ['Degree in Stats/CS', 'SQL proficiency', 'Dashboarding experience', 'Business acumen'],
    logo: 'SW', tags: ['Food-tech', 'Onsite', 'Learning'],
  },
];

export const goals: Goal[] = [
  { id: 'g1', title: 'Complete LeetCode 50 problems', category: 'DSA', progress: 72, dueDate: '2026-08-10', priority: 'high', done: false },
  { id: 'g2', title: 'Finish ML course Week 3-4', category: 'ML', progress: 50, dueDate: '2026-08-07', priority: 'medium', done: false },
  { id: 'g3', title: 'Build weather app project', category: 'Project', progress: 100, dueDate: '2026-07-28', priority: 'medium', done: true },
  { id: 'g4', title: 'Solve 5 system design problems', category: 'System Design', progress: 20, dueDate: '2026-08-15', priority: 'low', done: false },
  { id: 'g5', title: 'Resume review with mentor', category: 'Career', progress: 0, dueDate: '2026-08-12', priority: 'high', done: false },
  { id: 'g6', title: 'Apply to 3 internships', category: 'Jobs', progress: 33, dueDate: '2026-08-09', priority: 'high', done: false },
];

export const achievements: Achievement[] = [
  { id: 'a1', title: 'First Assessment', description: 'Completed your first career assessment', icon: 'Compass', earned: true, date: '2024-03-12', rarity: 'common' },
  { id: 'a2', title: 'Goal Crusher', description: 'Completed 10 daily goals', icon: 'Target', earned: true, date: '2024-05-02', rarity: 'common' },
  { id: 'a3', title: '7-Day Streak', description: 'Studied 7 days in a row', icon: 'Flame', earned: true, date: '2024-06-15', rarity: 'rare' },
  { id: 'a4', title: 'Resume Pro', description: 'Built an ATS-80+ resume', icon: 'FileText', earned: true, date: '2024-07-01', rarity: 'rare' },
  { id: 'a5', title: 'Mock Master', description: 'Completed 5 mock interviews', icon: 'Mic', earned: false, rarity: 'epic' },
  { id: 'a6', title: 'Career Visionary', description: 'Explored 25+ careers', icon: 'Telescope', earned: false, rarity: 'epic' },
  { id: 'a7', title: 'Roadmap Architect', description: 'Completed your full career roadmap', icon: 'Map', earned: false, rarity: 'legendary' },
  { id: 'a8', title: 'Job Magnet', description: 'Got matched to 10 jobs 85%+', icon: 'Briefcase', earned: false, rarity: 'legendary' },
];

export const initialChatMessages: ChatMessage[] = [
  {
    id: 'm1', role: 'ai', timestamp: '9:00 AM',
    text: "Hi Aarav! I'm Aria, your AI career mentor. I can help you with stream selection, career exploration, skill planning, resume tips, interview prep, and more. What would you like to work on today?",
  },
];

export const aiResponses: string[] = [
  "Based on your assessment results, your top-fit stream is Science (PCM + CS) at 92% match. This aligns strongly with your analytical aptitude and interest in technology. Would you like me to build a detailed subject plan?",
  "Great question! Software Engineering and AI Research both score above 85% match for you. Software Engineering offers broader opportunities (45,000+ openings) while AI Research has higher growth (45% YoY) and salary ceiling. Want me to compare them side by side?",
  "For your skill gap in System Design (currently 20%, target 75%), I recommend the System Design Primer course (6 weeks) plus 'Designing Data-Intensive Apps' book. This should close the gap before placement season. Shall I add these to your roadmap?",
  "Your resume currently scores 72/100 on ATS. The main gaps are: missing quantified achievements, weak summary, and missing key keywords (System Design, CI/CD). I can rewrite these sections to push your score above 90. Want me to do that?",
  "For the TechNova internship interview, focus on: DSA (arrays, trees, DP), your project architecture, and behavioral questions (STAR method). Your match score is 94% — very strong! I can start a mock interview right now if you'd like.",
];

export const notifications: Notification[] = [
  { id: 'n1', title: 'New job match 94%', body: 'Software Engineer Intern at TechNova Inc. matches you strongly.', time: '2h ago', type: 'success', read: false, icon: 'Briefcase' },
  { id: 'n2', title: 'Scholarship closing soon', body: 'Tata Scholarship for STEM deadline is Feb 28.', time: '5h ago', type: 'warning', read: false, icon: 'Award' },
  { id: 'n3', title: '7-day streak achieved!', body: 'You studied 7 days in a row. Keep it up!', time: '1d ago', type: 'achievement', read: false, icon: 'Flame' },
  { id: 'n4', title: 'Mentor session scheduled', body: 'Dr. Rajesh Kumar — Friday 4:00 PM.', time: '1d ago', type: 'info', read: true, icon: 'Calendar' },
  { id: 'n5', title: 'Goal completed', body: 'You finished "Build weather app project".', time: '2d ago', type: 'success', read: true, icon: 'CheckCircle' },
  { id: 'n6', title: 'New resource recommended', body: 'System Design Primer added to your learning path.', time: '3d ago', type: 'info', read: true, icon: 'BookOpen' },
];

export const mentorStudents: MentorStudent[] = [
  { id: 'ms1', name: 'Aarav Sharma', avatar: 'AS', stream: 'Science (PCM+CS)', progress: 68, goalsCompleted: 14, lastSession: 'Jul 25', nextSession: 'Aug 4', status: 'on-track', career: 'Software Engineer' },
  { id: 'ms2', name: 'Diya Patel', avatar: 'DP', stream: 'Science (PCB)', progress: 82, goalsCompleted: 21, lastSession: 'Jul 28', nextSession: 'Aug 3', status: 'excelling', career: 'Doctor' },
  { id: 'ms3', name: 'Kabir Singh', avatar: 'KS', stream: 'Commerce', progress: 45, goalsCompleted: 6, lastSession: 'Jul 18', nextSession: 'Aug 5', status: 'needs-attention', career: 'Chartered Accountant' },
  { id: 'ms4', name: 'Ananya Rao', avatar: 'AR', stream: 'Science (PCM+CS)', progress: 71, goalsCompleted: 12, lastSession: 'Jul 24', nextSession: 'Aug 6', status: 'on-track', career: 'Data Scientist' },
  { id: 'ms5', name: 'Vivaan Mehta', avatar: 'VM', stream: 'Arts', progress: 58, goalsCompleted: 9, lastSession: 'Jul 22', nextSession: 'Aug 7', status: 'on-track', career: 'UX Designer' },
  { id: 'ms6', name: 'Ishita Verma', avatar: 'IV', stream: 'Science (PCM)', progress: 76, goalsCompleted: 16, lastSession: 'Jul 27', nextSession: 'Aug 8', status: 'excelling', career: 'AI Researcher' },
];

export const applicants: RecruiterApplicant[] = [
  { id: 'ap1', name: 'Aarav Sharma', avatar: 'AS', jobTitle: 'Software Engineer Intern', matchPercent: 94, experience: '2 internships, 3 projects', skills: ['Python', 'React', 'DSA', 'SQL'], status: 'shortlisted', appliedDate: 'Jul 30', resumeScore: 86 },
  { id: 'ap2', name: 'Ishita Verma', avatar: 'IV', jobTitle: 'AI/ML Research Intern', matchPercent: 91, experience: '1 research paper, ML project', skills: ['PyTorch', 'NLP', 'Python', 'Math'], status: 'interview', appliedDate: 'Jul 29', resumeScore: 82 },
  { id: 'ap3', name: 'Rohan Das', avatar: 'RD', jobTitle: 'Software Engineer Intern', matchPercent: 79, experience: '1 project, hackathon winner', skills: ['Java', 'Spring', 'MySQL'], status: 'new', appliedDate: 'Jul 31', resumeScore: 74 },
  { id: 'ap4', name: 'Sneha Iyer', avatar: 'SI', jobTitle: 'Full Stack Developer', matchPercent: 85, experience: '1.5 yrs, 4 projects', skills: ['React', 'Node', 'AWS', 'MongoDB'], status: 'offered', appliedDate: 'Jul 20', resumeScore: 90 },
  { id: 'ap5', name: 'Karan Malhotra', avatar: 'KM', jobTitle: 'Data Analyst', matchPercent: 72, experience: 'Fresher, 2 dashboards', skills: ['SQL', 'Tableau', 'Python'], status: 'new', appliedDate: 'Jul 31', resumeScore: 68 },
  { id: 'ap6', name: 'Pooja Nair', avatar: 'PN', jobTitle: 'Software Engineer Intern', matchPercent: 68, experience: 'Fresher, 1 project', skills: ['Python', 'Django'], status: 'rejected', appliedDate: 'Jul 25', resumeScore: 61 },
];

export const adminUsers: AdminUser[] = [
  { id: 'au1', name: 'Aarav Sharma', email: 'aarav@careerverse.ai', role: 'student', status: 'active', joinedAt: '2024-03-12', lastActive: '2h ago', avatar: 'AS' },
  { id: 'au2', name: 'Priya Sharma', email: 'priya@careerverse.ai', role: 'parent', status: 'active', joinedAt: '2024-03-12', lastActive: '5h ago', avatar: 'PS' },
  { id: 'au3', name: 'Dr. Rajesh Kumar', email: 'rajesh@careerverse.ai', role: 'mentor', status: 'active', joinedAt: '2023-11-02', lastActive: '1h ago', avatar: 'RK' },
  { id: 'au4', name: 'Neha Gupta', email: 'neha@careerverse.ai', role: 'recruiter', status: 'active', joinedAt: '2024-01-15', lastActive: '30m ago', avatar: 'NG' },
  { id: 'au5', name: 'Diya Patel', email: 'diya@careerverse.ai', role: 'student', status: 'active', joinedAt: '2024-02-10', lastActive: '1d ago', avatar: 'DP' },
  { id: 'au6', name: 'Kabir Singh', email: 'kabir@careerverse.ai', role: 'student', status: 'pending', joinedAt: '2024-07-28', lastActive: '3d ago', avatar: 'KS' },
  { id: 'au7', name: 'Vivaan Mehta', email: 'vivaan@careerverse.ai', role: 'student', status: 'suspended', joinedAt: '2024-04-01', lastActive: '12d ago', avatar: 'VM' },
];

export const timelineEvents: TimelineEvent[] = [
  { id: 't1', year: '2024', title: 'Career Assessment', description: 'Completed aptitude + interest assessment. Stream recommendation: Science (PCM+CS) at 92%.', category: 'Assessment', icon: 'Compass', status: 'completed' },
  { id: 't2', year: '2024', title: 'Stream Selected', description: 'Chose Science with Computer Science. Enrolled at Delhi Public School.', category: 'Education', icon: 'BookOpen', status: 'completed' },
  { id: 't3', year: '2025', title: 'Started Python & DSA', description: 'Completed Python basics and started DSA on LeetCode.', category: 'Skills', icon: 'Code2', status: 'completed' },
  { id: 't4', year: '2026', title: 'Board Exams & JEE', description: 'Class 12 boards and JEE Main/Advanced preparation in progress.', category: 'Exam', icon: 'GraduationCap', status: 'current' },
  { id: 't5', year: '2026', title: 'College Admission', description: 'Target: IIT Bombay / IIIT Hyderabad — B.Tech CSE.', category: 'Education', icon: 'Building2', status: 'future' },
  { id: 't6', year: '2027–2030', title: 'B.Tech & Internships', description: 'Maintain CGPA 8.5+, complete 2 internships, build GitHub portfolio.', category: 'College', icon: 'Briefcase', status: 'future' },
  { id: 't7', year: '2030', title: 'First Job', description: 'Target: Software Engineer at top tech company (₹15+ LPA).', category: 'Career', icon: 'Trophy', status: 'future' },
];

export const resources: ResourceItem[] = [
  { id: 'res1', title: 'System Design Primer', type: 'course', source: 'GitHub', duration: '6 weeks', saved: true, icon: 'BookOpen', tags: ['System Design', 'Free'] },
  { id: 'res2', title: 'DSA Bootcamp', type: 'video', source: 'NeetCode', duration: '40 hrs', saved: true, icon: 'PlayCircle', tags: ['DSA', 'Interview'] },
  { id: 'res3', title: 'ML by Andrew Ng', type: 'course', source: 'Coursera', duration: '12 weeks', saved: true, icon: 'Brain', tags: ['ML', 'AI'] },
  { id: 'res4', title: 'Cracking the Coding Interview', type: 'book', source: 'Gayle McDowell', duration: 'Self-paced', saved: false, icon: 'BookMarked', tags: ['DSA', 'Interview'] },
  { id: 'res5', title: 'Figma for Beginners', type: 'video', source: 'YouTube', duration: '3 hrs', saved: false, icon: 'Palette', tags: ['Design', 'UI/UX'] },
  { id: 'res6', title: 'AWS Cloud Practitioner', type: 'course', source: 'AWS', duration: '6 weeks', saved: true, icon: 'Cloud', tags: ['Cloud', 'DevOps'] },
];

export const interviewQuestions: { id: string; category: string; question: string; difficulty: string }[] = [
  { id: 'iq1', category: 'Technical', question: 'Explain the difference between an array and a linked list. When would you use each?', difficulty: 'Easy' },
  { id: 'iq2', category: 'Technical', question: 'Walk me through how you would design a URL shortener like bit.ly.', difficulty: 'Medium' },
  { id: 'iq3', category: 'Technical', question: 'What is the time complexity of binary search? Explain why.', difficulty: 'Easy' },
  { id: 'iq4', category: 'Behavioral', question: 'Tell me about a time you faced a challenging bug. How did you resolve it?', difficulty: 'Medium' },
  { id: 'iq5', category: 'Behavioral', question: 'Describe a situation where you disagreed with a teammate. How did you handle it?', difficulty: 'Medium' },
  { id: 'iq6', category: 'HR', question: 'Why do you want to join our company specifically?', difficulty: 'Easy' },
  { id: 'iq7', category: 'HR', question: 'Where do you see yourself in 5 years?', difficulty: 'Easy' },
  { id: 'iq8', category: 'Technical', question: 'Explain the concept of polymorphism with an example.', difficulty: 'Medium' },
];

export const analyticsData = {
  weeklyActivity: [
    { day: 'Mon', value: 65 }, { day: 'Tue', value: 80 }, { day: 'Wed', value: 45 },
    { day: 'Thu', value: 92 }, { day: 'Fri', value: 70 }, { day: 'Sat', value: 88 }, { day: 'Sun', value: 55 },
  ],
  skillRadar: [
    { skill: 'DSA', value: 55 }, { skill: 'System Design', value: 20 },
    { skill: 'Python', value: 70 }, { skill: 'ML', value: 40 }, { skill: 'Cloud', value: 25 },
  ],
  progressTrend: [
    { month: 'Feb', value: 20 }, { month: 'Mar', value: 35 }, { month: 'Apr', value: 42 },
    { month: 'May', value: 50 }, { month: 'Jun', value: 58 }, { month: 'Jul', value: 68 },
  ],
  categoryDistribution: [
    { label: 'DSA', value: 30, color: '#3b82f6' },
    { label: 'ML', value: 20, color: '#06b6d4' },
    { label: 'Projects', value: 25, color: '#10b981' },
    { label: 'Theory', value: 15, color: '#f59e0b' },
    { label: 'Other', value: 10, color: '#ef4444' },
  ],
};

export const adminAnalytics = {
  userGrowth: [
    { month: 'Jan', users: 4200 }, { month: 'Feb', users: 5100 }, { month: 'Mar', users: 6800 },
    { month: 'Apr', users: 8200 }, { month: 'May', users: 10500 }, { month: 'Jun', users: 12800 },
    { month: 'Jul', users: 15400 },
  ],
  roleDistribution: [
    { label: 'Students', value: 12800, color: '#3b82f6' },
    { label: 'Parents', value: 1800, color: '#06b6d4' },
    { label: 'Mentors', value: 420, color: '#10b981' },
    { label: 'Recruiters', value: 280, color: '#f59e0b' },
    { label: 'Admins', value: 20, color: '#ef4444' },
  ],
  engagementTrend: [
    { day: 'W1', value: 62 }, { day: 'W2', value: 68 }, { day: 'W3', value: 71 },
    { day: 'W4', value: 75 }, { day: 'W5', value: 73 }, { day: 'W6', value: 80 },
  ],
};

export const parentData = {
  child: {
    name: 'Aarav Sharma', avatar: 'AS', classLevel: 'Class 12', stream: 'Science (PCM + CS)',
    targetCareer: 'Software Engineer', overallProgress: 68, streak: 7, rank: 42,
    goalsCompleted: 14, goalsTotal: 20, assessmentsDone: 3, mockInterviews: 2,
  },
  weeklyActivity: [
    { day: 'Mon', value: 60 }, { day: 'Tue', value: 75 }, { day: 'Wed', value: 40 },
    { day: 'Thu', value: 85 }, { day: 'Fri', value: 65 }, { day: 'Sat', value: 80 }, { day: 'Sun', value: 50 },
  ],
  recentAchievements: [
    { title: '7-Day Streak', icon: 'Flame', date: 'Jul 28' },
    { title: 'Goal Crusher', icon: 'Target', date: 'Jul 15' },
    { title: 'Resume Pro', icon: 'FileText', date: 'Jul 01' },
  ],
};

export const defaultNotificationPrefs: NotificationPrefs = {
  newJobs: true,
  scholarships: true,
  mentorSessions: true,
  achievements: true,
  weeklyReport: true,
  productUpdates: false,
  emailNotifications: true,
  pushNotifications: true,
};

export const defaultPrivacySettings: PrivacySettings = {
  profileVisible: true,
  showProgress: true,
  showAchievements: true,
  allowMentorMessages: true,
  dataCollection: true,
};

export const initialActivityHistory: ActivityEvent[] = [
  { id: 'ac1', type: 'login', title: 'Logged in', description: 'Signed in to CareerVerse AI', time: '2 hours ago', icon: 'LogIn' },
  { id: 'ac2', type: 'goal', title: 'Goal progress updated', description: 'Completed 72% of "LeetCode 50 problems"', time: '5 hours ago', icon: 'Target' },
  { id: 'ac3', type: 'achievement', title: 'Badge earned: 7-Day Streak', description: 'Studied 7 days in a row', time: '1 day ago', icon: 'Flame' },
  { id: 'ac4', type: 'job', title: 'New job match found', description: 'Software Engineer Intern at TechNova — 94% match', time: '1 day ago', icon: 'Briefcase' },
  { id: 'ac5', type: 'assessment', title: 'Completed stream assessment', description: 'AI recommended Science (PCM+CS) at 92%', time: '3 days ago', icon: 'Compass' },
  { id: 'ac6', type: 'resume', title: 'Resume optimized', description: 'ATS score improved from 72 to 88', time: '5 days ago', icon: 'FileText' },
  { id: 'ac7', type: 'chat', title: 'AI mentor session', description: 'Asked about System Design learning path', time: '1 week ago', icon: 'Sparkles' },
  { id: 'ac8', type: 'interview', title: 'Mock interview completed', description: 'Scored 78/100 on technical round', time: '1 week ago', icon: 'Mic' },
];
