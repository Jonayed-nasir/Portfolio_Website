import { useEffect, useState, type FormEvent } from 'react';
import { ArrowRight, ArrowUpRight, Play, Plus, Trash2, X } from 'lucide-react';
import {
  PORTFOLIO_CONFIG,
  extractYouTubeVideoId,
  type VideoEntry,
} from '../data/portfolioConfig';
import { useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS } from '../data/translations';
import { NewSmartAgentLogo } from './NewSmartAgentLogo';
import { Reveal } from './Reveal';

const STORAGE_KEY = 'portfolio_youtube_videos_v1';

export function ProjectsVideoSection() {
  const { featuredProduct, initialVideos } = PORTFOLIO_CONFIG;
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang].projects;
  const productT = TRANSLATIONS[lang].product;

  const [videos, setVideos] = useState<VideoEntry[]>(initialVideos);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [titleInput, setTitleInput] = useState('');
  const [urlInput, setUrlInput] = useState('');
  const [noteInput, setNoteInput] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as VideoEntry[];
        if (Array.isArray(parsed) && parsed.length > 0) setVideos(parsed);
      }
    } catch {
      // Ignore malformed storage entries
    }
  }, []);

  useEffect(() => {
    if (!isModalOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsModalOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isModalOpen]);

  const persistVideos = (next: VideoEntry[]) => {
    setVideos(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  };

  const handleAddVideo = (event: FormEvent) => {
    event.preventDefault();
    const trimmedTitle = titleInput.trim();
    const trimmedUrl = urlInput.trim();
    const videoId = extractYouTubeVideoId(trimmedUrl);

    if (!trimmedTitle) {
      setFormError(t.errTitle);
      return;
    }
    if (!videoId) {
      setFormError(t.errUrl);
      return;
    }

    persistVideos([
      ...videos,
      {
        id: `${Date.now()}-${videoId}`,
        title: trimmedTitle,
        youtubeUrl: trimmedUrl,
        videoId,
        note: noteInput.trim() || undefined,
      },
    ]);
    setTitleInput('');
    setUrlInput('');
    setNoteInput('');
    setFormError(null);
    setIsModalOpen(false);
  };

  return (
    <section id="projects" className="bg-white py-20 md:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header matching Mohsin Zahoor Reference */}
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <p className="text-[12px] font-bold tracking-[0.12em] uppercase text-[#E11D24] mb-2.5">
              {t.kicker}
            </p>
            <h2 className="font-display text-[clamp(1.9rem,3.2vw,2.5rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#111317]">
              {t.heading}
            </h2>
            <p className="text-[14.5px] leading-[1.68] text-[#666D76] mt-2.5">
              {t.subtitle}
            </p>
          </div>

          <a
            href={featuredProduct.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#E11D24] hover:text-[#111317] transition-colors whitespace-nowrap shrink-0 self-start sm:self-end"
          >
            {t.viewProductLink}
            <ArrowRight className="w-4 h-4" />
          </a>
        </Reveal>

        {/* Reference-Style 4-Column / Responsive Featured Portfolio Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Card 01: Real Flagship SaaS Product */}
          <Reveal className="group rounded-2xl bg-white border border-[#ECEEF2] hover:border-[#E11D24]/35 shadow-[0_12px_30px_-22px_rgba(17,19,23,0.18)] hover:shadow-[0_18px_38px_-18px_rgba(17,19,23,0.22)] hover:-translate-y-0.5 transition-all p-3 flex flex-col">
            <a
              href={featuredProduct.url}
              target="_blank"
              rel="noopener noreferrer"
              className="aspect-[16/10] rounded-xl overflow-hidden bg-[#EAF7F6] block border border-[#ECEEF2]"
            >
              {featuredProduct.coverUrl && (
                <img
                  src={featuredProduct.coverUrl}
                  alt="New Smart Agent cover"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
              )}
            </a>
            <div className="pt-3.5 px-1 pb-1 flex items-center justify-between gap-3 mt-auto">
              <div className="min-w-0">
                <p className="font-display text-[14.5px] font-bold text-[#111317] truncate">
                  {featuredProduct.name}
                </p>
                <p className="text-[12px] text-[#666D76] truncate mt-0.5">
                  {t.projectMeta}
                </p>
              </div>
              <a
                href={featuredProduct.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.visitLink}
                className="w-8 h-8 rounded-full bg-[#FFF1F2] text-[#E11D24] group-hover:bg-[#E11D24] group-hover:text-white flex items-center justify-center shrink-0 transition-colors"
              >
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </Reveal>

          {/* Cards 02..04: Real Added Videos OR Honest Coming-Soon Demo Slots */}
          {videos.length > 0
            ? videos.map((video) => (
                <article
                  key={video.id}
                  className="group rounded-2xl bg-white border border-[#ECEEF2] hover:border-[#E11D24]/35 shadow-[0_12px_30px_-22px_rgba(17,19,23,0.18)] transition-all p-3 flex flex-col"
                >
                  <div className="aspect-[16/10] rounded-xl overflow-hidden bg-[#0A0D12]">
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${video.videoId}`}
                      title={video.title}
                      loading="lazy"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full border-0"
                    />
                  </div>
                  <div className="pt-3.5 px-1 pb-1 flex items-start justify-between gap-2 mt-auto">
                    <div className="min-w-0">
                      <h3 className="font-display text-[14px] font-bold text-[#111317] truncate">
                        {video.title}
                      </h3>
                      <a
                        href={video.youtubeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#E11D24] hover:text-[#111317] mt-0.5 transition-colors"
                      >
                        {t.openYoutube}
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={() => persistVideos(videos.filter((v) => v.id !== video.id))}
                      aria-label={t.remove}
                      className="w-8 h-8 rounded-full text-[#666D76] hover:bg-red-50 hover:text-red-700 flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              ))
            : t.emptySlots.map((slot) => (
                <button
                  key={slot.index}
                  type="button"
                  onClick={() => {
                    setFormError(null);
                    setIsModalOpen(true);
                  }}
                  className="group text-left rounded-2xl bg-white border border-[#ECEEF2] hover:border-[#E11D24]/35 shadow-[0_12px_30px_-22px_rgba(17,19,23,0.16)] hover:-translate-y-0.5 transition-all p-3 flex flex-col cursor-pointer"
                >
                  <div className="aspect-[16/10] w-full rounded-xl bg-[#F7F8FA] border border-dashed border-[#D8DCE3] group-hover:border-[#E11D24]/40 flex flex-col items-center justify-center gap-1.5 transition-colors">
                    <span className="w-10 h-10 rounded-full bg-white border border-[#ECEEF2] text-[#E11D24] group-hover:bg-[#E11D24] group-hover:text-white group-hover:border-[#E11D24] flex items-center justify-center shadow-xs transition-colors">
                      <Play className="w-4 h-4 fill-current ml-0.5" />
                    </span>
                    <span className="text-[10.5px] font-bold uppercase tracking-[0.05em] text-[#666D76]">
                      {t.upcomingLabel}
                    </span>
                  </div>
                  <div className="pt-3.5 px-1 pb-1 flex items-center justify-between gap-3 w-full mt-auto">
                    <div className="min-w-0">
                      <p className="font-display text-[14.5px] font-bold text-[#111317] truncate">
                        {slot.label}
                      </p>
                      <p className="text-[12px] text-[#666D76] truncate mt-0.5">
                        {slot.sublabel}
                      </p>
                    </div>
                    <span className="w-8 h-8 rounded-full bg-[#FFF1F2] text-[#E11D24] group-hover:bg-[#E11D24] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                      <Plus className="w-4 h-4" />
                    </span>
                  </div>
                </button>
              ))}
        </div>

        {/* Clean Action Bar for YouTube Showcase */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[#ECEEF2]">
          <div className="flex items-center gap-3">
            <NewSmartAgentLogo size="sm" tone="light" />
            <span className="hidden sm:inline text-sm text-[#666D76]">
              {productT.coverStatement}
            </span>
          </div>

          <button
            type="button"
            onClick={() => {
              setFormError(null);
              setIsModalOpen(true);
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-[13px] font-bold text-[#111317] hover:text-white bg-[#F7F8FA] hover:bg-[#E11D24] border border-[#E2E5EB] hover:border-[#E11D24] rounded-full transition-colors cursor-pointer whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            {t.addVideoBtn}
          </button>
        </div>
      </div>

      {/* Add Video Modal */}
      {isModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="add-video-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0A0D12]/65 backdrop-blur-xs"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsModalOpen(false);
          }}
        >
          <div className="w-full max-w-md rounded-2xl bg-white border border-[#ECEEF2] p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <h3 id="add-video-title" className="font-display text-lg font-bold text-[#111317]">
                  {t.modalTitle}
                </h3>
                <p className="text-sm text-[#666D76] mt-1">{t.modalDesc}</p>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                aria-label="Close modal"
                className="text-[#666D76] hover:text-[#111317] p-1 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddVideo} className="space-y-4">
              <div>
                <label htmlFor="video-title" className="block text-xs font-bold text-[#111317] mb-1.5">
                  {t.fieldTitle}
                </label>
                <input
                  id="video-title"
                  type="text"
                  value={titleInput}
                  onChange={(e) => setTitleInput(e.target.value)}
                  placeholder={t.fieldTitlePlaceholder}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-[#DCE1E8] bg-[#F7F8FA] focus:bg-white text-[#111317] focus:border-[#E11D24] focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label htmlFor="video-url" className="block text-xs font-bold text-[#111317] mb-1.5">
                  {t.fieldUrl}
                </label>
                <input
                  id="video-url"
                  type="url"
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  placeholder="https://www.youtube.com/watch?v=..."
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-[#DCE1E8] bg-[#F7F8FA] focus:bg-white text-[#111317] focus:border-[#E11D24] focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label htmlFor="video-note" className="block text-xs font-bold text-[#111317] mb-1.5">
                  {t.fieldNote}{' '}
                  <span className="font-normal text-[#666D76]">{t.fieldNoteOptional}</span>
                </label>
                <textarea
                  id="video-note"
                  rows={2}
                  value={noteInput}
                  onChange={(e) => setNoteInput(e.target.value)}
                  placeholder={t.fieldNotePlaceholder}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-[#DCE1E8] bg-[#F7F8FA] focus:bg-white text-[#111317] focus:border-[#E11D24] focus:outline-none resize-none transition-colors"
                />
              </div>

              {formError && (
                <p role="alert" className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2">
                  {formError}
                </p>
              )}

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-sm font-semibold text-[#666D76] hover:text-[#111317] cursor-pointer"
                >
                  {t.cancel}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 text-sm font-bold text-white bg-[#E11D24] hover:bg-[#C8141A] rounded-full transition-colors cursor-pointer"
                >
                  {t.submit}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
