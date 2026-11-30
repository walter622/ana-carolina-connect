// Set only verified, owner-supplied values before publishing.
export const siteConfig = { whatsapp: '5511930654165', email: '', instagram: '', oab: '', canonicalOrigin: '', videoUrl: '' };

export function getWhatsAppUrl(message: string) {
 const phone = siteConfig.whatsapp.replace(/\D/g, '');
 return phone ? `https://wa.me/${phone}?text=${encodeURIComponent(message)}` : '';
}

export function trackEvent(event: string) {
 if (typeof window === 'undefined' || window.localStorage.getItem('analytics-consent') !== 'accepted') return;
 const analyticsWindow = window as Window & { dataLayer?: Array<Record<string, unknown>> };
 analyticsWindow.dataLayer = analyticsWindow.dataLayer ?? [];
 analyticsWindow.dataLayer.push({ event });
}
