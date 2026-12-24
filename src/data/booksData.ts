import atomicHabitsCover from '../assets/images/atomic_habits_cover_1798122902995.jpg';

export interface LocalizedBookCopy {
  displayTitle: string;
  /** Embossed display lines overlaid cleanly in the upper blank cover zone */
  coverLines: string[];
  /** Subtle edition line printed below the author on the hardcover */
  coverVersion: string;
  /** Clear edition label shown on cards, featured view, and modal */
  versionLabel: string;
  authorLine: string;
  translatorLine?: string;
  pageCountLabel: string;
  category: string;
  tagline: string;
  summary: string;
  personalNote: string;
  whyReadHeading: string;
  takeaways: string[];
  formatLabel: string;
  editionLabel: string;
}

export interface BookEntry {
  id: string;
  index: string;
  title: string;
  author: string;
  coverImage: string;
  /** Direct URL or /public path to the PDF file */
  pdfUrl: string | null;
  pdfFileName: string;
  featured?: boolean;
  en: LocalizedBookCopy;
  bn: LocalizedBookCopy;
}

/**
 * Curated reading list displayed on the dedicated Books page.
 * To add another book later, drop its PDF in /public/assets/ or /public/books/
 * and append a new entry below.
 */
export const BOOKS_COLLECTION: BookEntry[] = [
  {
    id: 'atomic-habits',
    index: '01',
    title: 'Atomic Habits',
    author: 'James Clear',
    coverImage: atomicHabitsCover,
    pdfUrl: '/assets/aistudio/ATHB-2023-banglabook.org_93c790e6.pdf',
    pdfFileName: 'Atomic-Habits-Bangla-James-Clear.pdf',
    featured: true,
    en: {
      displayTitle: 'Atomic Habits',
      coverLines: ['Atomic', 'Habits'],
      coverVersion: 'Bangla Version',
      versionLabel: 'Bangla version of Atomic Habits',
      authorLine: 'James Clear',
      translatorLine: 'Translated by Mohammad Abdul Latif',
      pageCountLabel: '225 pages',
      category: 'Habits & Self-Improvement',
      tagline: 'An easy and proven way to build good habits and break bad ones.',
      summary:
        'This is the Bangla PDF version of Atomic Habits. A practical handbook on how tiny, consistent improvements compound into remarkable results over time, built around the four-step habit loop (Cue, Craving, Response, Reward).',
      personalNote:
        'One of the clearest books on turning ambition into daily systems. Especially useful when you feel stuck waiting for motivation instead of starting with a simple two-minute habit.',
      whyReadHeading: 'Key ideas inside the book',
      takeaways: [
        'Small 1% daily improvements compound into dramatic growth over a year.',
        'You do not rise to your goals; you fall to the level of your daily systems.',
        'Four laws of behavior change: make it obvious, attractive, easy, and satisfying.',
        'The Two-Minute Rule helps stop procrastination by lowering the starting friction.',
      ],
      formatLabel: 'Bangla PDF',
      editionLabel: 'First Release',
    },
    bn: {
      displayTitle: 'এটমিক হেবিটস',
      coverLines: ['এটমিক', 'হেবিটস'],
      coverVersion: 'বাংলা সংস্করণ',
      versionLabel: 'Atomic Habits-এর বাংলা ভার্সন',
      authorLine: 'জেমস ক্লিয়ার',
      translatorLine: 'বাঙলায়ন: মোহাম্মদ আবদুল লতিফ',
      pageCountLabel: '২২৫ পৃষ্ঠা',
      category: 'অভ্যাস ও আত্মউন্নয়ন',
      tagline: 'ভালো অভ্যাস গড়ে তোলা এবং খারাপ অভ্যাস বদলানোর সহজ ও প্রমাণিত পদ্ধতি।',
      summary:
        'এটি জনপ্রিয় Atomic Habits বইটির বাংলা সংস্করণ (PDF)। প্রতিদিন মাত্র ১% করে ছোট উন্নতি কীভাবে সময়ের সাথে অনেক বড় ফলাফল তৈরি করে, কিউ, আকর্ষণ, প্রতিক্রিয়া ও পুরস্কারের চার ধাপের মাধ্যমে জেমস ক্লিয়ার তা সহজভাবে দেখিয়েছেন।',
      personalNote:
        'শুধু মোটিভেশনের অপেক্ষায় না থেকে প্রতিদিনের কাজে সহজ সিস্টেম ও শৃঙ্খলা গড়ার জন্য এই বইটি দারুণ কার্যকর। গড়িমসি কমানোর দুই-মিনিট নিয়ম এবং পরিবেশ ডিজাইনের ধারণাগুলো বাস্তব জীবনে সাথে সাথেই প্রয়োগ করা যায়।',
      whyReadHeading: 'বইটির মূল শিক্ষণীয় বিষয়সমূহ',
      takeaways: [
        'প্রতিদিন ১% ছোট উন্নতি এক বছরের ব্যবধানে অবিশ্বাস্য বড় পরিবর্তনে পরিণত হয়।',
        'শুধু বড় লক্ষ্যের ওপর নির্ভর না করে কার্যকর দৈনন্দিন সিস্টেম গড়ে তোলাই আসল চাবিকাঠি।',
        'অভ্যাস পরিবর্তনের চারটি বিধি: সুস্পষ্ট, আকর্ষণীয়, সহজ এবং সন্তোষজনক করা।',
        'গড়িমসি কাটাতে দুই-মিনিট বিধি দিয়ে যেকোনো কঠিন কাজ শুরু করা সহজ হয়।',
      ],
      formatLabel: 'বাংলা PDF',
      editionLabel: 'প্রথম রিলিজ',
    },
  },
];
