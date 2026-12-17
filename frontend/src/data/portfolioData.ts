import portfolioContent from './portfolioContent.json'
import workContent from './workContent.json'

export type OsMode = 'LINUX' | 'WIN' | 'MAC' | 'ANDROID' | 'IOS'
export type ThemeName = 'workstation' | 'blue' | 'paper'

export const themes = portfolioContent.themes as Array<{ id: ThemeName; label: string; swatch: string }>

export type PageView = 
  | 'home'
  | 'about'
  | 'skills'
  | 'projects'
  | 'experience'
  | 'leadership'
  | 'contact'
  | 'resume'

export interface NavItem {
  id: PageView
  label: string
  sidebarLabel: string
  icon: string
  path: {
    mac: string
    win: string
    linux: string
    android?: string
    ios?: string
  }
}

const legacyNavItems: NavItem[] = [
  {
    id: 'home',
    label: 'Home',
    sidebarLabel: 'Desktop',
    icon: 'desktop_windows',
    path: {
      mac: '~/profile/init.exe',
      win: 'C:\\Users\\Root\\Home.exe',
      linux: '~/portfolio/home.md',
      android: 'app://devos.raj/home',
      ios: 'portfolio://view/home',
    },
  },
  {
    id: 'about',
    label: 'Profile',
    sidebarLabel: 'Journal',
    icon: 'article',
    path: {
      mac: '~/raj-mathuria/about.md',
      win: 'C:\\Users\\Root\\sys\\bio.txt',
      linux: '/sys/users/admin/bio.txt',
      android: 'app://devos.raj/about_bio',
      ios: 'portfolio://view/profile',
    },
  },
  {
    id: 'skills',
    label: 'Code',
    sidebarLabel: 'Hardware',
    icon: 'memory',
    path: {
      mac: '~/raj-mathuria/skills.config',
      win: 'C:\\ProgramFiles\\Dependencies\\System.dll',
      linux: '~/skills/dependencies.lock',
      android: 'app://devos.raj/skills_config',
      ios: 'portfolio://view/skills',
    },
  },
  {
    id: 'projects',
    label: 'Portfolio',
    sidebarLabel: 'Projects',
    icon: 'folder_open',
    path: {
      mac: '~/workspace/repositories',
      win: 'D:\\Workspace\\Repositories',
      linux: '/root/workspace/repositories',
      android: 'app://devos.raj/projects_repo',
      ios: 'portfolio://view/projects',
    },
  },
  {
    id: 'experience',
    label: 'Experience',
    sidebarLabel: 'History',
    icon: 'history_edu',
    path: {
      mac: '~/logs/career.log',
      win: 'C:\\System32\\var\\log\\experience.log',
      linux: '/var/log/experience',
      android: 'app://devos.raj/experience_timeline',
      ios: 'portfolio://view/experience',
    },
  },
  {
    id: 'leadership',
    label: 'Leadership',
    sidebarLabel: 'Manual',
    icon: 'menu_book',
    path: {
      mac: '~/man/man1/ldext.1',
      win: 'C:\\Docs\\Manuals\\ldext.man',
      linux: 'man ldext',
      android: 'app://devos.raj/leadership_manual',
      ios: 'portfolio://view/leadership',
    },
  },
  {
    id: 'contact',
    label: 'Contact',
    sidebarLabel: 'Network',
    icon: 'lan',
    path: {
      mac: '~/network/ping.socket',
      win: 'C:\\Net\\Socket\\Connect.exe',
      linux: '/dev/net/ping',
      android: 'app://devos.raj/contact_intent',
      ios: 'portfolio://view/contact',
    },
  },
  {
    id: 'resume',
    label: 'Resume',
    sidebarLabel: 'Resume',
    icon: 'description',
    path: {
      mac: '~/raj-mathuria/resume.pdf',
      win: 'C:\\Users\\Root\\Documents\\Resume.pdf',
      linux: '~/documents/resume.pdf',
      android: 'content://media/docs/resume.pdf',
      ios: 'portfolio://files/resume.pdf',
    },
  },
]

export const navItems = portfolioContent.navItems as NavItem[]

