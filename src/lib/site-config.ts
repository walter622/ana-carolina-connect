// Set only verified, owner-supplied values before publishing.
export const siteConfig = { whatsapp: '', email: '', instagram: '', oab: '', canonicalOrigin: '', videoUrl: '' };
export function trackEvent(event:string) {
 if(typeof window==='undefined'||window.localStorage.getItem('analytics-consent')!=='accepted') return;
 const analyticsWindow=window as Window & {dataLayer?:Array<Record<string,unknown>>};
 analyticsWindow.dataLayer=analyticsWindow.dataLayer??[];
 analyticsWindow.dataLayer.push({event});
}
