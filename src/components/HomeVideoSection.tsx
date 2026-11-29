import { useLanguage } from '@/contexts/LanguageContext';

// Short vertical film with burned-in subtitles, served from the site itself
// (public/videos). A language without a file simply shows nothing.
const VIDEOS: Partial<Record<'fr' | 'en', { src: string; poster: string }>> = {
  fr: { src: '/videos/regenb-plusieurs-portes-fr.mp4', poster: '/videos/regenb-plusieurs-portes-fr.webp' },
  en: { src: '/videos/regenb-many-doors-en.mp4', poster: '/videos/regenb-many-doors-en.webp' },
};

const HomeVideoSection = () => {
  const { t, language } = useLanguage();
  const video = VIDEOS[language];
  if (!video) return null;

  return (
    <section id="video" aria-labelledby="home-video-title" className="px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-14">
        <div className="max-w-measure">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-accent">{t('video.eyebrow')}</p>
          <h2 id="home-video-title" className="mt-4 text-3xl sm:text-4xl">{t('video.title')}</h2>
          <p className="mt-6 text-lg leading-relaxed">{t('video.text')}</p>
        </div>
        <div className="mx-auto w-full max-w-[340px]">
          <video
            className="aspect-[9/16] w-full rounded-2xl bg-primary/10 object-cover shadow-sm"
            src={video.src}
            poster={video.poster}
            controls
            playsInline
            preload="none"
            width={720}
            height={1280}
            aria-label={t('video.label')}
          />
          <p className="mt-3 text-center text-sm text-muted-foreground">{t('video.caption')}</p>
        </div>
      </div>
    </section>
  );
};

export default HomeVideoSection;
