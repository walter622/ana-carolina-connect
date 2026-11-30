import { beforeEach, describe, expect, it } from 'vitest';
import { consumeLeadConversion, markLeadConversion } from '@/lib/conversion';

describe('Lead conversion marker', () => {
 beforeEach(() => window.sessionStorage.clear());

 it('does not count a direct visit to the thank-you page', () => {
  expect(consumeLeadConversion()).toBe(false);
 });

 it('counts a stored request only once', () => {
  markLeadConversion('00000000-0000-4000-8000-000000000001');
  expect(consumeLeadConversion()).toBe(true);
  expect(consumeLeadConversion()).toBe(false);
 });
});