const legacyPersonalData = {
  name: 'Raj Kalpesh Mathuria',
  shortName: 'Raj_Mathuria',
  rootUser: 'Raj',
  version: 'B.Tech / B.S. Data Science',
  releaseTag: 'AI-ML-SYSTEMS',
  role: 'AI/ML & Systems Engineer',
  headline: 'AI/ML & SYSTEMS ENGINEER',
  subHeadline: 'Building research-driven AI systems across deep learning, computer vision, GenAI, and distributed ML engineering.',
  linuxHeadline: 'Researcher. Builder. Founder.',
  linuxSubHeadline: 'AI/ML & Systems Engineer, undergraduate researcher, and founder of Gandiva Labs with 1.5+ years of experience shipping deep learning, computer vision, Generative AI, and distributed GPU/Linux systems from research to production.',
  location: 'Mumbai, Maharashtra, India',
  timezone: 'IST / UTC+5:30',
  uptime: '1.5+ Years Professional & Research Experience',
  availability: 'ONLINE',
  currentFocus: 'Kalam & Karobar (Gandiva Labs) · Research-to-production AI',
  orcid: '0009-0007-7292-0817',
  orcidUrl: 'https://orcid.org/0009-0007-7292-0817',
  bioDropCap: 'A',
  bioLead: 'n AI/ML & Systems Engineer and undergraduate researcher building intelligent systems that bridge scientific ML and production engineering across deep learning, computer vision, Generative AI, and distributed Linux/GPU infrastructure.',
  bioParagraph2: 'I led technical research at ISRO\'s Space Applications Centre on satellite-ground data fusion and deep-learning air-quality forecasting (STeFFuRNeT), and worked on air-gapped digital forensics and multi-GPU workflows at NTRO, alongside peer-reviewed research published in Elsevier Atmospheric Pollution Research (with NASA Goddard and ISRO), accepted at IEEE FMLDS 2026, and in press at Springer JISRS.',
  bioParagraph3: 'Alongside research, I engineered production backend microservices at Barclays (earning a full-time return offer) and enterprise GenAI pipelines at Systems Plus (earning a full-time offer), founded Gandiva Labs to build Kalam & Gandiva AI and Karobar ERP/CRM, and led Smart India Hackathon 2024 Team Apex 0110 to a win for problem statement SIH1683.',
  primaryStack: ['Python', 'PyTorch DDP', 'Java / Spring Boot', 'C++', 'TypeScript / React', 'Hybrid RAG', 'Docker'],
  coreDisciplines: [
    'Deep Learning & Computer Vision',
    'Spatio-temporal & Scientific ML',
    'Generative AI, Hybrid RAG & Agents',
    'Distributed CUDA / DDP Training',
    'Production APIs & MLOps',
    'Research-to-Deployment Engineering',
  ],
}

export const personalData = portfolioContent.personalData as typeof legacyPersonalData

export interface SkillProgress {
  name: string
  version: string
  percentage: number
  category: 'core' | 'framework' | 'tools'
}

export const coreLanguages: SkillProgress[] = [
  { name: 'Python', version: 'PyTorch / FastAPI / Research', percentage: 95, category: 'core' },
  { name: 'C++ / C / Java', version: 'Systems / Spring Boot / Forensics', percentage: 85, category: 'core' },
  { name: 'TypeScript / JavaScript', version: 'React / Three.js / Next.js', percentage: 82, category: 'core' },
  { name: 'SQL', version: 'PostgreSQL / pgvector / MySQL', percentage: 78, category: 'core' },
]

export interface FrameworkGroup {
  title: string
  icon: string
  subtitle: string
  tags: string[]
}

