export type SkillCategory = 'AI & Automation' | 'Frontend' | 'Backend & Data';

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  discipline: string;
  description: string;
  iconKey:
    | 'workflow'
    | 'nodes'
    | 'bot'
    | 'plug'
    | 'react'
    | 'nextjs'
    | 'tailwind'
    | 'django'
    | 'api'
    | 'database'
    | 'sparkles';
}

export interface VideoEntry {
  id: string;
  title: string;
  youtubeUrl: string;
  videoId: string;
  category?: string;
  thumbnailUrl?: string;
  note?: string;
  source?: 'manual' | 'sheet';
}

export interface IntegrationItem {
  name: string;
  category: string;
  verified: boolean;
}

export interface SocialLinkSlot {
  id: string;
  label: string;
  placeholder: string;
  href: string | null;
}

/**
 * Single source of truth for portfolio copy and real owner assets.
 * No fabricated personal details, metrics, testimonials, or unverified integrations.
 */
export const PORTFOLIO_CONFIG = {
  owner: {
    displayName: 'Jonayed Nasir',
    firstName: 'Jonayed',
    lastName: 'Nasir',
    monogram: 'JN',
    roleTitle: 'AI Automation Specialist & Full Stack Developer',
    shortTagline: 'Designing intelligent systems and modern web products.',
    portraitUrl: '/assets/aistudio/jonayed-nasir_3ea91128.jpeg' as string | null,
    locationPlaceholder: 'Sadarpur, Faridpur, Dhaka',
    emailPlaceholder: 'Add your email address',
    email: 'support@newsmartagent.com' as string | null,
    availabilityNote: 'Open for AI automation builds, full-stack product work, and SaaS collaborations.',
  },
  about: {
    heading: 'Building Practical AI Systems & Reliable Web Software',
    summary:
      'I am Jonayed Nasir, an AI Automation Specialist and Full Stack Developer focused on connecting large language models, workflow orchestration, and scalable web applications into tools that simplify real business operations.',
    secondary:
      'My work sits at the intersection of smart customer support, clean API architecture, and responsive product interfaces. Alongside engineering work, I am the creator of New Smart Agent.',
    pillars: [
      {
        index: '01',
        title: 'AI Automation & Agents',
        detail: 'Designing n8n workflows, LLM-powered agents, and API-driven automations tailored to concrete business processes.',
      },
      {
        index: '02',
        title: 'Full Stack Engineering',
        detail: 'Building maintainable frontends in React, Next.js, and Tailwind CSS backed by Django, DRF, and PostgreSQL.',
      },
      {
        index: '03',
        title: 'SaaS Product Execution',
        detail: 'Taking ideas from architecture to deployed software, exemplified by my flagship product, New Smart Agent.',
      },
    ],
  },
  featuredProduct: {
    name: 'New Smart Agent',
    url: 'https://newsmartagent.com',
    domainLabel: 'newsmartagent.com',
    category: 'Featured SaaS Product',
    logoUrl: '/assets/aistudio/New_Smart_Agent_f7b7ca5b.jpeg' as string | null,
    coverUrl: '/assets/aistudio/Cover_NSA_c95de26d.jpg' as string | null,
    tagline: 'AI-powered business automation and smart customer support.',
    coverStatement: 'Automate conversations. Capture leads. Grow faster.',
    introduction:
      'New Smart Agent is my flagship SaaS product focused on automating customer conversations, capturing leads, and streamlining business support operations with AI. Rather than treating support as a disconnected inbox, it combines intelligent response handling with structured automation workflows.',
    problemsSolved: [
      {
        index: '01',
        title: 'Repetitive Manual Support',
        description: 'Handles recurring customer inquiries consistently so teams are not stuck rewriting the same answers.',
      },
      {
        index: '02',
        title: 'Delayed First Responses',
        description: 'Provides immediate AI-assisted engagement around the clock without requiring constant manual triage.',
      },
      {
        index: '03',
        title: 'Fragmented Automation Flows',
        description: 'Connects conversational understanding directly with automated downstream actions and routing.',
      },
    ],
    capabilities: [
      {
        id: 'support',
        label: 'AI Customer Support',
        title: 'Consistent, Context-Aware Customer Assistance',
        description:
          'Automates customer-facing conversations using modern AI models to understand intent, deliver accurate replies, and keep support quality consistent across interactions.',
        points: [
          'Intent-driven response generation for incoming customer inquiries',
          'Structured escalation pathways when human judgment is needed',
          'Designed to reduce manual triage across repetitive support requests',
        ],
      },
      {
        id: 'automation',
        label: 'Workflow Automation',
        title: 'Turning Conversations Into Actionable Workflows',
        description:
          'Moves beyond static chat widgets by connecting support interactions to structured automation logic, helping teams streamline follow-ups and operational handoffs.',
        points: [
          'Automated routing and task handling triggered from conversations',
          'API-friendly design aligned with modern automation ecosystems',
          'Configurable workflows that adapt as business operations evolve',
        ],
      },
      {
        id: 'platform',
        label: 'SaaS Architecture',
        title: 'Purpose-Built as a Dedicated Software Platform',
        description:
          'Engineered from the ground up as an independent SaaS product rather than a one-off script, bringing reliable backend architecture and a clean user experience together.',
        points: [
          'Dedicated web platform accessible at newsmartagent.com',
          'Built with scalable API and database architecture',
          'Focused on usability, clarity, and straightforward onboarding',
        ],
      },
    ],
    /**
     * Leave empty until specific platform integrations are explicitly verified and supplied.
     * Example entry: { name: 'WhatsApp', category: 'Messaging', verified: true }
     */
    verifiedIntegrations: [] as IntegrationItem[],
  },
  skills: [
    {
      id: 'ai-automation',
      name: 'AI Automation',
      category: 'AI & Automation',
      discipline: 'Systems & Workflows',
      description: 'End-to-end process automation combining LLMs with deterministic business logic.',
      iconKey: 'workflow',
    },
    {
      id: 'n8n',
      name: 'n8n',
      category: 'AI & Automation',
      discipline: 'Workflow Orchestration',
      description: 'Visual multi-step automation pipelines, webhooks, scheduling, and node orchestration.',
      iconKey: 'nodes',
    },
    {
      id: 'ai-agents',
      name: 'AI Agents',
      category: 'AI & Automation',
      discipline: 'Autonomous Reasoning',
      description: 'Tool-using agent architectures for customer support, routing, and operational tasks.',
      iconKey: 'bot',
    },
    {
      id: 'api-integrations',
      name: 'API Integrations',
      category: 'AI & Automation',
      discipline: 'Connected Services',
      description: 'Reliable REST integrations, webhooks, auth handling, and cross-platform data syncing.',
      iconKey: 'plug',
    },
    {
      id: 'openai-gemini',
      name: 'OpenAI & Gemini',
      category: 'AI & Automation',
      discipline: 'Foundation Models',
      description: 'Prompt engineering, structured outputs, tool calling, and production model orchestration.',
      iconKey: 'sparkles',
    },
    {
      id: 'react',
      name: 'React',
      category: 'Frontend',
      discipline: 'UI Engineering',
      description: 'Modular component systems, responsive state management, and interactive web interfaces.',
      iconKey: 'react',
    },
    {
      id: 'nextjs',
      name: 'Next.js',
      category: 'Frontend',
      discipline: 'Full-Stack Framework',
      description: 'SEO-friendly routing, server rendering, performance optimization, and web app architecture.',
      iconKey: 'nextjs',
    },
    {
      id: 'tailwind',
      name: 'Tailwind CSS',
      category: 'Frontend',
      discipline: 'Design Systems',
      description: 'Clean utility-driven styling, responsive layouts, and cohesive typographic precision.',
      iconKey: 'tailwind',
    },
    {
      id: 'django',
      name: 'Django',
      category: 'Backend & Data',
      discipline: 'Backend Architecture',
      description: 'Structured Python web backends designed for maintainability, security, and rapid iteration.',
      iconKey: 'django',
    },
    {
      id: 'drf',
      name: 'Django REST Framework',
      category: 'Backend & Data',
      discipline: 'API Development',
      description: 'Clean serializers, permissions, pagination, and scalable RESTful backend endpoints.',
      iconKey: 'api',
    },
    {
      id: 'postgresql',
      name: 'PostgreSQL',
      category: 'Backend & Data',
      discipline: 'Relational Database',
      description: 'Normalized relational schema design, reliable queries, and durable production data storage.',
      iconKey: 'database',
    },
  ] as SkillItem[],
  /**
   * Optional Google Sheet link (set sharing to "Anyone with the link can view").
   * Supported columns: Title | YouTube URL | Category | Custom Thumbnail | Show
   * Leave null until supplied, or set REELS_SHEET_URL in server Secrets/.env.
   */
  reelsSheetUrl: null as string | null,
  youtubeChannelUrl: null as string | null,
  reelsOrder: 'sheet' as 'sheet' | 'newest',
  /**
   * Add real YouTube Reels/Shorts here directly when ready, e.g.:
   * { id: '1', title: 'New Smart Agent Demo', youtubeUrl: 'https://youtube.com/shorts/...', videoId: '...' }
   */
  initialVideos: [] as VideoEntry[],
  socialSlots: [
    {
      id: 'github',
      label: 'GitHub',
      placeholder: 'Add GitHub profile URL',
      href: null,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      placeholder: 'Add LinkedIn profile URL',
      href: null,
    },
    {
      id: 'youtube',
      label: 'YouTube',
      placeholder: 'Add YouTube channel URL',
      href: null,
    },
    {
      id: 'x',
      label: 'X / Twitter',
      placeholder: 'Add X profile URL',
      href: null,
    },
  ] as SocialLinkSlot[],
};

