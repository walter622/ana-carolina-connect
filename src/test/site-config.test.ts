import { describe, expect, it } from 'vitest';
import { getWhatsAppUrl, siteConfig } from '@/lib/site-config';

describe('Verified WhatsApp contact', () => {
 it('uses the owner-supplied number with Brazil country code', () => {
  expect(siteConfig.whatsapp).toBe('5511930654165');
 });

 it('builds a direct WhatsApp link with the supplied message', () => {
  expect(getWhatsAppUrl('Olá')).toBe('https://wa.me/5511930654165?text=Ol%C3%A1');
 });
});