export const frameworkGroups: FrameworkGroup[] = [
  {
    title: 'ML & Deep Learning',
    icon: 'hub',
    subtitle: 'PyTorch, TensorFlow, CUDA / NCCL / DDP, UNet3D, Transformers, LightGBM, Computer Vision',
    tags: ['DEEP LEARNING', 'COMPUTER VISION'],
  },
  {
    title: 'Generative AI & Agents',
    icon: 'dns',
    subtitle: 'Azure OpenAI, LangChain, Hybrid RAG, Ollama, Docling, OCR, Multi-Agent Systems',
    tags: ['HYBRID RAG', 'AGENTS'],
  },
  {
    title: 'Scientific ML & Data',
    icon: 'brush',
    subtitle: 'Spatio-temporal modeling, satellite-ground fusion, remote sensing, NetCDF4, N-BEATS',
    tags: ['SATELLITE DATA', 'TIME SERIES'],
  },
  {
    title: 'Systems & Deployment',
    icon: 'cloud_sync',
    subtitle: 'FastAPI, Flask, Spring Boot, Electron, Docker Compose, Jenkins, Prometheus & Grafana, Azure',
    tags: ['DISTRIBUTED TRAINING', 'PRODUCTION ML'],
  },
]

export const buildTools = [
  'PyTorch DDP & CUDA / NCCL',
  'Azure OpenAI, LangChain & Hybrid RAG',
  'FastAPI, Flask & Spring Boot APIs',
  'Docker Compose, Jenkins & SonarQube',
  'PostgreSQL / pgvector, xarray & NetCDF4',
  'Prometheus, Grafana & MLflow',
  'Electron, React & TypeScript',
  'Ollama (Local LLM) & Hugging Face',
  'Git / GitHub & Linux (RHEL / Arch)',
]

export interface ProjectLink {
  label: string
  url: string
  kind?: string
}

export interface ProjectItem {
  id: string
  title: string
  event?: string
  description: string
  tags: string[]
  live?: string
  links?: ProjectLink[]
  preview?: { image: string; alt: string; caption: string }
  workflow?: Array<{ label: string; components: string[] }>
}

export const projectsList: ProjectItem[] = workContent.projects

export interface ExperienceItem {
  id: string
  role: string
  company: string
  period: string
  location?: string
  focus: string
  headline: string
  summary: string
  achievements: string[]
  metrics: Array<{ value: string; label: string }>
  links: ProjectLink[]
}

export const experienceList: ExperienceItem[] = workContent.experience

export interface LeadershipRole {
  role: string
  organization: string
  period: string
  description: string
  bullets: string[]
  links?: ProjectLink[]
}

export const leadershipRoles: LeadershipRole[] = [
  {
    role: 'Team Lead & GenAI Developer (Team Apex 0110)',
    organization: 'Smart India Hackathon | National Winner | 2024',
    period: 'Sep 2024 - Dec 2024',
    description: 'Led a six-person team (Team Apex 0110, SPIT Mumbai) that won problem statement SIH1683 (NTRO, IIT Guwahati nodal center) with Drishtiksha real-time deepfake detection.',
    bullets: [
      'Achieved 98% visual deepfake detection and 98.6% audio anomaly accuracy across multimodal forensics pipelines.',
      'Used PyTorch Distributed Data Parallel (DDP) training to cut model training time by 50%.',
      'Improved runtime efficiency by 30% across microservice inference workers.',
    ],
    links: [
      { label: 'SIH Official Result', url: 'https://www.sih.gov.in/sih2024/sih2024-grand-finale-result' },
      { label: 'Team announcement on LinkedIn', url: 'https://www.linkedin.com/posts/vir-bhalani-vcb72_sih2024-smartindiahackathon-deepfakedetection-activity-7276148715927539712-y1QN' },
      { label: 'Drishtiksha Repo', url: 'https://github.com/CodeCraftsmanRaj/Drishtiksha' },
    ],
  },
  {
    role: 'Team Leader (Team Spriha)',
    organization: 'AAS CanSat 2025 | SPIT Astrophysics Club',
    period: '2024 - 2025',
    description: 'Led Team Spriha in aerospace flight telemetry, serial RF packet decoding, and ground-station software engineering for the international CanSat competition.',
    bullets: [
      'Placed 10th globally at the preliminary design review.',
      'Architected real-time telemetry validation and mission-control ground station interfaces.',
    ],
    links: [
      { label: 'Team Spriha Site', url: 'https://team-spriha.netlify.app/' },
    ],
  },
  {
    role: 'Team Lead, AI/ML & Backend Developer',
    organization: 'RadarCast-Net | ISRO-BAH Hackathon Finalist | 2024',
    period: 'Jun 2024 - Aug 2024',
    description: 'Developed a deep-learning precipitation nowcasting system on C-band Doppler Weather Radar NetCDF data using optical flow, Kalman filtering, and CNN-LSTM models.',
    bullets: [
      'Achieved 90.82% prediction accuracy and 9.18% error.',
      'Designed a Python visualization interface for real-time radar forecasting.',
    ],
    links: [
      { label: 'ISRO-BAH Repo', url: 'https://github.com/CodeCraftsmanRaj/ISRO-BAH-Final' },
    ],
  },
  {
    role: 'Team Lead & Fullstack AI Developer',
    organization: 'KisanVerse | Meta & The/Nudge AI Challenge Top 10 | 2025',
    period: 'Mar 2025 - Jul 2025',
    description: 'Built an end-to-end multilingual agricultural intelligence platform recognized in the Top 10 of the Meta & The/Nudge India AI Challenge.',
    bullets: [
      'Integrated ResNet50 soil classification (94.34%), CNN plant disease detection (99.44%), and N-BEATS price prediction (92.48%).',
      'Engineered hybrid RAG advisory pipelines with Ollama LLM and voice interaction.',
    ],
    links: [
      { label: 'TheNudge Repo', url: 'https://github.com/CodeCraftsmanRaj/TheNudge' },
      { label: 'Demo Video', url: 'https://www.youtube.com/watch?v=fjNl10d3sgE' },
      { label: 'Finale recap on LinkedIn', url: 'https://www.linkedin.com/feed/update/urn%3Ali%3Aactivity%3A7360366718591844352/' },
    ],
  },
]

