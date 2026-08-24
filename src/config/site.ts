// Start here when personalizing the portfolio. This is the single source of truth
// for identity, navigation, social links, biography, and skills.
export const siteConfig = {
  // Change this after moving the portfolio to a different production domain.
  siteUrl: 'https://your-name-game-data-portfolio.mhusenhawafi.chatgpt.site',
  name: 'Your Name',
  title: 'Game Developer & Data Science Enthusiast',
  introduction:
    'I build expressive games, dependable gameplay systems, and data-driven tools that turn complex ideas into clear experiences.',
  email: 'hello@example.com',
  githubUrl: 'https://github.com/',
  linkedInUrl: 'https://www.linkedin.com/',
  resumeUrl: '/resume/resume.pdf',
  profileImage: '',
  profileImageAlt: 'Portrait of Your Name',
  biography:
    'I am a developer who enjoys working where technical problem-solving meets thoughtful design. My work spans gameplay programming, intelligent systems, data analysis, and visual storytelling.',
  education: [
    {
      qualification: 'Your Degree or Program',
      school: 'Your School or University',
      period: '20XX–20XX',
    },
  ],
  interests: [
    'Gameplay architecture',
    'Artificial intelligence',
    'Machine learning',
    'Data visualization',
  ],
  skills: {
    'Game Development': [
      'Unity',
      'C#',
      'Gameplay Programming',
      'AI Programming',
      'Shader Graph',
    ],
    'Data Science': [
      'Python',
      'Pandas',
      'Scikit-learn',
      'SQL',
      'Data Visualization',
    ],
    Tools: ['Git', 'GitHub', 'VS Code', 'Blender', 'Jupyter Notebook'],
  },
} as const;

export const categoryConfig = {
  'game-development': {
    label: 'Game Development',
    href: '/game-development',
    description:
      'Games, gameplay systems, artificial intelligence, tools, shaders, and experiments I have built.',
  },
  'data-science': {
    label: 'Data Science',
    href: '/data-science',
    description:
      'Machine learning, data analysis, visualization, and data-driven projects.',
  },
} as const;

export type ProjectCategory = keyof typeof categoryConfig;
