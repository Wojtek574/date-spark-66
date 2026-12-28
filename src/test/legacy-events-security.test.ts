import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const migration = readFileSync(
  'drizzle/migrations/0003_close_legacy_page_events_public_writes.sql',
  'utf8',
);

describe('Legacy statistics write protection', () => {
  it('removes the unrestricted public insert policy', () => {
    expect(migration).toContain('DROP POLICY IF EXISTS "anyone can record events" ON public.page_events;');
    expect(migration).not.toMatch(/CREATE\s+POLICY/i);
  });

  it('revokes direct visitor inserts without touching current statistics or historical rows', () => {
    expect(migration).toContain('REVOKE INSERT ON TABLE public.page_events FROM anon, authenticated;');
    expect(migration).toContain('REVOKE USAGE ON SEQUENCE public.page_events_id_seq FROM anon, authenticated;');
    expect(migration).not.toMatch(/quality_page_events|service_role|DELETE\s+FROM|TRUNCATE|DROP\s+TABLE/i);
  });
});