export interface ExtracurricularCard {
  title: string
  icon: string
  description: string
  highlight?: string
}

export const extracurricularCards: ExtracurricularCard[] = [
  {
    title: 'Karate',
    icon: 'sports_martial_arts',
    description: 'Competitive and organized karate participation.',
  },
  {
    title: 'Cricket',
    icon: 'sports_cricket',
    description: 'Institute and team-based cricket participation.',
  },
  {
    title: 'Football & Surfing',
    icon: 'sports_soccer',
    description: 'Team sport participation and an active outdoor pursuit beyond the screen.',
  },
]

export const socialLinks = [
  {
    label: 'GitHub Repository',
    protocol: 'git clone',
    target: 'github.com/CodeCraftsmanRaj',
    url: 'https://github.com/CodeCraftsmanRaj',
  },
  {
    label: 'Professional Network',
    protocol: 'open',
    target: 'linkedin.com/in/rajmathuria',
    url: 'https://www.linkedin.com/in/rajmathuria/',
  },
  {
    label: 'ORCID Research Profile',
    protocol: 'curl',
    target: 'orcid.org/0009-0007-7292-0817',
    url: 'https://orcid.org/0009-0007-7292-0817',
  },
  {
    label: 'Semantic Scholar',
    protocol: 'open',
    target: 'semanticscholar.org/author/2437549572',
    url: 'https://www.semanticscholar.org/author/2437549572',
  },
  {
    label: 'AWS Builder Center',
    protocol: 'open',
    target: 'builder.aws.com/@rajworks090905',
    url: 'https://builder.aws.com/community/@rajworks090905',
  },
  {
    label: 'Kaggle Profile',
    protocol: 'open',
    target: 'kaggle.com/rajmathuria',
    url: 'https://www.kaggle.com/rajmathuria',
  },
  {
    label: 'Direct Email',
    protocol: 'mailto',
    target: 'rajmathuria79@gmail.com',
    url: 'mailto:rajmathuria79@gmail.com',
  },
  {
    label: 'Phone / Direct Line',
    protocol: 'tel',
    target: '+91 8104882231',
    url: 'tel:+918104882231',
  },
  {
    label: 'YouTube Demos',
    protocol: 'open',
    target: 'youtube/@RajMathuria',
    url: 'https://www.youtube.com/channel/UCe_rdRG8fpOV7MP5I2B7gfA',
  },
]

