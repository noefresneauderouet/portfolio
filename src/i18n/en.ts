import type { Dict } from './fr';

export const en: Dict = {
  meta: {
    title: 'Noé Fresneau Derouet — Full-stack web developer',
    description:
      'Junior full-stack web developer based in Angers, France, on a work-study contract at Andegave Communication. WordPress, PHP, React, Next.js, TypeScript.',
    langLabel: 'FR',
    langTitle: 'Passer en français',
  },
  nav: {
    about: 'About',
    skills: 'Skills',
    projects: 'Work',
    path: 'Journey',
    contact: 'Contact',
    cv: 'Resume',
    menu: 'Menu',
  },
  hero: {
    badge: 'Work-study at Andegave Communication',
    role: 'Full-stack web developer',
    tagline:
      'Junior, self-driven and curious. I like learning, solving real problems and shipping interfaces that hold up.',
    ctaPrimary: 'View my work',
    ctaSecondary: 'Get in touch',
    scroll: 'Scroll',
    locationLabel: 'Based in',
    location: 'Angers, France',
  },
  about: {
    eyebrow: 'About',
    title: 'A bit more than code',
    p1: 'I work independently and I learn fast. What drives me is solving concrete problems and building things — going from a fuzzy need to an application that actually works.',
    p2: "I'm in the third year of a bachelor at MyDigitalSchool, working towards the Application Designer & Developer qualification. Since September 2026 I've been an apprentice at Andegave Communication, an agency in Angers, where I build WordPress websites for its clients: custom themes and PHP plugins. Before that, I took the Web & Mobile Developer diploma at cefii, shipped a full association website as a freelancer and built a messaging PWA during an internship.",
    p3: "Away from the keyboard: football in a club since I was a kid, and Rocket League (GC3). Same thing appeals to me in both — keep improving until it gets clean.",
    factsTitle: 'At a glance',
    facts: [
      { label: 'Location', value: 'Angers, France' },
      { label: 'Mobility', value: "Driver's licence" },
      { label: 'Work-study', value: 'Andegave Communication' },
      { label: 'Languages', value: 'French · English' },
    ],
    softTitle: 'Soft skills',
    soft: ['Autonomy', 'Fast learner', 'Teamwork', 'Problem solving'],
    photoAlt: 'Portrait of Noé Fresneau Derouet',
  },
  skills: {
    eyebrow: 'Skills',
    title: 'My toolbox',
    subtitle: 'The tech I use day to day, at work, on projects and in training.',
    groups: {
      frontend: { title: 'Front-end', hint: 'Interfaces, animation, accessibility' },
      backend: { title: 'Back-end', hint: 'APIs, CMS, databases, authentication' },
      tools: { title: 'Tools', hint: 'Versioning, design, project management' },
      other: { title: 'Other', hint: 'Mobile, real-time, deployment' },
    },
    languagesTitle: 'Languages',
    languages: [
      { name: 'French', level: 5, note: 'Native' },
      { name: 'English', level: 4, note: 'Professional' },
    ],
  },
  projects: {
    eyebrow: 'Work',
    title: 'What I have built',
    subtitle: 'A selection of professional, freelance, personal and training projects.',
    featured: 'Featured',
    stackLabel: 'Stack',
    items: {
      andegave: {
        title: 'Custom WordPress websites',
        context: 'Work-study · Andegave Communication',
        summary:
          "Building the agency's client websites on WordPress, from the theme to custom features.",
        details: [
          'Custom WordPress themes, built for each client.',
          'Bespoke PHP plugins to add the features clients need.',
          "Teamwork on websites for many of the agency's clients, including the Château and zoo of La Bourbansais and the ZooParc de Trégomeur.",
        ],
      },
      ateliersangevins: {
        title: 'Ateliers Angevins',
        context: 'Freelance',
        summary: 'Full redesign and modernisation of the Ateliers Angevins association website.',
        details: [
          'Admin area to write articles in Markdown and publish events.',
          'Neon (Postgres) database managed with Prisma, images stored on Cloudinary.',
          'Hosting and continuous deployment on Netlify.',
        ],
      },
      epheria: {
        title: 'Epheria — messaging PWA',
        context: 'Internship · 2 months',
        summary: 'Internal messaging PWA connected to the company website.',
        details: [
          'Channel system (groups), private messages and real-time push notifications.',
          'WebSocket, webhooks and a service worker for offline support and notifications.',
          'Back-end connected through SSO: JWT, API key and VAPID keys.',
          'Alongside: improvements to the existing website (React, Next.js, Tailwind, TypeScript).',
        ],
      },
      geoquizz: {
        title: 'GeoQuizz — geography quiz',
        context: 'Personal project',
        summary:
          'Online geography game: find flags, capitals, countries and regions, solo or with friends.',
        details: [
          '196 countries by zone, which can be mixed (Africa + Europe…), plus the regions of the United States, France, Spain and China. Answers in French or English, forgiving of typos.',
          'Installable PWA that works offline (service worker), static Next.js export on Vercel, covered by 200+ unit tests.',
          'Supabase accounts (e-mail or Google), profile photos and an online leaderboard timed by the server to prevent cheating.',
          'Real-time multiplayer rooms: join by code or link, public rooms and random matchmaking.',
        ],
      },
      'gestion-projet': {
        title: 'Project management platform',
        context: 'Training project · solo',
        summary: 'Collaborative app to create and run projects with tasks and discussions.',
        details: [
          'Front-end and back-end built entirely on my own, MVC architecture.',
          'Full CRUD on projects and tasks, discussion space per project.',
          'Database designed with Looping (conceptual, logical and physical models), tracked on Trello.',
        ],
      },
      'escape-game': {
        title: 'Escape game back-office',
        context: 'Training project',
        summary: 'Complete administration tool for an escape game business.',
        details: [
          'CRUD on puzzles, hints and bookings.',
          'Automatic confirmation e-mails sent to customers.',
          'Responsive Bootstrap interface, MySQL database.',
        ],
      },
    },
  },
  path: {
    eyebrow: 'Journey',
    title: 'Education & experience',
    educationTitle: 'Education',
    experienceTitle: 'Professional experience',
    sideTitle: 'Other experience',
    sideSubtitle: 'Jobs that taught me rigour, pace and how to deal with customers.',
    items: {
      mds: {
        title: 'Bachelor, year 3 · Application Designer & Developer (Bac+3)',
        org: 'MyDigitalSchool',
        text: "Third year of the bachelor as an apprentice at Andegave Communication, leading to the French Application Designer & Developer qualification (Concepteur Développeur d'Applications).",
      },
      cefii: {
        title: 'Web & Mobile Developer diploma',
        org: 'cefii training centre',
        text: 'Full-stack training: PHP, JavaScript, MySQL, HTML/CSS, MVC architecture, database design.',
      },
      univ: {
        title: 'Mathematics / Computer Science, 1st year',
        org: 'University of Angers — Faculty of Science',
        text: 'Foundations in algorithms, mathematics and programming.',
      },
      andegave: {
        title: 'WordPress web developer — Work-study',
        org: 'Andegave Communication · since September 2026',
        text: "Custom WordPress themes and PHP plugins for the agency's client websites, including La Bourbansais and the ZooParc de Trégomeur.",
      },
      freelance: {
        title: 'Website creation — Freelance',
        org: 'Ateliers Angevins',
        text: 'Redesign of the association website with an admin area (Markdown articles, events). React, Next.js, Tailwind, Prisma, Neon, Cloudinary, Netlify.',
      },
      epheria: {
        title: 'Web developer internship',
        org: 'Epheria · 2 months',
        text: 'Built a messaging PWA (channels, private messages, push notifications) and improved the company website.',
      },
      centrakor: {
        title: 'Sales assistant — seasonal aisle',
        org: 'Centrakor · weekends',
        text: 'Customer relations and sales.',
      },
      station: {
        title: 'General assistant',
        org: 'Portes d’Angers service station · holidays',
        text: 'Front desk, checkout and day-to-day store management.',
      },
      toque: {
        title: 'Production operator',
        org: 'La Toque Angevine',
        text: 'Production line work, pace and quality control.',
      },
      mais: {
        title: 'Seasonal job',
        org: 'Maize detasseling',
        text: 'Outdoor teamwork over long working days.',
      },
    },
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Let’s work together',
    subtitle:
      "I'm currently on a work-study contract at Andegave Communication. A question, a project, an opportunity for what comes next: my inbox is open.",
    emailLabel: 'E-mail',
    phoneLabel: 'Phone',
    cta: 'Email me',
    cvCta: 'Download my resume',
    copy: 'Copy',
    copied: 'Copied!',
  },
  footer: {
    built: 'Designed and built by Noé Fresneau Derouet',
    stack: 'Astro · Tailwind CSS · Motion',
    top: 'Back to top',
  },
};
