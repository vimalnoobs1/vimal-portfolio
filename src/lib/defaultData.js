// Default fallback content used only when Supabase env vars are not yet connected
// or before initial database rows are populated. Strictly aligned with Vimal R's brand rules.

export const DEFAULT_PROFILE = {
  full_name: 'Vimal R',
  headline: 'Self-Learned Offensive Security Engineer | Founder & CEO — EV Cyber Academy Private Limited',
  role_primary: 'Self-Learned Offensive Security Engineer',
  role_secondary: 'Founder & CEO — EV Cyber Academy Private Limited',
  tagline: 'From Education to Entrepreneurship. Self-learned. Practice-driven. Building through work.',
  short_bio:
    'I am Vimal R — a self-learned offensive security engineer and the Founder & CEO of EV Cyber Academy Private Limited. I focus on practical application security, building realistic hands-on environments, and turning self-driven technical depth into impactful cybersecurity education.',
  full_bio:
    'My path did not follow a conventional blueprint. Through independent exploration, hands-on experimentation, and building real applications and training environments from scratch, I progressed from self-directed education to founding EV Cyber Academy Private Limited. My technical work centers on offensive security concepts, web and application security testing, and creating practical labs that prioritize doing over memorizing.',
  photo_url: '',
  location: 'India',
  email_public: '',
  resume_url: ''
};

export const DEFAULT_FOUNDER_SECTIONS = [
  {
    id: 'fs-1',
    slug: 'about-overview',
    section_type: 'overview',
    title: 'Practice-Driven Builder & Founder',
    subtitle: 'Bridging self-learned technical execution with entrepreneurship',
    content:
      'I believe real understanding in cybersecurity is forged by building, breaking, analyzing, and rebuilding. Whether developing an application like Cattel Application, engineering a banking-style training environment like Operation EV Bank, or authoring 50+ offensive security labs, my focus has remained consistent: tangible execution over theory alone.',
    step_label: '01',
    sort_order: 1,
    is_published: true
  },
  {
    id: 'fs-2',
    slug: 'journey-education',
    section_type: 'journey',
    title: 'Self-Directed Education',
    subtitle: 'Learning fundamentals directly through practice',
    content:
      'I started by exploring networking fundamentals, web technologies, and offensive security concepts independently. Instead of collecting passive courses, I built my own testing scenarios, dissected request-response flows, studied vulnerabilities hands-on, and documented how real-world systems behave.',
    step_label: 'Phase 1',
    sort_order: 2,
    is_published: true
  },
  {
    id: 'fs-3',
    slug: 'journey-building',
    section_type: 'journey',
    title: 'Building Through Work',
    subtitle: 'From first application to security training environments',
    content:
      'Applying technical curiosity to real software led to Cattel Application — my first application development project. From there, I combined development and offensive security by creating Operation EV Bank, a practical banking-style cybersecurity training and application security testing environment, alongside 50+ offensive security labs.',
    step_label: 'Phase 2',
    sort_order: 3,
    is_published: true
  },
  {
    id: 'fs-4',
    slug: 'journey-entrepreneurship',
    section_type: 'journey',
    title: 'From Education to Entrepreneurship',
    subtitle: 'Founding EV Cyber Academy Private Limited',
    content:
      'Seeing the gap between conventional classroom theory and hands-on readiness inspired the founding of EV Cyber Academy Private Limited. Today, as Founder & CEO, I work on building an ecosystem centered on practical exposure, realistic environments, and meaningful value-added cybersecurity learning.',
    step_label: 'Phase 3',
    sort_order: 4,
    is_published: true
  }
];

export const DEFAULT_EDUCATION = [
  {
    id: 'edu-1',
    institution: 'Independent Self-Learning & Formal Education',
    degree: 'Self-Learned Offensive Security & Application Development',
    field_of_study: 'Computer Science & Offensive Security',
    period: '',
    description:
      'Built core technical depth through self-directed study, lab engineering, software development, and practical application security testing. Update this entry anytime from the Admin CMS.',
    location: 'India',
    sort_order: 1,
    is_published: true
  }
];

