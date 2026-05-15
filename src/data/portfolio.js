// Central export for all personal data — edit here only
export const personalInfo = {
  name: 'Mohit Dongray',
  role: 'Full Stack Developer',
  tagline: 'AI Enthusiast',
  location: 'Bhopal, India',
  email: 'mohitdongray23@gmail.com',
  linkedin: 'https://www.linkedin.com/in/mohit-dongray-067a25380/',
  github: 'https://github.com/mohitdongrayy',
  bio: "Final-year Diploma student passionate about full-stack development, AI platforms, and building real-world applications.",
  longBio: `I'm a final-year Diploma in Computer Science Engineering student from Bhopal, India, deeply passionate about building impactful digital products. My journey in tech revolves around crafting seamless full-stack web applications and exploring the frontier of AI-driven platforms.

I specialize in the MERN stack — React on the front, Node.js + Express on the back, and MongoDB for data. I've channeled this expertise into real-world projects like a multi-modal AI generation platform and a weather-based disaster detection system built during a hackathon.

I believe great software is a blend of clean code, thoughtful UX, and a relentless drive to solve real problems. I'm actively seeking opportunities where I can contribute, learn fast, and grow alongside a talented team.`,
};

export const skills = {
  Frontend: [
    { name: 'HTML5', level: 90 },
    { name: 'CSS3', level: 85 },
    { name: 'JavaScript', level: 88 },
    { name: 'React.js', level: 85 },
  ],
  Backend: [
    { name: 'Node.js', level: 80 },
    { name: 'Express.js', level: 78 },
  ],
  Database: [
    { name: 'MongoDB', level: 75 },
    { name: 'SQL', level: 70 },
  ],
  Programming: [
    { name: 'Java', level: 72 },
    { name: 'JavaScript', level: 88 },
  ],
  Tools: [
    { name: 'Git', level: 82 },
    { name: 'GitHub', level: 84 },
    { name: 'VS Code', level: 90 },
  ],
};

export const projects = [
  {
    id: 1,
    title: 'DeepGenAI – Multi-Modal AI Platform',
    description:
      'A unified AI generation platform integrating multiple AI APIs for image, audio, and video creation. Built an intuitive interface that orchestrates multi-modal workflows, enabling users to generate diverse AI content from a single dashboard with optimized API pipelines.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'FastAPI'],
    github: 'https://github.com/mohitdongray',
    demo: '#',
    featured: true,
    color: 'from-primary-600 to-accent-600',
  },
  {
    id: 2,
    title: 'Weather-Based Disaster Detection System',
    description:
      'An intelligent system that leverages real-time weather APIs and historical data analytics to predict potential natural disasters. Developed during a hackathon, it provides early-warning insights by correlating meteorological patterns with historical disaster events.',
    tech: ['JavaScript', 'Weather APIs', 'Data Processing', 'REST APIs', 'HTML/CSS'],
    github: 'https://github.com/mohitdongray',
    demo: '#',
    featured: false,
    color: 'from-emerald-600 to-teal-600',
  },
];

export const timeline = [
  {
    year: '2023',
    title: 'Started Diploma in CSE',
    description: 'Enrolled in Diploma in Computer Science Engineering — built a strong foundation in programming, data structures, and software development fundamentals.',
    icon: '🎓',
  },
  {
    year: '2024',
    title: 'Full-Stack Development Journey',
    description: 'Dived deep into the MERN stack. Built multiple personal projects exploring React.js, Node.js, Express, and MongoDB — turning concepts into working applications.',
    icon: '💻',
  },
  {
    year: '2025',
    title: 'Hackathon Participation',
    description: 'Participated in a competitive hackathon and built a Weather-Based Disaster Detection System — applying real-time API integration and data-driven prediction under time pressure.',
    icon: '🏆',
  },
  {
    year: '2026',
    title: 'AI Platform Development',
    description: 'Developed DeepGenAI, a multi-modal AI generation platform integrating image, audio, and video AI APIs. Gained hands-on experience with AI orchestration and production-grade architecture.',
    icon: '🤖',
  },
  {
    year: '2025-2026',
    title: 'Final Year & Open to Opportunities',
    description: 'Completing final year with a portfolio of real-world projects. Actively seeking full-stack developer or software engineering roles to launch a professional career.',
    icon: '🚀',
  },
];
