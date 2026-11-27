// Start here when personalizing the portfolio. This is the single source of truth
// for identity, navigation, social links, biography, and skills.
export const siteConfig = {
  // Change this after moving the portfolio to a different production domain.
  siteUrl: 'https://your-name-game-data-portfolio.mhusenhawafi.chatgpt.site',
  name: 'KHAMID SURYA PRAMONO',
  introduction:
    'I’m a game developer and tech enthusiast passionate about building games and crafting engaging gameplay experiences. I enjoy learning new technologies, exploring innovative ideas, and staying up to date with the latest trends in software and game development.',
  email: 'khamidpramono27@gmail.com',
  githubUrl: 'https://github.com/KhamidPramono',
  linkedInUrl: 'https://www.linkedin.com/in/khamid-surya-pramono-7b8232145/',
  resumeUrl: '/resume/Resume_Khamid.pdf',
  profileImage: '/images/profile/protrait.jpeg',
  profileImageAlt: 'portrait',
  biography:
    "Hi, I'm Khamid. I'm a game developer and tech enthusiast who loves bringing ideas to life through code. Whether I'm building gameplay mechanics, developing web applications, or experimenting with new technologies, I enjoy the process of learning and creating. I'm always curious about the latest trends in technology and constantly looking for opportunities to improve my skills and build meaningful projects.",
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
  ],
  skills: {
    'Game Development': [
      'Unity',
      'C#',
      'Gameplay Programming',
      'AI Programming',
      'Shader Graph',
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
} as const;

export type ProjectCategory = keyof typeof categoryConfig;
