import { Resume, PersonalInfo, Section, Field, Entry, DEFAULT_CUSTOMIZATION, TemplateId } from '@/types';
import { generateId } from '@/lib/utils';

// ─── Helpers ──────────────────────────────────────────────────

function field(label: string, type: Field['type'], displayAs?: Field['displayAs'], required = false, options?: string[]): Field {
  return { id: generateId(), label, type, required, options, displayAs };
}

function entry(values: Record<string, string | boolean | string[] | { label: string; url: string }>): Entry {
  return { id: generateId(), values };
}

function section(title: string, renderer: Section['renderer'], repeatable: boolean, fields: Field[], entries: Entry[], placement?: Section['placement']): Section {
  return { id: generateId(), title, hidden: false, repeatable, renderer, columns: 1, fields, entries, placement };
}

// ─── Personal Info ────────────────────────────────────────────

const personalInfo: PersonalInfo = {
  fullName: 'Alex Chen',
  jobTitle: 'Senior Software Engineer',
  email: 'alex.chen@email.com',
  phone: '+1 (555) 123-4567',
  location: 'San Francisco, CA',
  summary: 'Senior Software Engineer with 8+ years of experience building scalable web applications and distributed systems. Passionate about clean architecture, developer experience, and mentoring junior engineers.',
  customLinks: [
    { id: generateId(), label: 'Portfolio', url: 'https://alexchen.dev' },
    { id: generateId(), label: 'GitHub', url: 'https://github.com/alexchen' },
    { id: generateId(), label: 'LinkedIn', url: 'https://linkedin.com/in/alexchen' },
  ],
};

const personalInfoFS: PersonalInfo = {
  fullName: 'Sarah Johnson',
  jobTitle: 'Full Stack Developer',
  email: 'sarah.j@email.com',
  phone: '+1 (555) 987-6543',
  location: 'New York, NY',
  summary: 'Full Stack Developer with 5 years of experience crafting modern web applications. Skilled in React, Node.js, and cloud technologies.',
  customLinks: [
    { id: generateId(), label: 'Portfolio', url: 'https://sarahjohnson.dev' },
    { id: generateId(), label: 'GitHub', url: 'https://github.com/sarahj' },
    { id: generateId(), label: 'LinkedIn', url: 'https://linkedin.com/in/sarahjohnson' },
  ],
};

const personalInfoStudent: PersonalInfo = {
  fullName: 'Jordan Miles',
  jobTitle: 'Computer Science Student',
  email: 'jordan.miles@university.edu',
  phone: '+1 (555) 234-5678',
  location: 'Boston, MA',
  summary: 'Motivated Computer Science student with strong foundations in algorithms, data structures, and full-stack development.',
  customLinks: [
    { id: generateId(), label: 'Portfolio', url: 'https://jordanmiles.me' },
    { id: generateId(), label: 'GitHub', url: 'https://github.com/jordanmiles' },
    { id: generateId(), label: 'LinkedIn', url: 'https://linkedin.com/in/jordanmiles' },
  ],
};

// ─── Field Definitions ────────────────────────────────────────

const SKILLS_FIELDS = [
  field('Category', 'text', 'title'),
  field('Skills', 'list', 'tags'),
];

const EXP_FIELDS = [
  field('Role', 'text', 'title', true),
  field('Company', 'text', 'subtitle', true),
  field('Location', 'text'),
  field('Start Date', 'date', 'date', true),
  field('End Date', 'date', 'date'),
  field('Currently Working', 'checkbox'),
  field('Description', 'textarea', 'description'),
  field('Bullet Points', 'list', 'description'),
];

const PROJECT_FIELDS = [
  field('Project Name', 'text', 'title', true),
  field('Description', 'textarea', 'description'),
  field('Tech Stack', 'text', 'tags'),
  field('GitHub URL', 'hyperlink', 'link'),
  field('Live URL', 'hyperlink', 'link'),
  field('Start Date', 'date', 'date'),
  field('End Date', 'date', 'date'),
  field('Highlights', 'textarea', 'description'),
];

const EDU_FIELDS = [
  field('Institution', 'text', 'title', true),
  field('Degree', 'text', 'subtitle', true),
  field('Location', 'text'),
  field('Start Date', 'date', 'date', true),
  field('End Date', 'date', 'date'),
  field('Description', 'textarea', 'description'),
];

const LANG_FIELDS = [
  field('Language', 'text', 'title', true),
  field('Proficiency', 'select', undefined, false, ['Native', 'Fluent', 'Advanced', 'Intermediate', 'Basic']),
];

