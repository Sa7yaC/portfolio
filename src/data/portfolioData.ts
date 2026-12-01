import { PortfolioData } from '../types/portfolio';

export const portfolioData: PortfolioData = {
  profile: {
    name: 'Satya Prakash',
    headline: 'Software Engineer',
    bio: 'trying to build some cools stuffs, developer with a taste for design',
    avatar: '/profile.jpg',
    status: {
      available: true,
      text: 'Open to work',
    },
    email: 'satya.clg22@gmail.com',
    location: 'Delhi NCR, India',
    socials: [
      {
        name: 'GitHub',
        url: 'https://github.com/Sa7yaC',
        icon: 'github',
        ariaLabel: 'GitHub profile',
      },
      {
        name: 'LinkedIn',
        url: 'https://www.linkedin.com/in/satyaprakash26/',
        icon: 'linkedin',
        ariaLabel: 'LinkedIn profile',
      },
      {
        name: 'X',
        url: 'https://x.com/sa7yaaa',
        icon: 'x',
        ariaLabel: 'Twitter/X profile',
      },
      {
        name: 'Email',
        url: 'mailto:satya.clg22@gmail.com',
        icon: 'mail',
        ariaLabel: 'Send email',
      },
    ],
  },

  techStack: [
    { name: 'TypeScript', category: 'frontend' },
    { name: 'React', category: 'frontend' },
    { name: 'Nextjs', category: 'frontend' },
    { name: 'JavaScript', category: 'frontend' },
    { name: 'Python', category: 'backend' },
    { name: 'Nodejs', category: 'backend' },
    { name: 'PostgreSQL', category: 'database' },
    { name: 'MongoDB', category: 'database' },
    { name: 'Redis', category: 'database' },
    { name: 'Docker', category: 'devops' },
    { name: 'Git', category: 'version ctrl' },
    { name: 'GitHub', category: 'version ctrl' },
    { name: 'AWS', category: 'devops' },
    { name: 'Figma', category: 'design' },
  ],

  experience: [
    {
      id: 'exp-1',
      company: 'Sharext',
      logo: '/experience-logo.png',
      position: 'Founding Engineer',
      startDate: 'Sept, 2026',
      endDate: 'Present',
      location: 'India / Remote',
      description: [
        'Building an AI-powered event photo-sharing platform that matches attendees to their photos with facial recognition.',
      ],
      skills: ['React', 'Python', 'FastAPI', 'PostgreSQL', 'Computer Vision', 'Docker', 'AWS'],
      link: 'https://sharext.pics',
    },
  ],

  projects: [
    {
      id: 'project-1',
      title: 'Sharext',
      description: 'Event photos found from a single selfie, using face embeddings.',
      image: '/projects/sharext.jpg',
      tags: ['React', 'Python', 'FastAPI', 'PostgreSQL', 'pgvector', 'AWS'],
      liveUrl: 'https://sharext.pics',
      githubUrl: 'https://github.com/Sa7yaC',
      featured: true,
    },
    {
      id: 'project-2',
      title: 'EmojiCharades',
      description: 'Real-time multiplayer game: guess movie titles from emoji.',
      image: '/projects/emojicharades.jpg',
      tags: ['React', 'Node.js', 'Socket.io', 'PostgreSQL', 'Redis'],
      liveUrl: 'https://emojicharades.fun',
      githubUrl: 'https://github.com/Sa7yaC',
      featured: true,
    },
    {
      id: 'project-3',
      title: 'Webhook Replay Engine',
      description: 'Capture, inspect, and replay webhooks for debugging.',
      image: '/projects/nexus-dev.svg',
      tags: ['Node.js', 'Express.js', 'PostgreSQL', 'Prisma', 'Docker'],
      liveUrl: 'https://github.com/Sa7yaC/Webhook-Replay-Engine',
      githubUrl: 'https://github.com/Sa7yaC/Webhook-Replay-Engine',
      featured: true,
    },
    {
      id: 'project-4',
      title: 'BeMyVision',
      description: 'Visual assistant with object detection and image captioning.',
      image: '/projects/chronicle.svg',
      tags: ['Python', 'YOLOv8', 'BLIP', 'Gemini API', 'FastAPI'],
      liveUrl: 'https://github.com/Sa7yaC',
      githubUrl: 'https://github.com/Sa7yaC',
      featured: false,
    },
  ],

  education: [
    {
      id: 'edu-1',
      institution: 'Vellore Institute of Technology, Bhopal',
      badge: '/college-logo.jpg',
      course: 'Bachelor of Technology in Computer Science and Engineering',
      startDate: '2022',
      endDate: '2026',
      score: '8.55 / 10.0',
      scoreLabel: 'CGPA',
    },
  ],

  hobbies: [
    'Speed Cubing',
    'Touch Typing (PR - 166 WPM)',
    'Chess (Rating - 633)',
  ],
};
