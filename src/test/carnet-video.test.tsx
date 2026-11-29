import { cleanup, render } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import { LanguageProvider } from '@/contexts/LanguageContext';
import Carnet from '@/pages/Carnet';
import HomeVideoSection from '@/components/HomeVideoSection';
import septMarchesVideo from '@/assets/sept-marches-fr.mp4.asset.json';
import septMarchesPoster from '@/assets/sept-marches-fr.webp.asset.json';

const { videoBlock } = vi.hoisted(() => ({ videoBlock: vi.fn((_props: { src: string; poster: string; label: string; caption: string }) => null) }));
vi.mock('@/components/VideoBlock', () => ({ default: videoBlock }));
vi.mock('@/components/Header', () => ({ default: () => null }));
vi.mock('@/components/Footer', () => ({ default: () => null }));
vi.mock('@/components/VoicesBand', () => ({ default: () => null }));
vi.mock('@/components/ElementIcon', () => ({ default: () => null }));

afterEach(() => { cleanup(); vi.clearAllMocks(); });

const renderAt = (ui: React.ReactElement, path: string) => render(
  <MemoryRouter initialEntries={[path]}><LanguageProvider>{ui}</LanguageProvider></MemoryRouter>,
);

describe('language-specific video selection', () => {
  it('selects only the French Sept marches media on the French notebook', () => {
    renderAt(<Carnet />, '/carnet');
    expect(videoBlock).toHaveBeenCalledTimes(1);
    expect(videoBlock.mock.calls[0]?.[0]).toEqual(expect.objectContaining({
      src: `https://www.regenb.fr${septMarchesVideo.url}`, poster: `https://www.regenb.fr${septMarchesPoster.url}`,
    }));
  });

  it('selects only the English Seven walks media on the English notebook', () => {
    renderAt(<Carnet />, '/en/notebook');
    expect(videoBlock).toHaveBeenCalledTimes(1);
    expect(videoBlock.mock.calls[0]?.[0]).toEqual(expect.objectContaining({
      src: '/videos/seven-walks-en.mp4', poster: '/videos/seven-walks-en.webp',
    }));
  });

  it('keeps the original French homepage media', () => {
    renderAt(<HomeVideoSection />, '/');
    expect(videoBlock).toHaveBeenCalledTimes(1);
    expect(videoBlock.mock.calls[0]?.[0]).toEqual(expect.objectContaining({
      src: '/videos/regenb-plusieurs-portes-fr.mp4', poster: '/videos/regenb-plusieurs-portes-fr.webp',
    }));
  });

  it('selects only the English media on the English homepage, never the French one', () => {
    renderAt(<HomeVideoSection />, '/en');
    expect(videoBlock).toHaveBeenCalledTimes(1);
    expect(videoBlock.mock.calls[0]?.[0]).toEqual(expect.objectContaining({
      src: '/videos/regenb-many-doors-en.mp4', poster: '/videos/regenb-many-doors-en.webp',
    }));
  });
});