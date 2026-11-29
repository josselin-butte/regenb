import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { privacyPolicy } from '../../scripts/privacy-policy';

describe('consent-free public site', () => {
  const policy = privacyPolicy();
  const sources = policy.split('; ')[0].replace('script-src ', '').split(' ');
  const SITE = 'https://www.regenb.fr';
  const allowed = (url: string) => sources.some(source => {
    const candidate = new URL(url);
    if (source === "'self'") return candidate.origin === SITE;
    const rule = new URL(source.replace('*.', ''));
    const hostMatches = source.includes('*.')
      ? candidate.hostname.endsWith(`.${rule.hostname}`)
      : candidate.hostname === rule.hostname;
    return candidate.protocol === rule.protocol && hostMatches && candidate.pathname.startsWith(rule.pathname);
  });

  it('allows Lovable Analytics from our own origin only', () => {
    expect(sources).toContain("'self'");
    expect(allowed('https://www.regenb.fr/~flock.js')).toBe(true);
    expect(allowed('https://example.com/~flock.js')).toBe(false);
  });
  it('blocks marketing, replay, pixels and A/B loaders', () => {
    for (const url of ['https://www.googletagmanager.com/gtag/js', 'https://static.hotjar.com/c/hotjar.js', 'https://www.clarity.ms/tag/site', 'https://cdn.optimizely.com/js/site.js']) {
      expect(allowed(url)).toBe(false);
    }
  });
  it('allows only the requested Meta SDK and configuration', () => {
    expect(allowed('https://connect.facebook.net/en_US/fbevents.js')).toBe(true);
    expect(allowed('https://connect.facebook.net/signals/config/2072978403507203')).toBe(true);
    expect(allowed('https://connect.facebook.net/signals/config/123')).toBe(false);
  });
  it('allows the actual app on the official domain and Lovable preview', () => {
    expect(allowed('https://www.regenb.fr/assets/index.js')).toBe(true);
    expect(allowed('https://id-preview--example.lovable.app/assets/index.js')).toBe(true);
  });
  it('permits only the requested Continuo signup frame', () => {
    expect(policy.split('; ')).toContain('frame-src https://lecontinuo.substack.com/embed');
  });
  it('serves fonts only from the site itself', () => {
    expect(policy.split('; ')).toContain("font-src 'self'");
  });
  it('allows audio and video only from the site itself, the notebook bucket and the site asset hosting', () => {
    expect(policy.split('; ')).toContain("media-src 'self' https://isxkgzebsoyordijkpnt.supabase.co/storage/v1/object/public/carnet-audio/ https://www.regenb.fr/__l5e/ https://regenb.fr/__l5e/ https://regenb.lovable.app/__l5e/");
  });
  it('allows images from the site itself and its asset hosting', () => {
    const imgSrc = policy.split('; ').find((rule) => rule.startsWith('img-src ')) ?? '';
    expect(imgSrc).toContain("'self'");
    expect(imgSrc).toContain('https://www.regenb.fr');
    expect(imgSrc).toContain('https://regenb.lovable.app');
    expect(imgSrc).not.toContain('https://www.googletagmanager.com');
  });
  it('does not persist the sidebar preference', () => {
    const sidebar = readFileSync('src/components/ui/sidebar.tsx', 'utf8');
    expect(sidebar).not.toMatch(/document\.cookie\s*=|localStorage\.setItem|sessionStorage\.setItem/);
  });
});