export const education = [
  {
    institution: 'Sardar Patel Institute of Technology (SPIT), Mumbai',
    degree: 'B.Tech in Computer Engineering',
    detail: 'Minor in Banking Technology',
    period: 'Aug 2023 - Aug 2027',
    result: 'CGPA 8.09 / Minor CGPA 9.00',
  },
  {
    institution: 'Indian Institute of Technology Madras',
    degree: 'Bachelor of Science in Data Science and Applications',
    detail: 'Parallel undergraduate degree',
    period: 'Nov 2023 - Jan 2027',
    result: 'CGPA 8.67 / Project CGPA 10.00',
  },
]

export interface PublicationItem {
  venue: string
  title: string
  detail: string
  status: string
  link?: string
  linkLabel?: string
}

export const publications: PublicationItem[] = [
  {
    venue: 'Elsevier · Atmospheric Pollution Research',
    title: 'Deep-learning for urban air quality: Downscaling satellite nitrogen dioxide with ground observations over Delhi, India',
    detail: 'Vol. 17, Issue 8, Article 103070 (online May 2026 / print Aug 2026) · NASA Goddard + ISRO SAC · Authors: Bipasha Paul Shukla, Raj Kalpesh Mathuria, Krishna Thoria, Mehul R. Pandya, Pawan Gupta',
    status: 'Published · DOI 10.1016/j.apr.2026.103070',
    link: 'https://doi.org/10.1016/j.apr.2026.103070',
    linkLabel: 'doi.org/10.1016/j.apr.2026.103070',
  },
  {
    venue: 'IEEE · FMLDS 2026, Kobe, Japan',
    title: 'From Detection to Explanation: An Explainable System using Transformer Encoders and LightGBM for Intrusion Detection',
    detail: 'Paper ID FMLDS2026-163 · 23 Nov 2026 · Online Session W1B (Cyber Security) · Authors: Raj Mathuria, Meet Mehta, Krishna Thoria, Alifaraz Lakhani, Vishwas Shukla',
    status: 'Accepted · Listed in conference program',
    link: 'https://fmlds.org/2026/FMLDS2026-schedule.php',
    linkLabel: 'FMLDS 2026 Schedule',
  },
  {
    venue: 'Springer · Journal of the Indian Society of Remote Sensing',
    title: 'Evaluation of Spatial Interpolation Methods for OMI NO₂ Data over Delhi',
    detail: 'Authors: Nita H. Shah, Krishna Thoria, Raj Kalpesh Mathuria, Bipasha Paul Shukla · Ordinary Kriging achieved lowest NMAE (0.310) & NRMSE (0.404); Linear TIN top R (0.331)',
    status: 'Proofread · In Press',
  },
]

export const achievements = [
  'Smart India Hackathon 2024 Winner: Winner of problem statement SIH1683 (Team Apex 0110, NTRO)',
  'Amazon ML Challenge 2026: 59th on the public leaderboard (Team Amazites, macro F0.5 0.990285)',
  'AAS CanSat 2025: Team Spriha placed 10th globally at the preliminary design review',
  'ISRO / NRSC BAH Hackathon Finalist with RadarCast-Net',
  'Meta & The/Nudge AI Challenge Top 10 with KisanVerse',
  'Adobe University Hackathon 2026 Round 3 (Brand AI Readiness Audit)',
  'Code Red Hackathon second runner-up (Google Developer Student Club, SPIT)',
  'Full-time return offer from Barclays & full-time offer from Systems Plus',
  'Research published in Atmospheric Pollution Research, with additional papers accepted by FMLDS and in press at Springer',
  'Open-source PR merged in ShisatoYano/AutonomousVehicleControlBeginnersGuide#476',
]

export const beyondTheCode = [
  { title: 'Karate', icon: 'sports_martial_arts', description: 'Competitive and organized karate participation.' },
  { title: 'Cricket', icon: 'sports_cricket', description: 'Institute and team-based cricket participation.' },
  { title: 'Football', icon: 'sports_soccer', description: 'Team sport and competitive football involvement.' },
  { title: 'Surfing', icon: 'surfing', description: 'An active outdoor pursuit beyond the screen.' },
]
