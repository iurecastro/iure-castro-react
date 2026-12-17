// src/utils/resumeData.js

export const aboutText = {
  intro: `Full Stack Web Developer with 10+ years of professional experience delivering secure, high-performance, and accessible web applications across public and private sectors.`,
  expertise: `My core expertise is building scalable websites, CMS platforms, and e-commerce solutions, working across frontend and backend using PHP, JavaScript, HTML, CSS, Joomla, WordPress, WooCommerce, and Magento. I have strong experience creating custom themes, modules, and components, integrating relational databases such as MySQL and PostgreSQL.`,
  background: `Earlier in my career, I worked as a Software Engineer on large-scale public sector platforms in Brazil, developing transparency and governance systems serving over 2 million users annually. These projects demanded high standards of performance, accessibility, security, and reliability.`,
  current: `I am currently based in London, UK, working as a self-employed developer delivering web projects while continuing to upskill through professional training, including Linux Foundation certifications (Linux Fundamentals, OpenAPI, JavaScript Security) and ESOL English qualifications in the UK.`,
  closing: `I am legally authorised to work in the UK and open to full-time, contract, freelance, or remote opportunities where I can contribute quickly and continue growing within engineering teams.`
};

export const education = [
  {
    id: 1,
    degree: 'Master of Business Administration (M.B.A.)',
    field: 'Project Management',
    institution: 'IPOG - Instituto de Pós-Graduação e Graduação',
    link: 'https://ipog.edu.br/',
    year: '2012 – 2013'
  },
  {
    id: 2,
    degree: 'Information Technology Management',
    field: 'Technology Degree',
    institution: 'SENAC Brasil',
    link: 'https://www.go.senac.br/',
    year: '2009 – 2012'
  }
];

export const experience = [
  {
    id: 1,
    position: 'Full Stack Web Developer',
    company: 'Self Employed',
    type: 'Full-time',
    period: 'Sep 2019 - Present',
    duration: '7 yrs 4 mos',
    location: 'London Area, United Kingdom',
    description: 'Delivering secure, high-performance websites and web applications for small businesses, independent projects, and personal brands.',
    highlights: [
      'Built high-performance, SEO-optimised, and accessible websites using PHP, JavaScript, React, WordPress, and Joomla.',
      'Developed custom Joomla templates, modules, and components integrated with MySQL and PostgreSQL.',
      'Delivered projects achieving perfect 100/100 scores on Google PageSpeed Insights (performance, accessibility, SEO).',
      'Managed the full development lifecycle: from requirements and UX/UI to development, deployment, and optimisation.',
      'Deployed and optimised solutions using GitHub, Vercel, and Cloudflare.'
    ],
    technologies: ['PHP', 'JavaScript', 'HTML', 'CSS', 'Bootstrap', 'Joomla', 'WordPress', 'WooCommerce', 'React.js', 'Axios', 'Magento 2', 'GitHub', 'Vercel', 'Cloudflare', 'MySQL', 'Google Analytics', 'SEO', 'PageSpeed Insights', 'Photoshop']
  },
  {
    id: 2,
    position: 'Software Engineer',
    company: 'Indra',
    type: 'Full-time',
    period: 'Sep 2016 - Aug 2018',
    duration: '2 yrs',
    location: 'Greater Goiania, Brazil',
    description: 'Planning, Finance, and Information Technology Management Department — General Controllership of the State of Goias.',
    highlights: [
      'Developed digital governance platforms serving 2M+ annual users, helping Goias rank as Brazil\'s 5th most transparent state (score: 9.08/10).',
      'Transparency Portal: Processed 3.5M+ public financial records annually. Reduced bounce rate from 80% to 20%.',
      'Covenants Portal: Managed 50K+ government contracts.',
      'Ombudsman Management System: Analyzed 12K+ citizen complaints/year with real-time dashboards.',
      'Modernized intranet for 27 state departments (3,000+ daily users).',
      'Developed specialized platforms for Ombudsmen Seminars and Transparency/Ethics events.'
    ],
    technologies: ['PHP', 'PostgreSQL', 'MySQL', 'JavaScript', 'jQuery', 'HTML', 'CSS', 'Bootstrap', 'Joomla 3.x', 'Photoshop', 'Google Analytics', 'Tortoise SVN']
  },
  {
    id: 3,
    position: 'Web Developer',
    company: 'Interagi Tecnologia',
    type: 'Full-time',
    period: 'Jun 2013 - Jan 2016',
    duration: '2 yrs 8 mos',
    location: 'Greater Goiania, Brazil',
    description: 'Experience in Corporate Portals, Intranets & E-commerce. Development and maintenance of high-impact web solutions for public institutions and private companies.',
    highlights: [
      'CNMP Portal & Intranet: Full redesign of institutional portal (web/mobile). Intranet for 5k+ public servants.',
      'CODEBA Portal: Corporate portal with logistics integration. Intranet for 2k+ employees.',
      'Embrapa Portal Prototype: UX/UI redesign for portal with 1M+ monthly visits.',
      'SESC Goias: New component development for the Social Service of Commerce portal.',
      'Other Projects: CENESC, RPM Sports (Booking website), Contime Consultancy.'
    ],
    technologies: ['PHP', 'PostgreSQL', 'MySQL', 'JavaScript', 'jQuery', 'HTML', 'CSS3', 'Bootstrap', 'Joomla 2.5/3.x', 'WordPress', 'Magento', 'W3C Validation', 'Photoshop', 'Google Analytics']
  },
  {
    id: 4,
    position: 'Web Designer',
    company: '3Way Networks',
    type: 'Full-time',
    period: 'Jun 2011 - Aug 2012',
    duration: '1 yr 3 mos',
    location: 'Greater Goiania, Brazil',
    description: 'Creation and administration of company website, digital media, and e-learning infrastructure.',
    highlights: [
      'Creation and administration of the company website and digital media.',
      'Creation and dissemination of email marketing campaigns.',
      'Creation of banners for disclosures and analytical structures for Distance Learning.',
      'Customization of AVA (Virtual Learning Environment) and GLPI (Free Software Management).'
    ],
    technologies: ['PHP', 'HTML', 'CSS', 'JavaScript', 'Joomla 1.6', 'Magento', 'Moodle', 'Adobe Fireworks', 'Photoshop', 'CorelDRAW', 'Google Analytics']
  },
  {
    id: 5,
    position: 'Trainee - Systems Development',
    company: 'Supera Tecnologia',
    type: 'Internship',
    period: 'Jan 2011 - Jun 2011',
    duration: '6 mos',
    location: 'Greater Goiania, Brazil',
    description: 'Systems development trainee focused on workflow and project management tools.',
    highlights: [
      'Resume Management: System developed in IBM Lotus Notes (XPages) to manage curricula.',
      'Workflow: System developed to control the flow of applications.',
      'Project Management: Implementations in existing project management base.'
    ],
    technologies: ['IBM Lotus Notes', 'XPages', 'Project Management']
  }
];

