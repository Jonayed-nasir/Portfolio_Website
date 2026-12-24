import type { Language } from '../context/LanguageContext';

export interface Translations {
  skipToContent: string;
  nav: {
    home: string;
    about: string;
    skills: string;
    product: string;
    projects: string;
    books: string;
    contact: string;
    roleMini: string;
    contactCta: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    hello: string;
    firstName: string;
    lastName: string;
    roleLine: string;
    intro: string;
    ctaWork: string;
    ctaTalk: string;
    scriptLine1: string;
    scriptLine2: string;
    scriptLine3: string;
    scrollDown: string;
    portraitAlt: string;
  };
  skills: {
    kicker: string;
    headingLine1: string;
    headingLine2: string;
    subtitle: string;
    ctaProjects: string;
    filters: {
      all: string;
      ai: string;
      frontend: string;
      backend: string;
    };
    categoryLabels: Record<'AI & Automation' | 'Frontend' | 'Backend & Data', string>;
    items: Record<string, { discipline: string; description: string }>;
  };
  about: {
    kicker: string;
    headingLead: string;
    headingRole: string;
    summary: string;
    secondary: string;
    scriptLabel1: string;
    scriptLabel2: string;
    badgeTitle: string;
    badgeSubtitle: string;
    pillars: {
      label: string;
      title: string;
      detail: string;
    }[];
    ctaTogether: string;
  };
  product: {
    kicker: string;
    tagline: string;
    introduction: string;
    visitCta: string;
    expandCover: string;
    closeLightbox: string;
    coverStatement: string;
    problemsHeading: string;
    problems: {
      index: string;
      title: string;
      description: string;
    }[];
    capabilitiesHeading: string;
    capabilities: {
      id: string;
      label: string;
      title: string;
      description: string;
      points: string[];
    }[];
    integrationsHeading: string;
    integrationsNote: string;
  };
  projects: {
    kicker: string;
    heading: string;
    subtitle: string;
    viewProductLink: string;
    projectMeta: string;
    visitLink: string;
    readMore: string;
    reelsKicker: string;
    videosHeading: string;
    videosSubtitle: string;
    videosCount: (count: number) => string;
    sheetConnected: string;
    refreshSheet: string;
    refreshing: string;
    connectSheetBtn: string;
    addVideoBtn: string;
    openYoutube: string;
    playReel: string;
    remove: string;
    upcomingLabel: string;
    prevReel: string;
    nextReel: string;
    emptySlots: { index: string; label: string; sublabel: string }[];
    modalTitle: string;
    modalDesc: string;
    tabSheet: string;
    tabManual: string;
    sheetUrlLabel: string;
    sheetUrlPlaceholder: string;
    sheetHelpTitle: string;
    sheetHelpCols: string;
    sheetHelpNote: string;
    orderLabel: string;
    orderSheet: string;
    orderNewest: string;
    syncBtn: string;
    syncingBtn: string;
    disconnectSheet: string;
    errSheetUrl: string;
    syncSuccess: (count: number) => string;
    syncEmpty: string;
    fieldTitle: string;
    fieldTitlePlaceholder: string;
    fieldCategory: string;
    fieldCategoryPlaceholder: string;
    fieldUrl: string;
    fieldNote: string;
    fieldNoteOptional: string;
    fieldNotePlaceholder: string;
    errTitle: string;
    errUrl: string;
    cancel: string;
    submit: string;
    closePlayer: string;
  };
  contact: {
    bannerKicker: string;
    bannerHeading: string;
    bannerSubtext: string;
    bannerCta: string;
    headingLead: string;
    headingAccent: string;
    availability: string;
    emailLabel: string;
    emailPlaceholder: string;
    websiteLabel: string;
    locationLabel: string;
    locationPlaceholder: string;
    socialHeading: string;
    notAdded: string;
    formTitle: string;
    draftReady: string;
    draftNote: string;
    copyDraft: string;
    copiedDraft: string;
    writeAnother: string;
    labelName: string;
    placeholderName: string;
    labelEmail: string;
    placeholderEmail: string;
    labelMessage: string;
    placeholderMessage: string;
    errRequired: string;
    errEmail: string;
    sendBtn: string;
  };
  books: {
    backHome: string;
    kicker: string;
    heading: string;
    subtitle: string;
    countLabel: (count: number) => string;
    freeShareNote: string;
    byPrefix: string;
    openBookLabel: string;
    clickCoverHint: string;
    downloadPdf: string;
    downloadOptions: string;
    viewDetails: string;
    openPdf: string;
    readyToDownload: string;
    pdfPendingShort: string;
    pdfPendingTitle: string;
    pdfPendingDesc: string;
    downloadSoonBtn: string;
    closeModal: string;
    shelfHeading: string;
    shelfSubtitle: string;
    upcomingBadge: string;
    upcomingSlots: { index: string; title: string; subtitle: string }[];
  };
  footer: {
    rights: string;
    tagline: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    skipToContent: 'Skip to main content',
    nav: {
      home: 'Home',
      about: 'About',
      skills: 'Skills',
      product: 'New Smart Agent',
      projects: 'Projects',
      books: 'Books',
      contact: 'Contact',
      roleMini: 'AI Automation & Full Stack',
      contactCta: 'Contact Me',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    hero: {
      hello: "HELLO, I'M",
      firstName: 'Jonayed',
      lastName: 'Nasir',
      roleLine: 'AI Automation Specialist & Full Stack Developer',
      intro:
        'I build practical AI automation workflows, scalable full-stack web apps, and my SaaS product, New Smart Agent, designed to simplify real business operations.',
      ctaWork: 'View My Work',
      ctaTalk: 'Contact Me',
      scriptLine1: 'Building',
      scriptLine2: 'Smart AI',
      scriptLine3: 'Systems',
      scrollDown: 'Scroll Down',
      portraitAlt: 'Jonayed Nasir, AI Automation Specialist and Full Stack Developer',
    },
    skills: {
      kicker: 'MY SKILLS',
      headingLine1: 'Technical Skills That',
      headingLine2: 'Bring Ideas to Life',
      subtitle:
        'I combine modern AI orchestration tools with reliable full-stack engineering to ship clean, maintainable digital products.',
      ctaProjects: 'Explore Projects',
      filters: {
        all: 'All',
        ai: 'AI & Automation',
        frontend: 'Frontend',
        backend: 'Backend & Data',
      },
      categoryLabels: {
        'AI & Automation': 'AI & Automation',
        Frontend: 'Frontend',
        'Backend & Data': 'Backend & Data',
      },
      items: {
        'ai-automation': {
          discipline: 'Systems & Workflows',
          description: 'End-to-end automation pairing LLMs with clear business logic.',
        },
        n8n: {
          discipline: 'Orchestration',
          description: 'Visual multi-step pipelines, webhooks, scheduling, and node flows.',
        },
        'ai-agents': {
          discipline: 'Autonomous Agents',
          description: 'Tool-using agent systems for support, routing, and operations.',
        },
        'api-integrations': {
          discipline: 'Connected Systems',
          description: 'REST integrations, webhooks, auth handling, and reliable data sync.',
        },
        'openai-gemini': {
          discipline: 'Foundation Models',
          description: 'Prompt design, structured outputs, tool calling, and orchestration.',
        },
        react: {
          discipline: 'UI Engineering',
          description: 'Modular components, clean state architecture, and responsive UX.',
        },
        nextjs: {
          discipline: 'Web Framework',
          description: 'SEO-ready routing, server rendering, and production web apps.',
        },
        tailwind: {
          discipline: 'Styling Systems',
          description: 'Precise utility styling, typography hierarchy, and clean layouts.',
        },
        django: {
          discipline: 'Backend Architecture',
          description: 'Structured Python backends built for security and maintainability.',
        },
        drf: {
          discipline: 'API Layer',
          description: 'Clean serializers, permissions, and scalable REST endpoints.',
        },
        postgresql: {
          discipline: 'Relational Data',
          description: 'Normalized schemas, reliable queries, and durable storage.',
        },
      },
    },
    about: {
      kicker: 'ABOUT ME',
      headingLead: "I'm Jonayed Nasir",
      headingRole: 'AI Automation & Full Stack Developer',
      summary:
        'I am an AI Automation Specialist and Full Stack Developer focused on connecting modern language models, workflow orchestration, and dependable web software into tools that remove repetitive manual work.',
      secondary:
        'My focus sits where smart customer support, clean API architecture, and responsive interfaces meet. Alongside client and engineering projects, I build and run New Smart Agent.',
      scriptLabel1: 'Builder &',
      scriptLabel2: 'Thinker',
      badgeTitle: 'New Smart Agent',
      badgeSubtitle: 'Flagship SaaS Product',
      pillars: [
        {
          label: 'AI & Agents',
          title: 'Workflow Automation',
          detail: 'n8n pipelines, OpenAI & Gemini agents, and API integrations.',
        },
        {
          label: 'Full Stack',
          title: 'Web Engineering',
          detail: 'React, Next.js, Tailwind CSS, Django, DRF, and PostgreSQL.',
        },
        {
          label: 'SaaS Product',
          title: 'End-to-End Execution',
          detail: 'Architecture to production, led by New Smart Agent.',
        },
      ],
      ctaTogether: "Let's Work Together",
    },
    product: {
      kicker: 'FEATURED SAAS PRODUCT',
      tagline: 'AI-powered business automation and smart customer support.',
      introduction:
        'New Smart Agent is my flagship SaaS product designed to automate customer conversations, capture leads, and bring clarity to everyday support operations.',
      visitCta: 'Visit New Smart Agent',
      expandCover: 'Expand preview',
      closeLightbox: 'Close preview',
      coverStatement: 'Automate conversations. Capture leads. Grow faster.',
      problemsHeading: 'What It Solves',
      problems: [
        {
          index: '01',
          title: 'Repetitive Manual Support',
          description:
            'Handles recurring customer questions consistently so teams stop rewriting the same answers.',
        },
        {
          index: '02',
          title: 'Delayed First Responses',
          description:
            'Keeps customer engagement responsive around the clock without constant manual triage.',
        },
        {
          index: '03',
          title: 'Disconnected Workflows',
          description:
            'Connects conversational understanding directly to automated routing and follow-up actions.',
        },
      ],
      capabilitiesHeading: 'Core Capabilities',
      capabilities: [
        {
          id: 'support',
          label: 'Customer Support',
          title: 'Consistent, context-aware assistance',
          description:
            'Automates customer-facing conversations using modern AI models to understand intent, deliver accurate replies, and maintain steady quality.',
          points: [
            'Intent-driven response generation for incoming inquiries',
            'Clear escalation pathways when human judgment is needed',
            'Lower manual triage on repetitive support threads',
          ],
        },
        {
          id: 'automation',
          label: 'Workflow Automation',
          title: 'From conversations to action',
          description:
            'Connects support conversations directly to structured automation logic so follow-ups and handoffs happen cleanly.',
          points: [
            'Automated routing and task triggers from customer messages',
            'API-friendly structure aligned with modern automation stacks',
            'Configurable flows that evolve with business operations',
          ],
        },
        {
          id: 'platform',
          label: 'SaaS Platform',
          title: 'Built as a dedicated software platform',
          description:
            'Engineered from the ground up as an independent software platform combining dependable backend architecture with a clean interface.',
          points: [
            'Dedicated web platform at newsmartagent.com',
            'Scalable API and relational database foundation',
            'Straightforward onboarding designed for everyday teams',
          ],
        },
      ],
      integrationsHeading: 'Platform Integrations',
      integrationsNote:
        'Visit newsmartagent.com for the latest confirmed channel and API integrations.',
    },
    projects: {
      kicker: 'MY PORTFOLIO',
      heading: 'Featured Projects & Reels',
      subtitle:
        'My flagship SaaS platform alongside short-form YouTube Reels covering AI automation and full-stack builds.',
      viewProductLink: 'Visit New Smart Agent',
      projectMeta: 'Flagship SaaS Product',
      visitLink: 'Visit newsmartagent.com',
      readMore: 'View full showcase',
      reelsKicker: 'YOUTUBE REELS & SHORTS',
      videosHeading: 'Short-Form Reels Showcase',
      videosSubtitle: 'Published YouTube Reels and quick demos will appear here automatically.',
      videosCount: (count) => `${count} reel${count === 1 ? '' : 's'} published.`,
      sheetConnected: 'Synced from Google Sheet',
      refreshSheet: 'Refresh',
      refreshing: 'Syncing...',
      connectSheetBtn: 'Connect Google Sheet',
      addVideoBtn: 'Add Reel',
      openYoutube: 'Watch on YouTube',
      playReel: 'Play Reel',
      remove: 'Remove',
      upcomingLabel: 'Coming soon',
      prevReel: 'Previous reel',
      nextReel: 'Next reel',
      emptySlots: [
        { index: '01', label: 'Project Walkthrough', sublabel: '9:16 vertical slot' },
        { index: '02', label: 'AI Automation Short', sublabel: 'n8n & agent clip' },
        { index: '03', label: 'Smart Support Reel', sublabel: 'SaaS feature demo' },
        { index: '04', label: 'Build Breakdown', sublabel: 'Quick dev tip' },
      ],
      modalTitle: 'Manage YouTube Reels',
      modalDesc: 'Sync multiple Reels automatically from Google Sheets or add a single Shorts link.',
      tabSheet: 'Google Sheet Sync',
      tabManual: 'Add Single Reel',
      sheetUrlLabel: 'Google Sheet Share Link',
      sheetUrlPlaceholder: 'https://docs.google.com/spreadsheets/d/...',
      sheetHelpTitle: 'Recommended Sheet Columns (Row 1)',
      sheetHelpCols: 'Title | YouTube URL | Category | Custom Thumbnail | Show',
      sheetHelpNote:
        'Set sheet sharing to "Anyone with the link → Viewer". Set Show to "NO" to hide any row.',
      orderLabel: 'Display Order',
      orderSheet: 'Sheet Order',
      orderNewest: 'Newest First',
      syncBtn: 'Sync Reels',
      syncingBtn: 'Syncing...',
      disconnectSheet: 'Disconnect Sheet',
      errSheetUrl: 'Please enter a valid Google Sheets link (docs.google.com/spreadsheets/d/...).',
      syncSuccess: (count) => `Synced ${count} reel${count === 1 ? '' : 's'} successfully.`,
      syncEmpty: 'Connected, but no valid YouTube links were found in this sheet yet.',
      fieldTitle: 'Reel Title',
      fieldTitlePlaceholder: 'e.g. Automating Leads with n8n',
      fieldCategory: 'Category',
      fieldCategoryPlaceholder: 'e.g. AI Automation',
      fieldUrl: 'YouTube Shorts / Video URL',
      fieldNote: 'Short Note',
      fieldNoteOptional: '(optional)',
      fieldNotePlaceholder: 'Brief summary shown under the player',
      errTitle: 'Please enter a reel title.',
      errUrl: 'Please enter a valid YouTube or Shorts URL.',
      cancel: 'Cancel',
      submit: 'Add Reel',
      closePlayer: 'Close reel player',
    },
    contact: {
      bannerKicker: "LET'S TALK",
      bannerHeading: 'Got a Project in Mind?',
      bannerSubtext:
        'Always open to AI automation builds, full-stack web products, and SaaS collaborations.',
      bannerCta: 'Contact Me',
      headingLead: "Let's work",
      headingAccent: 'together',
      availability:
        'Available for AI automation systems, full-stack web applications, and SaaS collaborations.',
      emailLabel: 'Email',
      emailPlaceholder: 'Not added yet',
      websiteLabel: 'Product',
      locationLabel: 'Location',
      locationPlaceholder: 'Sadarpur, Faridpur, Dhaka',
      socialHeading: 'Social Profiles',
      notAdded: 'Not added yet',
      formTitle: 'Send a Message',
      draftReady: 'Message draft ready',
      draftNote:
        'Direct email delivery is not connected yet. Copy your formatted message below to send via email.',
      copyDraft: 'Copy Message',
      copiedDraft: 'Copied',
      writeAnother: 'New Message',
      labelName: 'Name',
      placeholderName: 'Your name',
      labelEmail: 'Email',
      placeholderEmail: 'you@example.com',
      labelMessage: 'Message',
      placeholderMessage: 'Tell me briefly about what you want to build or automate.',
      errRequired: 'Please fill in your name, email, and message.',
      errEmail: 'Please enter a valid email address.',
      sendBtn: 'Prepare Message',
    },
    books: {
      backHome: 'Back to Portfolio',
      kicker: 'READING SHELF',
      heading: "Books I've Read",
      subtitle:
        'A personal shelf of books I have read and found genuinely useful for building better habits, clearer thinking, and stronger daily systems.',
      countLabel: (count) => (count === 1 ? '1 book available' : `${count} books available`),
      freeShareNote: 'PDF reading & download',
      byPrefix: 'by',
      openBookLabel: 'Open book details and download',
      clickCoverHint: 'Click cover to view & download PDF',
      downloadPdf: 'Download PDF',
      downloadOptions: 'View & Download PDF',
      viewDetails: 'Book Details',
      openPdf: 'Read in Browser',
      readyToDownload: 'PDF ready to download',
      pdfPendingShort: 'PDF uploading soon',
      pdfPendingTitle: 'PDF coming shortly',
      pdfPendingDesc:
        'The cover and book guide are live. Once the PDF file is added, the download button here will activate automatically.',
      downloadSoonBtn: 'PDF Coming Soon',
      closeModal: 'Close book details',
      shelfHeading: 'Reading Collection',
      shelfSubtitle: 'More useful books I finish reading will be shared here over time.',
      upcomingBadge: 'Coming Soon',
      upcomingSlots: [
        {
          index: '02',
          title: 'Next Read',
          subtitle: 'Mindset & productivity pick',
        },
        {
          index: '03',
          title: 'Upcoming Addition',
          subtitle: 'Builder & technology reading',
        },
      ],
    },
    footer: {
      rights: 'All rights reserved.',
      tagline: 'AI Automation Specialist & Full Stack Developer.',
    },
  },
  bn: {
    skipToContent: 'মূল কনটেন্টে যান',
    nav: {
      home: 'হোম',
      about: 'পরিচিতি',
      skills: 'দক্ষতা',
      product: 'New Smart Agent',
      projects: 'প্রজেক্ট',
      books: 'বই',
      contact: 'যোগাযোগ',
      roleMini: 'এআই অটোমেশন ও ফুল স্ট্যাক',
      contactCta: 'যোগাযোগ করুন',
      openMenu: 'নেভিগেশন মেনু খুলুন',
      closeMenu: 'নেভিগেশন মেনু বন্ধ করুন',
    },
    hero: {
      hello: 'হ্যালো, আমি',
      firstName: 'Jonayed',
      lastName: 'Nasir',
      roleLine: 'এআই অটোমেশন স্পেশালিস্ট ও ফুল স্ট্যাক ডেভেলপার',
      intro:
        'আমি আধুনিক এআই অটোমেশন ওয়ার্কফ্লো, নির্ভরযোগ্য ফুল-স্ট্যাক ওয়েব অ্যাপ এবং আমার SaaS প্রোডাক্ট New Smart Agent তৈরি করি, যাতে বাস্তব ব্যবসার কাজগুলো সহজ ও স্বয়ংক্রিয় হয়।',
      ctaWork: 'আমার কাজ দেখুন',
      ctaTalk: 'যোগাযোগ করুন',
      scriptLine1: 'স্মার্ট এআই',
      scriptLine2: 'সিস্টেম',
      scriptLine3: 'নির্মাণ',
      scrollDown: 'নিচে স্ক্রল করুন',
      portraitAlt: 'Jonayed Nasir, এআই অটোমেশন স্পেশালিস্ট ও ফুল স্ট্যাক ডেভেলপার',
    },
    skills: {
      kicker: 'আমার দক্ষতা',
      headingLine1: 'যে প্রযুক্তি দিয়ে',
      headingLine2: 'আইডিয়াকে বাস্তবে রূপ দিই',
      subtitle:
        'আধুনিক এআই অর্কেস্ট্রেশন টুল এবং নির্ভরযোগ্য ফুল-স্ট্যাক ইঞ্জিনিয়ারিংয়ের সমন্বয়ে পরিচ্ছন্ন ডিজিটাল প্রোডাক্ট তৈরি করি।',
      ctaProjects: 'প্রজেক্ট দেখুন',
      filters: {
        all: 'সবগুলো',
        ai: 'AI ও Automation',
        frontend: 'Frontend',
        backend: 'Backend ও Data',
      },
      categoryLabels: {
        'AI & Automation': 'AI ও অটোমেশন',
        Frontend: 'ফ্রন্টএন্ড',
        'Backend & Data': 'ব্যাকএন্ড ও ডাটা',
      },
      items: {
        'ai-automation': {
          discipline: 'সিস্টেম ও ওয়ার্কফ্লো',
          description: 'LLM এবং সুনির্দিষ্ট বিজনেস লজিকের সমন্বয়ে পূর্ণাঙ্গ অটোমেশন।',
        },
        n8n: {
          discipline: 'অর্কেস্ট্রেশন',
          description: 'মাল্টি-স্টেপ পাইপলাইন, ওয়েবহুক, শিডিউলিং ও নোড ফ্লো।',
        },
        'ai-agents': {
          discipline: 'স্বয়ংক্রিয় এজেন্ট',
          description: 'সাপোর্ট, রাউটিং ও অপারেশনের জন্য টুল-ভিত্তিক এজেন্ট সিস্টেম।',
        },
        'api-integrations': {
          discipline: 'কানেক্টেড সিস্টেম',
          description: 'REST ইন্টিগ্রেশন, ওয়েবহুক, অথ হ্যান্ডলিং ও ডাটা সিঙ্ক।',
        },
        'openai-gemini': {
          discipline: 'ফাউন্ডেশন মডেল',
          description: 'প্রম্পট ডিজাইন, স্ট্রাকচার্ড আউটপুট ও টুল কলিং।',
        },
        react: {
          discipline: 'UI ইঞ্জিনিয়ারিং',
          description: 'মডুলার কম্পোনেন্ট, পরিচ্ছন্ন স্টেট ও রেসপন্সিভ ইন্টারফেস।',
        },
        nextjs: {
          discipline: 'ওয়েব ফ্রেমওয়ার্ক',
          description: 'SEO-বান্ধব রাউটিং, সার্ভার রেন্ডারিং ও প্রোডাকশন অ্যাপ।',
        },
        tailwind: {
          discipline: 'স্টাইলিং সিস্টেম',
          description: 'পরিচ্ছন্ন ইউটিলিটি স্টাইলিং, টাইপোগ্রাফি ও ব্যালান্সড লেআউট।',
        },
        django: {
          discipline: 'ব্যাকএন্ড আর্কিটেকচার',
          description: 'নিরাপদ ও রক্ষণাবেক্ষণযোগ্য পাইথন ব্যাকএন্ড।',
        },
        drf: {
          discipline: 'API লেয়ার',
          description: 'পরিচ্ছন্ন সিরিয়ালাইজার, পারমিশন ও স্কেলেবল REST এন্ডপয়েন্ট।',
        },
        postgresql: {
          discipline: 'রিলেশনাল ডাটা',
          description: 'নরমালাইজড স্কিমা, নির্ভরযোগ্য কোয়েরি ও স্থায়ী স্টোরেজ।',
        },
      },
    },
    about: {
      kicker: 'আমার সম্পর্কে',
      headingLead: 'আমি Jonayed Nasir',
      headingRole: 'এআই অটোমেশন ও ফুল স্ট্যাক ডেভেলপার',
      summary:
        'আমি একজন এআই অটোমেশন স্পেশালিস্ট ও ফুল স্ট্যাক ডেভেলপার। আধুনিক ল্যাঙ্গুয়েজ মডেল, ওয়ার্কফ্লো অর্কেস্ট্রেশন এবং স্থিতিশীল ওয়েব সফটওয়্যার যুক্ত করে পুনরাবৃত্ত ম্যানুয়াল কাজ সহজ করাই আমার লক্ষ্য।',
      secondary:
        'স্মার্ট কাস্টমার সাপোর্ট, পরিচ্ছন্ন API আর্কিটেকচার এবং রেসপন্সিভ ইন্টারফেসের সংযোগস্থলে আমি কাজ করি। পাশাপাশি আমার নিজস্ব প্ল্যাটফর্ম New Smart Agent পরিচালনা করছি।',
      scriptLabel1: 'সমাধান',
      scriptLabel2: 'নির্মাতা',
      badgeTitle: 'New Smart Agent',
      badgeSubtitle: 'ফ্ল্যাগশিপ SaaS প্রোডাক্ট',
      pillars: [
        {
          label: 'AI ও এজেন্ট',
          title: 'ওয়ার্কফ্লো অটোমেশন',
          detail: 'n8n পাইপলাইন, OpenAI ও Gemini এজেন্ট এবং API ইন্টিগ্রেশন।',
        },
        {
          label: 'ফুল স্ট্যাক',
          title: 'ওয়েব ইঞ্জিনিয়ারিং',
          detail: 'React, Next.js, Tailwind CSS, Django, DRF ও PostgreSQL।',
        },
        {
          label: 'SaaS প্রোডাক্ট',
          title: 'পূর্ণাঙ্গ বাস্তবায়ন',
          detail: 'আর্কিটেকচার থেকে প্রোডাকশন পর্যন্ত New Smart Agent-এর মতো সফটওয়্যার।',
        },
      ],
      ctaTogether: 'একসাথে কাজ করি',
    },
    product: {
      kicker: 'ফিচার্ড SaaS প্রোডাক্ট',
      tagline: 'এআই-চালিত বিজনেস অটোমেশন ও স্মার্ট কাস্টমার সাপোর্ট।',
      introduction:
        'New Smart Agent আমার ফ্ল্যাগশিপ SaaS প্ল্যাটফর্ম, যা কাস্টমার কথোপকথন অটোমেট করে, লিড ক্যাপচার করে এবং দৈনন্দিন সাপোর্ট অপারেশন সহজ করে।',
      visitCta: 'New Smart Agent ভিজিট করুন',
      expandCover: 'পূর্ণ প্রিভিউ দেখুন',
      closeLightbox: 'প্রিভিউ বন্ধ করুন',
      coverStatement: 'কথোপকথন অটোমেট করুন। লিড ক্যাপচার করুন। দ্রুত এগিয়ে যান।',
      problemsHeading: 'যে সমস্যা সমাধান করে',
      problems: [
        {
          index: '01',
          title: 'বারবার একই ম্যানুয়াল সাপোর্ট',
          description: 'নিয়মিত আসা প্রশ্নের ধারাবাহিক উত্তর দিয়ে টিমের সময় বাঁচায়।',
        },
        {
          index: '02',
          title: 'দেরিতে প্রাথমিক উত্তর',
          description: 'সবসময় ম্যানুয়াল তদারকি ছাড়াই দ্রুত কাস্টমার রেসপন্স চালু রাখে।',
        },
        {
          index: '03',
          title: 'বিচ্ছিন্ন ওয়ার্কফ্লো',
          description: 'কথোপকথনকে সরাসরি স্বয়ংক্রিয় রাউটিং ও ফলো-আপ অ্যাকশনের সাথে যুক্ত করে।',
        },
      ],
      capabilitiesHeading: 'মূল সক্ষমতাসমূহ',
      capabilities: [
        {
          id: 'support',
          label: 'কাস্টমার সাপোর্ট',
          title: 'ধারাবাহিক ও প্রাসঙ্গিক সহায়তা',
          description:
            'আধুনিক এআই মডেল ব্যবহার করে কাস্টমারের উদ্দেশ্য বোঝে এবং মানসম্পন্ন ও সঠিক উত্তর প্রদান করে।',
          points: [
            'আগত প্রশ্নের ধরন বুঝে তাৎক্ষণিক উত্তর তৈরি',
            'জটিল ক্ষেত্রে সহজেই মানুষের কাছে হ্যান্ডঅফ',
            'পুনরাবৃত্ত সাপোর্ট থ্রেডের ম্যানুয়াল চাপ কমানো',
          ],
        },
        {
          id: 'automation',
          label: 'ওয়ার্কফ্লো অটোমেশন',
          title: 'কথোপকথন থেকে সরাসরি অ্যাকশন',
          description:
            'সাপোর্ট বার্তাগুলোকে সুসংগঠিত অটোমেশন লজিকের সাথে যুক্ত করে ফলো-আপ ও হ্যান্ডঅফ সহজ করে।',
          points: [
            'কাস্টমার মেসেজ থেকে স্বয়ংক্রিয় রাউটিং ও টাস্ক ট্রিগার',
            'আধুনিক অটোমেশন ইকোসিস্টেমের উপযোগী API কাঠামো',
            'ব্যবসার সাথে মানিয়ে পরিবর্তনযোগ্য ফ্লো',
          ],
        },
        {
          id: 'platform',
          label: 'SaaS প্ল্যাটফর্ম',
          title: 'স্বতন্ত্র সফটওয়্যার প্ল্যাটফর্ম হিসেবে নির্মিত',
          description:
            'নির্ভরযোগ্য ব্যাকএন্ড আর্কিটেকচার ও পরিচ্ছন্ন ইন্টারফেসের সমন্বয়ে গড়া স্বতন্ত্র সফটওয়্যার প্ল্যাটফর্ম।',
          points: [
            'newsmartagent.com ঠিকানায় স্বতন্ত্র ওয়েব প্ল্যাটফর্ম',
            'স্কেলেবল API ও রিলেশনাল ডাটাবেজ ভিত্তি',
            'সহজ ব্যবহার ও দ্রুত অনবোর্ডিং',
          ],
        },
      ],
      integrationsHeading: 'প্ল্যাটফর্ম ইন্টিগ্রেশন',
      integrationsNote:
        'সর্বশেষ নিশ্চিত চ্যানেল ও API ইন্টিগ্রেশন জানতে newsmartagent.com ভিজিট করুন।',
    },
    projects: {
      kicker: 'আমার পোর্টফোলিও',
      heading: 'ফিচার্ড প্রজেক্ট ও রিলস',
      subtitle:
        'আমার ফ্ল্যাগশিপ SaaS প্রোডাক্টের পাশাপাশি এআই অটোমেশন ও ফুল-স্ট্যাক ডেভেলপমেন্ট নিয়ে তৈরি শর্ট YouTube Reels শোকেস।',
      viewProductLink: 'New Smart Agent ভিজিট করুন',
      projectMeta: 'ফ্ল্যাগশিপ SaaS প্রোডাক্ট',
      visitLink: 'newsmartagent.com ভিজিট করুন',
      readMore: 'পূর্ণ শোকেস দেখুন',
      reelsKicker: 'YOUTUBE REELS ও SHORTS',
      videosHeading: 'রিলস শোকেস',
      videosSubtitle: 'প্রকাশিত YouTube Reels ও শর্ট ডেমোগুলো এখানে অটোমেটিক দেখানো হবে।',
      videosCount: (count) => `${count}টি রিলস প্রকাশিত হয়েছে।`,
      sheetConnected: 'Google Sheet থেকে সিঙ্ক করা',
      refreshSheet: 'রিফ্রেশ',
      refreshing: 'সিঙ্ক হচ্ছে...',
      connectSheetBtn: 'Google Sheet যুক্ত করুন',
      addVideoBtn: 'রিলস যোগ করুন',
      openYoutube: 'YouTube-এ দেখুন',
      playReel: 'রিলস চালু করুন',
      remove: 'সরান',
      upcomingLabel: 'শীঘ্রই আসছে',
      prevReel: 'আগের রিলস',
      nextReel: 'পরের রিলস',
      emptySlots: [
        { index: '01', label: 'প্রজেক্ট ওয়াকথ্রু', sublabel: '৯:১৬ ভার্টিক্যাল স্লট' },
        { index: '02', label: 'এআই অটোমেশন শর্ট', sublabel: 'n8n ও এজেন্ট ক্লিপ' },
        { index: '03', label: 'স্মার্ট সাপোর্ট রিল', sublabel: 'SaaS ফিচার ডেমো' },
        { index: '04', label: 'বিল্ড ব্রেকডাউন', sublabel: 'দ্রুত ডেভ টিপস' },
      ],
      modalTitle: 'YouTube Reels ম্যানেজ করুন',
      modalDesc: 'Google Sheet থেকে অটোমেটিক রিলস সিঙ্ক করুন অথবা একক Shorts লিংক যোগ করুন।',
      tabSheet: 'Google Sheet সিঙ্ক',
      tabManual: 'একক রিলস যোগ',
      sheetUrlLabel: 'Google Sheet শেয়ার লিংক',
      sheetUrlPlaceholder: 'https://docs.google.com/spreadsheets/d/...',
      sheetHelpTitle: 'শিটের প্রথম রো-তে এই কলামগুলো রাখুন',
      sheetHelpCols: 'Title | YouTube URL | Category | Custom Thumbnail | Show',
      sheetHelpNote:
        'শিট শেয়ারিং "Anyone with the link → Viewer" রাখুন। কোনো রিলস লুকাতে Show কলামে "NO" লিখুন।',
      orderLabel: 'সিরিয়াল অর্ডার',
      orderSheet: 'শিটের সিরিয়াল',
      orderNewest: 'নতুনটা আগে',
      syncBtn: 'রিলস সিঙ্ক করুন',
      syncingBtn: 'সিঙ্ক হচ্ছে...',
      disconnectSheet: 'শিট সংযোগ সরান',
      errSheetUrl: 'অনুগ্রহ করে একটি সঠিক Google Sheets লিংক দিন (docs.google.com/spreadsheets/d/...)।',
      syncSuccess: (count) => `মোট ${count}টি রিলস সফলভাবে সিঙ্ক হয়েছে।`,
      syncEmpty: 'শিট যুক্ত হয়েছে, তবে এখনো কোনো সঠিক YouTube লিংক পাওয়া যায়নি।',
      fieldTitle: 'রিলসের শিরোনাম',
      fieldTitlePlaceholder: 'যেমন: n8n দিয়ে লিড অটোমেশন',
      fieldCategory: 'ক্যাটাগরি',
      fieldCategoryPlaceholder: 'যেমন: AI Automation',
      fieldUrl: 'YouTube Shorts / ভিডিও লিংক',
      fieldNote: 'সংক্ষিপ্ত বিবরণ',
      fieldNoteOptional: '(ঐচ্ছিক)',
      fieldNotePlaceholder: 'প্লেয়ারের নিচে দেখানোর জন্য সংক্ষিপ্ত তথ্য',
      errTitle: 'অনুগ্রহ করে রিলসের শিরোনাম লিখুন।',
      errUrl: 'অনুগ্রহ করে একটি সঠিক YouTube বা Shorts লিংক দিন।',
      cancel: 'বাতিল',
      submit: 'রিলস যোগ করুন',
      closePlayer: 'রিলস প্লেয়ার বন্ধ করুন',
    },
    contact: {
      bannerKicker: 'চলুন কথা বলি',
      bannerHeading: 'কোনো প্রজেক্টের আইডিয়া আছে?',
      bannerSubtext:
        'এআই অটোমেশন প্রজেক্ট, ফুল-স্ট্যাক ওয়েব প্রোডাক্ট এবং SaaS সহযোগিতার জন্য যোগাযোগ করুন।',
      bannerCta: 'যোগাযোগ করুন',
      headingLead: 'চলুন একসাথে',
      headingAccent: 'কাজ করি',
      availability:
        'এআই অটোমেশন সিস্টেম, ফুল-স্ট্যাক ওয়েব অ্যাপ এবং SaaS সহযোগিতার জন্য উপলব্ধ।',
      emailLabel: 'ইমেইল',
      emailPlaceholder: 'এখনো যুক্ত করা হয়নি',
      websiteLabel: 'প্রোডাক্ট',
      locationLabel: 'লোকেশন',
      locationPlaceholder: 'সদরপুর, ফরিদপুর, ঢাকা',
      socialHeading: 'সোশ্যাল প্রোফাইল',
      notAdded: 'এখনো যুক্ত করা হয়নি',
      formTitle: 'বার্তা পাঠান',
      draftReady: 'বার্তার খসড়া প্রস্তুত',
      draftNote:
        'সরাসরি ইমেইল পাঠানোর সার্ভিস এখনো যুক্ত করা হয়নি। নিচ থেকে বার্তাটি কপি করে ইমেইলে পাঠাতে পারেন।',
      copyDraft: 'বার্তা কপি করুন',
      copiedDraft: 'কপি হয়েছে',
      writeAnother: 'নতুন বার্তা',
      labelName: 'নাম',
      placeholderName: 'আপনার নাম',
      labelEmail: 'ইমেইল',
      placeholderEmail: 'you@example.com',
      labelMessage: 'বার্তা',
      placeholderMessage: 'আপনি কী তৈরি বা অটোমেট করতে চান সংক্ষেপে লিখুন।',
      errRequired: 'অনুগ্রহ করে নাম, ইমেইল এবং বার্তা পূরণ করুন।',
      errEmail: 'অনুগ্রহ করে সঠিক ইমেইল ঠিকানা দিন।',
      sendBtn: 'বার্তা প্রস্তুত করুন',
    },
    books: {
      backHome: 'পোর্টফোলিওতে ফিরে যান',
      kicker: 'পঠন তালিকা ও সংগ্রহ',
      heading: 'আমার পড়া বই',
      subtitle:
        'নিজে পড়ে যেসব বই থেকে সত্যিই উপকার পেয়েছি এবং যেগুলো মানুষের অভ্যাস, চিন্তাভাবনা ও কাজের উন্নতিতে কাজে লাগবে বলে মনে করি, সেগুলো এখানে শেয়ার করা হলো।',
      countLabel: (count) => `${count}টি বই যুক্ত করা হয়েছে`,
      freeShareNote: 'PDF পড়া ও ডাউনলোড',
      byPrefix: 'লেখক:',
      openBookLabel: 'বইয়ের বিস্তারিত ও ডাউনলোড দেখুন',
      clickCoverHint: 'PDF ডাউনলোড করতে কভারে ক্লিক করুন',
      downloadPdf: 'PDF ডাউনলোড করুন',
      downloadOptions: 'বিস্তারিত ও PDF ডাউনলোড',
      viewDetails: 'বইয়ের বিবরণ',
      openPdf: 'ব্রাউজারে পড়ুন',
      readyToDownload: 'PDF ডাউনলোডের জন্য প্রস্তুত',
      pdfPendingShort: 'PDF শীঘ্রই যুক্ত হচ্ছে',
      pdfPendingTitle: 'PDF ফাইল শীঘ্রই আসছে',
      pdfPendingDesc:
        'বইটির কভার ও পরিচিতি প্রকাশ করা হয়েছে। PDF ফাইলটি যুক্ত করলেই এখান থেকে সরাসরি ডাউনলোড চালু হয়ে যাবে।',
      downloadSoonBtn: 'PDF শীঘ্রই আসছে',
      closeModal: 'বইয়ের বিবরণ বন্ধ করুন',
      shelfHeading: 'বইয়ের তাক',
      shelfSubtitle: 'সময়ের সাথে আরও পড়া ও উপকারী বই এখানে যুক্ত করা হবে।',
      upcomingBadge: 'শীঘ্রই আসছে',
      upcomingSlots: [
        {
          index: '02',
          title: 'পরবর্তী বই',
          subtitle: 'মাইন্ডসেট ও প্রোডাক্টিভিটি',
        },
        {
          index: '03',
          title: 'আসন্ন সংযোজন',
          subtitle: 'প্রযুক্তি ও ক্যারিয়ার উন্নয়ন',
        },
      ],
    },
    footer: {
      rights: 'সর্বস্বত্ব সংরক্ষিত।',
      tagline: 'এআই অটোমেশন স্পেশালিস্ট ও ফুল স্ট্যাক ডেভেলপার।',
    },
  },
};
