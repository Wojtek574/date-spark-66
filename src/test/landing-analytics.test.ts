import { describe, expect, it, vi } from 'vitest';
import { affiliateIsConfigured, assignVariant, outbound, track } from '@/lib/landing-analytics';
import { AFFILIATE_URL } from '@/config/site';

describe('Privacy-safe affiliate landing', () => {
  it('uses the requested affiliate destination for campaign actions', () => {
    expect(AFFILIATE_URL).toBe('https://analise.click/a/5y2vS0pojS41PZ');
    expect(affiliateIsConfigured(AFFILIATE_URL)).toBe(true);
  });
  it('rejects missing or unsafe affiliate destinations', () => {
    expect(affiliateIsConfigured('')).toBe(false);
    expect(affiliateIsConfigured('javascript:alert(1)')).toBe(false);
    expect(affiliateIsConfigured('http://partner.example')).toBe(false);
    expect(affiliateIsConfigured('https://user:password@partner.example')).toBe(false);
    expect(affiliateIsConfigured('https://partner.example/signup')).toBe(true);
    expect(outbound('test', '')).toBe(false);
  });
  it('keeps the same variant for this visit', () => { expect(assignVariant()).toBe(assignVariant()); });
  it('never includes arbitrary campaign data', () => {
    vi.stubGlobal('fetch',vi.fn().mockResolvedValue({ok:true,json:async()=>({token:'test'})}));
    const events: unknown[] = [];
    const handler = (e: Event) => events.push((e as CustomEvent).detail);
    window.addEventListener('miedzy-nami:analytics', handler);
    window.matchMedia = () => ({ matches: false, media: '', onchange: null, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {}, dispatchEvent: () => false });
    window.history.replaceState({}, '', '/?utm_source=campaign&utm_campaign=name%40example.com');
    track('cta_view');
    expect(events.at(-1)).toMatchObject({ event: 'cta_view', source: 'campaign', utm_campaign: undefined });
    window.removeEventListener('miedzy-nami:analytics', handler);
  });
});
import { CTA_PLACEMENT_VARIANTS, ACTIVE_EXPERIMENT } from '@/config/site';
describe('CTA text x placement test', () => {
  it('assigns one of four ctaplace variants', () => {
    expect(ACTIVE_EXPERIMENT).toBe('ctaplace');
    expect(CTA_PLACEMENT_VARIANTS).toHaveLength(4);
    expect(assignVariant().id).toMatch(/^ctaplace-[0-3]$/);
  });
});