const CERT_FIELDS = [
  field('Title', 'text', 'title', true),
  field('Issuer', 'text', 'subtitle', true),
  field('Date', 'date', 'date', true),
  field('Credential URL', 'hyperlink', 'link'),
];

const REF_FIELDS = [
  field('Name', 'text', 'title', true),
  field('Company', 'text', 'subtitle'),
  field('Role', 'text'),
  field('Contact', 'text'),
];

// ─── Mock Resumes ─────────────────────────────────────────────

const mock1: Resume = {
  id: 'resume-1',
  title: 'Software Engineer - Alex Chen',
  version: 1,
  personalInformation: personalInfo,
  customization: { ...DEFAULT_CUSTOMIZATION, primaryColor: '#2563eb', secondaryColor: '#64748b' },
  templateId: 'modern',
  sections: [
    section('Skills', 'tags', false, SKILLS_FIELDS, [
      entry({ Category: 'Programming Languages', Skills: ['TypeScript', 'JavaScript', 'Go', 'Python', 'Java'] }),
      entry({ Category: 'Backend', Skills: ['Node.js', 'Express', 'GraphQL', 'PostgreSQL', 'MongoDB', 'Redis'] }),
      entry({ Category: 'Frontend', Skills: ['React', 'Next.js', 'Tailwind CSS', 'Redux'] }),
      entry({ Category: 'DevOps', Skills: ['Docker', 'Kubernetes', 'AWS', 'CI/CD', 'Terraform'] }),
    ], 'sidebar'),
    section('Experience', 'timeline', true, EXP_FIELDS, [
      entry({
        Role: 'Senior Software Engineer', Company: 'TechCorp Inc.',
        Location: 'San Francisco, CA', 'Start Date': '2021-03', 'End Date': '',
        'Currently Working': true,
        Description: 'Leading the platform engineering team, designing microservices architecture, and driving migration to cloud-native infrastructure.',
        'Bullet Points': [
          'Architected and delivered a real-time data processing pipeline handling 2M+ events daily',
          'Led a team of 5 engineers, reducing deployment time by 60% through CI/CD automation',
          'Designed and implemented RESTful APIs serving 100K+ requests per minute',
          'Mentored 4 junior developers through structured code reviews and pair programming',
        ],
      }),
      entry({
        Role: 'Software Engineer', Company: 'StartupXYZ',
        Location: 'Oakland, CA', 'Start Date': '2018-01', 'End Date': '2021-02',
        'Currently Working': false,
        Description: 'Full-stack engineer building customer-facing features and internal tools.',
        'Bullet Points': [
          'Built the core SaaS platform from MVP to production serving 500+ enterprise clients',
          'Implemented real-time collaboration features using WebSockets and CRDTs',
          'Reduced infrastructure costs by 40% through optimization and resource right-sizing',
          'Developed automated testing suite achieving 90% code coverage',
        ],
      }),
      entry({
        Role: 'Junior Developer', Company: 'WebDev Studio',
        Location: 'San Jose, CA', 'Start Date': '2016-06', 'End Date': '2017-12',
        'Currently Working': false,
        Description: 'Started career building websites and web applications for small businesses.',
        'Bullet Points': [
          'Developed 15+ client websites using React and WordPress',
          'Created custom WordPress plugins for e-commerce functionality',
          'Implemented responsive designs improving mobile traffic by 35%',
        ],
      }),
    ]),
    section('Education', 'list', true, EDU_FIELDS, [
      entry({
        Institution: 'University of California, Berkeley', Degree: 'B.S. Computer Science',
        Location: 'Berkeley, CA', 'Start Date': '2012-09', 'End Date': '2016-05',
        Description: 'Graduated with honors. Focus on distributed systems and software engineering.',
      }),
    ]),
    section('Projects', 'cards', true, PROJECT_FIELDS, [
      entry({
        'Project Name': 'Open Source Monitoring Tool',
        Description: 'A distributed system monitoring tool that aggregates metrics from multiple services and provides real-time dashboards.',
        'Tech Stack': 'Go, Prometheus, Grafana, Docker, Kubernetes',
        'GitHub URL': { label: 'monitor', url: 'https://github.com/alexchen/monitor' },
        'Live URL': { label: 'Demo', url: 'https://monitor-demo.io' },
        'Start Date': '2023-01', 'End Date': '2023-06',
        Highlights: 'Featured on GitHub Trending. 2K+ GitHub stars.',
      }),
      entry({
        'Project Name': 'AI Code Assistant',
        Description: 'VS Code extension that provides intelligent code suggestions using machine learning.',
        'Tech Stack': 'TypeScript, Python, TensorFlow, VS Code API',
        'GitHub URL': { label: 'code-ai', url: 'https://github.com/alexchen/code-ai' },
        'Start Date': '2022-06', 'End Date': '2022-12',
        Highlights: '100K+ installs on VS Code Marketplace. 4.5 star rating.',
      }),
    ]),
    section('Languages', 'list', true, LANG_FIELDS, [
      entry({ Language: 'English', Proficiency: 'Native' }),
      entry({ Language: 'Mandarin Chinese', Proficiency: 'Native' }),
      entry({ Language: 'Japanese', Proficiency: 'Intermediate' }),
    ], 'sidebar'),
    section('Certifications', 'cards', true, CERT_FIELDS, [
      entry({ Title: 'AWS Solutions Architect Professional', Issuer: 'Amazon Web Services', Date: '2023-08', 'Credential URL': { label: 'Verify', url: 'https://aws.amazon.com/certification' } }),
      entry({ Title: 'Google Cloud Professional Data Engineer', Issuer: 'Google Cloud', Date: '2022-11', 'Credential URL': { label: 'Verify', url: 'https://cloud.google.com/certification' } }),
      entry({ Title: 'Kubernetes Administrator (CKA)', Issuer: 'CNCF', Date: '2022-05', 'Credential URL': { label: 'Verify', url: 'https://cncf.io/certification' } }),
    ], 'sidebar'),
    section('References', 'list', true, REF_FIELDS, [
      entry({ Name: 'Dr. Emily Wang', Company: 'TechCorp Inc.', Role: 'VP of Engineering', Contact: 'emily.wang@techcorp.com' }),
      entry({ Name: 'Michael Torres', Company: 'StartupXYZ', Role: 'CTO', Contact: 'michael.torres@startupxyz.com' }),
    ], 'sidebar'),
  ],
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

const mock2: Resume = {
  id: 'resume-2',
  title: 'Full Stack Developer - Sarah Johnson',
  version: 1,
  personalInformation: personalInfoFS,
  customization: { ...DEFAULT_CUSTOMIZATION, primaryColor: '#0f766e', secondaryColor: '#6b7280' },
  templateId: 'professional',
  sections: [
    section('Skills', 'tags', false, SKILLS_FIELDS, [
      entry({ Category: 'Languages', Skills: ['TypeScript', 'JavaScript', 'Python', 'SQL'] }),
      entry({ Category: 'Frontend', Skills: ['React', 'Next.js', 'Vue.js', 'Tailwind CSS', 'SASS'] }),
      entry({ Category: 'Backend', Skills: ['Node.js', 'Express', 'Django', 'GraphQL'] }),
      entry({ Category: 'Tools', Skills: ['Git', 'Docker', 'AWS', 'Figma'] }),
    ]),
    section('Experience', 'timeline', true, EXP_FIELDS, [
      entry({
        Role: 'Full Stack Developer', Company: 'Digital Solutions Inc.',
        Location: 'New York, NY', 'Start Date': '2022-04', 'End Date': '',
        'Currently Working': true,
        Description: 'Building and maintaining full-stack features for the flagship analytics product.',
        'Bullet Points': [
          'Developed interactive dashboards using React, TypeScript, and D3.js',
          'Built GraphQL APIs serving data to 10K+ daily active users',
          'Implemented real-time notification system using WebSockets',
          'Optimized database queries reducing page load times by 50%',
        ],
      }),
      entry({
        Role: 'Frontend Developer', Company: 'AppWorks Agency',
        Location: 'Brooklyn, NY', 'Start Date': '2020-02', 'End Date': '2022-03',
        'Currently Working': false,
        Description: 'Frontend developer focused on building pixel-perfect user interfaces.',
        'Bullet Points': [
          'Built reusable component library used across 8 client projects',
          'Migrated legacy jQuery applications to React, improving performance by 45%',
          'Implemented comprehensive E2E testing with Cypress',
        ],
      }),
    ]),
    section('Education', 'list', true, EDU_FIELDS, [
      entry({
        Institution: 'Columbia University', Degree: 'B.A. Computer Science',
        Location: 'New York, NY', 'Start Date': '2015-09', 'End Date': '2019-05',
        Description: "Dean's list. Minor in Design.",
      }),
    ]),
    section('Languages', 'list', true, LANG_FIELDS, [
      entry({ Language: 'English', Proficiency: 'Native' }),
      entry({ Language: 'Spanish', Proficiency: 'Advanced' }),
      entry({ Language: 'French', Proficiency: 'Intermediate' }),
    ]),
    section('Certifications', 'cards', true, CERT_FIELDS, [
      entry({ Title: 'AWS Developer Associate', Issuer: 'Amazon Web Services', Date: '2023-06' }),
      entry({ Title: 'Meta Frontend Developer', Issuer: 'Meta/Coursera', Date: '2022-12' }),
    ]),
    section('References', 'list', true, REF_FIELDS, [
      entry({ Name: 'David Kim', Company: 'Digital Solutions Inc.', Role: 'Engineering Manager', Contact: 'david.kim@digitalsolutions.com' }),
    ]),
  ],
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

const mock3: Resume = {
  id: 'resume-3',
  title: 'Student Resume - Jordan Miles',
  version: 1,
  personalInformation: personalInfoStudent,
  customization: { ...DEFAULT_CUSTOMIZATION, primaryColor: '#6d28d9', secondaryColor: '#8b5cf6' },
  templateId: 'minimal',
  sections: [
    section('Skills', 'tags', false, SKILLS_FIELDS, [
      entry({ Category: 'Programming Languages', Skills: ['Python', 'Java', 'JavaScript', 'C++'] }),
      entry({ Category: 'Web Technologies', Skills: ['React', 'HTML/CSS', 'Node.js', 'Express'] }),
      entry({ Category: 'Tools', Skills: ['Git', 'Linux', 'VS Code', 'Figma'] }),
    ]),
    section('Experience', 'timeline', true, EXP_FIELDS, [
      entry({
        Role: 'Student Developer Intern', Company: 'University IT Department',
        Location: 'Boston, MA', 'Start Date': '2025-06', 'End Date': '2025-08',
        'Currently Working': false,
        Description: 'Full-stack development internship building internal tools for university administration.',
        'Bullet Points': [
          'Developed a course registration dashboard used by 500+ students',
          'Built REST APIs with Node.js and Express for student data management',
          'Created automated testing scripts reducing manual QA time by 30%',
        ],
      }),
    ]),
    section('Education', 'list', true, EDU_FIELDS, [
      entry({
        Institution: 'Boston University', Degree: 'B.S. Computer Science (Expected 2028)',
        Location: 'Boston, MA', 'Start Date': '2024-09', 'End Date': '',
        Description: 'Current GPA: 3.8. Relevant coursework: Data Structures, Algorithms, Web Development.',
      }),
    ]),
    section('Projects', 'cards', true, PROJECT_FIELDS, [
      entry({
        'Project Name': 'Campus Connect',
        Description: 'A mobile-friendly web app connecting students with campus events, study groups, and club activities.',
        'Tech Stack': 'React Native, Firebase, Node.js',
        'GitHub URL': { label: 'campus-connect', url: 'https://github.com/jordanmiles/campus-connect' },
        'Start Date': '2025-01', 'End Date': '2025-05',
        Highlights: 'Won Best Innovation at University Hackathon 2025.',
      }),
      entry({
        'Project Name': 'Sorting Visualizer',
        Description: 'Interactive visualization tool for sorting algorithms, built as a teaching aid for CS students.',
        'Tech Stack': 'React, TypeScript, Framer Motion',
        'GitHub URL': { label: 'sort-viz', url: 'https://github.com/jordanmiles/sort-viz' },
        'Live URL': { label: 'Live Demo', url: 'https://sort-viz.vercel.app' },
        'Start Date': '2024-09', 'End Date': '2024-12',
        Highlights: 'Used by 3 professors in introductory CS courses.',
      }),
    ]),
    section('Languages', 'list', true, LANG_FIELDS, [
      entry({ Language: 'English', Proficiency: 'Native' }),
      entry({ Language: 'Spanish', Proficiency: 'Intermediate' }),
    ]),
    section('Certifications', 'cards', true, CERT_FIELDS, [
      entry({ Title: 'Meta Frontend Developer Certificate', Issuer: 'Meta/Coursera', Date: '2025-03' }),
    ]),
    section('References', 'list', true, REF_FIELDS, [
      entry({ Name: 'Prof. Lisa Anderson', Company: 'Boston University', Role: 'Computer Science Professor', Contact: 'landerson@bu.edu' }),
    ]),
  ],
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

export const mockResumes: Resume[] = [mock1, mock2, mock3];