export const certifications = [
  // --- The Linux Foundation ---
  {
    id: 1,
    name: 'Open Source Licensing Basics for Software Developers (LFC191)',
    issuer: 'The Linux Foundation',
    issued: 'Oct 2026',
    credentialId: 'LF-eimg81j19',
    category: 'linux-foundation'
  },
  {
    id: 2,
    name: 'Secure AI/ML Driven Software Development (LFEL1012)',
    issuer: 'The Linux Foundation',
    issued: 'May 2026',
    credentialId: 'LF5ykom21mrd',
    category: 'linux-foundation'
  },
  {
    id: 3,
    name: 'Cybersecurity Essentials (LFC108)',
    issuer: 'The Linux Foundation',
    issued: 'Apr 2026',
    expires: 'Apr 2027',
    credentialId: 'LF-d1u3kfmj34',
    category: 'linux-foundation'
  },
  {
    id: 4,
    name: 'Introduction to GitOps (LFS169)',
    issuer: 'The Linux Foundation',
    issued: 'Feb 2026',
    credentialId: 'LF5s40bk78iw',
    category: 'linux-foundation'
  },
  {
    id: 5,
    name: 'Authentication and Authorization for Web/API (LFEL1004)',
    issuer: 'The Linux Foundation',
    issued: 'Feb 2026',
    credentialId: 'LF-w6jk7ri6wz',
    category: 'linux-foundation'
  },
  {
    id: 6,
    name: 'Introduction to Node.js (LFW111)',
    issuer: 'The Linux Foundation',
    issued: 'Feb 2026',
    credentialId: 'LF-m2htccmdsh',
    category: 'linux-foundation'
  },
  {
    id: 7,
    name: 'Introduction to JavaScript Security (LFS184)',
    issuer: 'The Linux Foundation',
    issued: 'Dec 2025',
    credentialId: 'LF59qe5ie4l2',
    category: 'linux-foundation'
  },
  {
    id: 8,
    name: 'OpenAPI Fundamentals (LFEL1011)',
    issuer: 'The Linux Foundation',
    issued: 'Nov 2025',
    credentialId: 'LF-w1unfg79qb',
    category: 'linux-foundation'
  },
  {
    id: 9,
    name: 'Introduction to Linux (LFS101)',
    issuer: 'The Linux Foundation',
    issued: 'Oct 2025',
    credentialId: 'LF-ey1yztktum',
    category: 'linux-foundation'
  },
  // --- UK Qualifications ---
  {
    id: 10,
    name: 'Level 3 Diploma for ICT Systems and Principles for IT Professionals',
    issuer: 'City & Guilds',
    issued: 'Sep 2026',
    credentialId: '5504012508/10',
    category: 'uk-qualification'
  },
  {
    id: 11,
    name: 'Ascentis Level 2 Award in ESOL Skills for Life (Speaking and Listening)',
    issuer: 'Ascentis AO',
    issued: 'May 2024',
    credentialId: '10041386',
    category: 'english'
  },
  {
    id: 12,
    name: 'Pearson Edexcel Functional Skills Qualification in English at Level 1',
    issuer: 'Pearson',
    issued: 'Jul 2023',
    credentialId: 'QN 603/4289/4',
    category: 'english'
  },
  {
    id: 13,
    name: 'Ascentis Level 1 Award in ESOL Skills for Life (Speaking and Listening)',
    issuer: 'Ascentis AO',
    issued: 'Jul 2022',
    credentialId: '601/4280/7',
    category: 'english'
  },
  {
    id: 14,
    name: 'Ascentis Level 1 Award in ESOL Skills for Life (Reading)',
    issuer: 'Ascentis AO',
    issued: 'Aug 2022',
    credentialId: '601/4281/9',
    category: 'english'
  },
  {
    id: 15,
    name: 'Ascentis Level 1 Award in ESOL Skills for Life (Writing)',
    issuer: 'Ascentis AO',
    issued: 'Aug 2022',
    credentialId: '601/4279/0',
    category: 'english'
  },
  {
    id: 16,
    name: 'Esol Skills For Life Entry 3',
    issuer: 'Pearson',
    issued: 'Dec 2020',
    credentialId: null,
    category: 'english'
  },
  {
    id: 17,
    name: 'Esol Skills For Life Entry 2',
    issuer: 'Pearson',
    issued: 'Aug 2020',
    credentialId: null,
    category: 'english'
  },
  {
    id: 18,
    name: 'Esol Skills For Life Entry 1',
    issuer: 'Pearson',
    issued: 'Jul 2020',
    credentialId: null,
    category: 'english'
  },
  // --- Project Management & IT ---
  {
    id: 19,
    name: 'CAPM - Certified Associate in Project Management',
    issuer: 'Project Management Institute',
    issued: 'Nov 2012',
    expires: 'Oct 2017',
    credentialId: '1551325',
    category: 'pm-it'
  },
  {
    id: 20,
    name: 'ITILv3 Foundation',
    issuer: 'EXIN',
    issued: 'May 2012',
    credentialId: null,
    category: 'pm-it'
  }
];

