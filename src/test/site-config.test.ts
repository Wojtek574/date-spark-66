import { describe, expect, it } from 'vitest';
import { luvCampaign, site } from '@/config/site';

describe('Campaign configuration', () => {
  it('offers exactly two age tiles, 18+ and 45+', () => {
    expect(site.ageGroups).toEqual(['18+', '45+']);
    expect(luvCampaign.ageGroups).toEqual(['18+', '45+']);
  });

  it('shows the Luv-ver brand on the private preview page', () => {
    expect(luvCampaign.brand).toBe('Luv-ver');
  });
});