export const DEFAULT_COMPANY = {
  name: 'EV Cyber Academy Private Limited',
  short_name: 'EV Cyber Academy',
  positioning: 'Practical Cybersecurity Education Ecosystem',
  summary:
    'EV Cyber Academy Private Limited is founded to close the gap between textbook security concepts and real-world offensive security capability. We focus on hands-on environments, structured practice, and engineering-first exposure.',
  vision:
    'To build a cybersecurity education ecosystem that goes beyond conventional learning by delivering practical exposure, hands-on environments and meaningful value-added experiences.',
  mission:
    'Empower learners to develop genuine technical confidence through realistic practice environments, project-driven execution, and modern offensive security thinking.',
  initiatives: [
    {
      title: 'Hands-On Lab Environments',
      description:
        'Practical, scenario-based offensive security labs designed for real skill building rather than passive memorization.'
    },
    {
      title: 'Application Security Testing Sandboxes',
      description:
        'Realistic environments like Operation EV Bank built to teach web and application security testing safely.'
    },
    {
      title: 'Practical Exposure Programs',
      description:
        'Value-added learning experiences that bridge the gap between foundational theory and applied engineering.'
    }
  ],
  website_url: '',
  logo_url: ''
};

export const DEFAULT_TECHNICAL_SECTIONS = [
  {
    id: 'ts-1',
    slug: 'technical-overview',
    title: 'Offensive Security Engineering',
    subtitle: 'Minimal. Practical. Built from first principles.',
    content:
      'My technical focus lies in offensive security concepts, web and application security testing, and vulnerability analysis. I prefer working directly with protocols, HTTP traffic, network behavior, and custom-built testing environments to understand how systems fail and how they behave under adversarial pressure.',
    sort_order: 1,
    is_published: true
  }
];

export const DEFAULT_SKILLS = [
  {
    id: 'sk-1',
    name: 'ARP Concepts',
    category: 'Network Security',
    proficiency: 'Core',
    description:
      'Understanding Address Resolution Protocol mechanics, ARP caches, broadcast resolution, and LAN communication behavior.',
    sort_order: 1,
    is_published: true
  },
  {
    id: 'sk-2',
    name: 'ARP Spoofing',
    category: 'Network Security',
    proficiency: 'Practical',
    description:
      'Controlled lab-based analysis of ARP poisoning, traffic interception paths, and man-in-the-middle dynamics.',
    sort_order: 2,
    is_published: true
  },
  {
    id: 'sk-3',
    name: 'Application Security Testing',
    category: 'Offensive Security',
    proficiency: 'Core',
    description:
      'Hands-on testing of web applications, authentication flows, business logic, and API endpoints.',
    sort_order: 3,
    is_published: true
  },
  {
    id: 'sk-4',
    name: 'Web Security',
    category: 'Offensive Security',
    proficiency: 'Core',
    description:
      'Analyzing HTTP requests/responses, sessions, input handling, and client-server trust boundaries.',
    sort_order: 4,
    is_published: true
  },
  {
    id: 'sk-5',
    name: 'Vulnerability Analysis',
    category: 'Offensive Security',
    proficiency: 'Practical',
    description:
      'Identifying, validating, reproducing, and documenting security weaknesses in controlled environments.',
    sort_order: 5,
    is_published: true
  }
];

export const DEFAULT_TOOLS = [
  {
    id: 'tl-1',
    name: 'Burp Suite',
    category: 'Web Application Testing',
    description: 'HTTP interception proxy, request manipulation, and web application security testing workflow.',
    official_url: 'https://portswigger.net/burp',
    sort_order: 1,
    is_published: true
  },
  {
    id: 'tl-2',
    name: 'Nmap',
    category: 'Network Discovery',
    description: 'Host discovery, port scanning, and service/version enumeration in authorized environments.',
    official_url: 'https://nmap.org',
    sort_order: 2,
    is_published: true
  },
  {
    id: 'tl-3',
    name: 'Wireshark',
    category: 'Packet Analysis',
    description: 'Deep packet inspection and protocol-level analysis including ARP, TCP, DNS, and HTTP traffic.',
    official_url: 'https://www.wireshark.org',
    sort_order: 3,
    is_published: true
  },
  {
    id: 'tl-4',
    name: 'Netcat',
    category: 'Networking Utility',
    description: 'Raw TCP/UDP connectivity, listener testing, and lightweight network debugging.',
    official_url: 'https://nmap.org/ncat/',
    sort_order: 4,
    is_published: true
  },
  {
    id: 'tl-5',
    name: 'cURL',
    category: 'HTTP Client',
    description: 'Command-line request crafting, header inspection, and API behavior verification.',
    official_url: 'https://curl.se',
    sort_order: 5,
    is_published: true
  },
  {
    id: 'tl-6',
    name: 'Metasploit',
    category: 'Exploitation Framework',
    description: 'Controlled vulnerability validation and security assessment workflow in lab environments.',
    official_url: 'https://www.metasploit.com',
    sort_order: 6,
    is_published: true
  },
  {
    id: 'tl-7',
    name: 'Kali Linux',
    category: 'Security Environment',
    description: 'Primary Linux environment configured for offensive security labs and testing exercises.',
    official_url: 'https://www.kali.org',
    sort_order: 7,
    is_published: true
  }
];