export const volunteering = {
  role: 'Project Manager',
  organization: 'PMI® Goiás Chapter',
  link: 'http://pmigo.org.br/',
  period: 'Mar 2013 - May 2013',
  duration: '3 mos',
  highlights: [
    'Led the end-to-end planning, structuring, and execution of the 4th PMP® Certification Preparatory Study Group, delivering the complete program on schedule within a 3-month timeframe.',
    'Aligned the entire study curriculum, mock exams, and review sessions with PMBOK® Guide best practices and PMI standards.',
    'Managed schedules, logistics, and communication between volunteer instructors, chapter directors, and study group participants.',
    'Facilitated collaborative knowledge-sharing sessions, fostering a high-engagement environment to help local professionals achieve their PMP® credentials.'
  ]
};

export const professionalCourses = [
  { name: 'Java Programming Language (200h)', institution: '3Way Networks' },
  { name: 'Web Development with PHP and MySQL (80h)', institution: 'SENAC' },
  { name: 'Cake PHP', institution: '3Way Networks' },
  { name: 'Programming Logic (72h)', institution: 'SENAC' },
  { name: 'Web Design CS3 (64h)', institution: 'SENAC' },
  { name: 'Graphic Design (80h)', institution: 'SENAC' },
  { name: 'Assembly and Technical Assistance (80h)', institution: 'SENAC' },
  { name: 'ITIL V3 Certification Prep (16h)', institution: '3Way Networks' },
  { name: 'III PMI Study Group for PMP (26h)', institution: 'PMI/FGV' },
  { name: 'MS Project 2010 (20h)', institution: 'Grupo IPED Online' },
  { name: 'Project Scope Management (5h)', institution: 'FGV' },
  { name: 'The Art of Public Speaking (21h)', institution: 'SENAC' }
];