export function extractYouTubeVideoId(url: string): string | null {
  const trimmed = url.trim();
  if (!trimmed) return null;

  try {
    const parsed = new URL(trimmed);
    const hostname = parsed.hostname.replace(/^www\./, '').toLowerCase();

    if (hostname === 'youtu.be') {
      const id = parsed.pathname.slice(1).split('/')[0];
      return /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
    }

    if (hostname === 'youtube.com' || hostname === 'm.youtube.com') {
      const vParam = parsed.searchParams.get('v');
      if (vParam && /^[a-zA-Z0-9_-]{11}$/.test(vParam)) {
        return vParam;
      }

      const pathParts = parsed.pathname.split('/').filter(Boolean);
      if (
        pathParts.length >= 2 &&
        (pathParts[0] === 'embed' || pathParts[0] === 'shorts' || pathParts[0] === 'live') &&
        /^[a-zA-Z0-9_-]{11}$/.test(pathParts[1])
      ) {
        return pathParts[1];
      }
    }
  } catch {
    return null;
  }

  return null;
}

export function isSafeGoogleSheetUrl(url: string): boolean {
  try {
    const parsed = new URL(url.trim());
    return (
      parsed.protocol === 'https:' &&
      parsed.hostname.toLowerCase() === 'docs.google.com' &&
      /\/spreadsheets\/d\/[a-zA-Z0-9_-]{20,100}/.test(parsed.pathname)
    );
  } catch {
    return false;
  }
}

export function getYouTubeThumbUrl(videoId: string, variant: 'vertical' | 'hq' = 'hq'): string {
  if (!/^[a-zA-Z0-9_-]{11}$/.test(videoId)) return '';
  return variant === 'vertical'
    ? `https://i.ytimg.com/vi/${videoId}/oar2.jpg`
    : `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
}