export const DEFAULT_PROJECTS = [
  {
    id: 'pr-1',
    slug: 'cattel-application',
    title: 'Cattel Application',
    short_summary:
      'First application development project — marking the transition from learning concepts to building complete software.',
    overview:
      'Cattel Application is my first end-to-end application development project. It represents an important milestone in my journey of building through work—taking an idea from concept into a functioning application.',
    development_details:
      'Focused on practical application structure, user workflows, and learning full-lifecycle software engineering by hands-on execution. Screenshots and technical details can be expanded directly from the Admin CMS.',
    category: 'Application Development',
    status: 'Completed',
    technologies: ['Application Architecture', 'Frontend Development', 'Backend Logic', 'Database Integration'],
    highlights: [
      'First complete application development project',
      'Built through self-directed hands-on execution',
      'Foundation for subsequent security-focused engineering builds'
    ],
    image_url: '',
    gallery_urls: [],
    repo_url: '',
    live_url: '',
    is_featured: true,
    sort_order: 1,
    is_published: true
  },
  {
    id: 'pr-2',
    slug: 'operation-ev-bank',
    title: 'Operation EV Bank',
    short_summary: 'Practical banking-style cybersecurity training and application security testing environment.',
    overview:
      'Operation EV Bank is a realistic, banking-style cybersecurity training environment built for hands-on application security testing. Designed to mirror real-world financial web workflows, it enables learners to practice identifying, analyzing, and understanding vulnerabilities safely inside a controlled sandbox.',
    development_details:
      'Engineered around realistic multi-flow banking interactions to move beyond isolated, synthetic puzzles. Serves as a practical platform for testing web security fundamentals, request manipulation, and vulnerability analysis workflows.',
    category: 'Offensive Security Environment',
    status: 'Active',
    technologies: ['Web Application Security', 'Testing Sandbox', 'HTTP Flow Analysis', 'Lab Environment'],
    highlights: [
      'Banking-style practical cybersecurity training platform',
      'Built specifically for safe application security testing',
      'Aligns with EV Cyber Academy hands-on learning vision'
    ],
    image_url: '',
    gallery_urls: [],
    repo_url: '',
    live_url: '',
    is_featured: true,
    sort_order: 2,
    is_published: true
  }
];

export const DEFAULT_LAB_STATS = {
  metric_key: 'offensive_labs',
  count_label: '50+',
  title: 'Offensive Security Labs Created',
  short_description:
    'Hands-on offensive security labs built for practical exposure across networking concepts, web security, and application security testing.',
  details:
    'Rather than listing isolated lab cards, this counter tracks the cumulative body of practical offensive security labs designed and built to support real-world learning by doing.',
  focus_areas: [
    'Web & Application Security',
    'Network & ARP Concepts',
    'Traffic & Protocol Analysis',
    'Vulnerability Analysis'
  ]
};

export const DEFAULT_RESEARCH_POSTS = [
  {
    id: 'rs-1',
    slug: 'college-students-images-exposure-finding',
    metric_label: '800+',
    title: "College Students' Images Breach / Exposure Finding",
    summary:
      'Documented a security vulnerability involving the exposure/breach of 800+ college student images during independent security research.',
    content:
      'This public entry records only the high-level impact metric and summary of the finding. No leaked student images, personal student data, portal credentials, or downloadable datasets are stored or shared on this platform.',
    category: 'Security Research',
    tags: ['Independent Research', 'Exposure Finding', 'Data Security'],
    reference_url: '',
    is_approved: true,
    is_published: true
  }
];

export const DEFAULT_SOCIAL_LINKS = [];

export const DEFAULT_SITE_SETTINGS = {
  setting_key: 'global',
  site_title: 'Vimal R',
  seo_title: 'Vimal R — Self-Learned Offensive Security Engineer | Founder & CEO, EV Cyber Academy',
  seo_description: 'From Education to Entrepreneurship. Self-learned. Practice-driven. Building through work.',
  seo_keywords:
    'Vimal R, Offensive Security Engineer, EV Cyber Academy, Application Security Testing, Operation EV Bank, Cattel Application',
  og_image_url: '',
  logo_url: '',
  logo_text: 'Vimal R',
  footer_text: '© Vimal R · Founder & CEO, EV Cyber Academy Private Limited',
  footer_note: 'Self-learned. Practice-driven. Building through work.',
  show_blog_nav: false,
  show_resume_nav: false,
  navigation_links: [],
  active_template_id: 'obsidian-crimson',
  template_config: {}
};
