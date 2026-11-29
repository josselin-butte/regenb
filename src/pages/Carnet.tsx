import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import VoicesBand from '@/components/VoicesBand';
import VideoBlock from '@/components/VideoBlock';
import ElementIcon from '@/components/ElementIcon';
import StatusChip from '@/components/carnet/StatusChip';
import { useLanguage } from '@/contexts/LanguageContext';
import { formatDate, getEntries } from '@/lib/carnet';
import { getNoteAudio } from '@/lib/carnet-audio';
import septMarchesVideo from '@/assets/sept-marches-fr.mp4.asset.json';
import septMarchesPoster from '@/assets/sept-marches-fr.webp.asset.json';

const VIDEOS: Partial<Record<'fr' | 'en', { src: string; poster: string }>> = {
  fr: { src: `https://www.regenb.fr${septMarchesVideo.url}`, poster: `https://www.regenb.fr${septMarchesPoster.url}` },
  en: { src: '/videos/seven-walks-en.mp4', poster: '/videos/seven-walks-en.webp' },
};

const Carnet = () => {
  const { t, language, lp } = useLanguage();
  const entries = getEntries(language);
  const video = VIDEOS[language];


  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="px-5 pb-24 pt-[121px] sm:px-8 sm:pt-[153px] lg:px-12">
        <div className="mx-auto max-w-[760px]">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-accent">{t('carnet.eyebrow')}</p>
          <h1 className="mt-6 text-[2.2rem] leading-[1.1] tracking-tight text-primary sm:text-5xl">{t('carnet.title')}</h1>
          <div className="mt-8 max-w-measure space-y-5">
            <p className="text-[20px] leading-relaxed">{t('carnet.intro1')}</p>
            <p>{t('carnet.intro2')}</p>
            <p>{t('carnet.intro3')}</p>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {[
              { path: '/carnet/ecoutes', title: language === 'fr' ? 'Écoutes' : 'Listening', description: language === 'fr' ? 'trois playlists commentées' : 'three annotated playlists' },
              { path: '/carnet/bibliotheque', title: language === 'fr' ? 'Bibliothèque' : 'Library', description: language === 'fr' ? "dix livres qui m'accompagnent" : 'ten books that travel with me' },
            ].map(item => <Link key={item.path} to={lp(item.path)} className="border border-border p-5 text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
              <span className="block font-serif text-xl font-semibold underline decoration-accent underline-offset-4">{item.title}</span>
              <span className="mt-2 block text-sm text-muted-foreground">{item.description}</span>
            </Link>)}
          </div>
          {video && (
            <section aria-labelledby="sept-marches-title" className="mt-10">
              <h2 id="sept-marches-title" className="text-sm font-medium uppercase tracking-[0.18em] text-accent">{t('carnet.septMarches.title')}</h2>
              <p className="mt-4">{t('carnet.septMarches.text')}</p>
              <div className="mt-6">
                <VideoBlock src={video.src} poster={video.poster} label={t('carnet.septMarches.label')} caption={t('carnet.septMarches.caption')} />
              </div>
            </section>
          )}
          <p className="mt-10 text-sm font-medium uppercase tracking-[0.18em] text-accent">{t('carnet.threads')}</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {t('carnet.threadList').split('|').map((tag) => (
              <li key={tag} className="border border-[#C9D3BF] bg-transparent px-3 py-1 text-[14px] text-primary">{tag}</li>
            ))}
          </ul>

          {entries.length === 0 ? (
            <p className="mt-16 border-t border-border pt-10 text-muted-foreground">{t('carnet.empty')}</p>
          ) : (
            <ul className="mt-16 divide-y divide-border border-y border-border">
              {entries.map((e, i) => (
                <li key={e.slug} className="py-8">
                  <div className="flex items-center gap-4">
                  {e.element && <ElementIcon element={e.element} size={32} animated={i === 0} className="shrink-0" />}
                  <p className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted-foreground">
                    <span>{formatDate(e.date, language)}</span>
                    <StatusChip status={e.status} />
                    <span>{e.readingTime} {t('carnet.minutes')}</span>
                    {getNoteAudio(e, language) && <span className="border border-border px-2 py-0.5 text-[12px]">Audio</span>}
                    {e.themes.length > 0 && <span>{e.themes.join(' · ')}</span>}
                    {e.lang !== language && (
                      <span className="bg-secondary px-2 py-0.5 text-[12px]">{t('carnet.otherLangBadge')}</span>
                    )}
                  </p>
                  </div>
                  <h2 className="mt-3 text-2xl leading-snug">
                    <Link to={lp(`/carnet/${e.slug}`)} className="text-primary hover:underline hover:decoration-accent">{e.title}</Link>
                  </h2>
                  <p className="mt-2 text-base text-muted-foreground" lang={e.lang}>{e.summary}</p>
                </li>
              ))}
            </ul>
          )}

          <p className="mt-10 max-w-measure text-[13px] leading-relaxed text-muted-foreground">{t('carnet.ai')}</p>
        </div>
      </main>
      <VoicesBand compact initialVoice="Lynn Margulis" />
      <Footer />
    </div>
  );
};

export default Carnet;
