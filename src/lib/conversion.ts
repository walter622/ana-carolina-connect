const leadConversionKey = 'ana-carolina-lead-conversion';

export function markLeadConversion(requestId: string) {
 if (typeof window === 'undefined') return;
 try {
  window.sessionStorage.setItem(leadConversionKey, requestId);
 } catch {
  // Storage restrictions must not prevent access to the confirmation page.
 }
}

export function consumeLeadConversion() {
 if (typeof window === 'undefined') return false;
 try {
  const requestId = window.sessionStorage.getItem(leadConversionKey);
  if (!requestId) return false;
  window.sessionStorage.removeItem(leadConversionKey);
  return true;
 } catch {
  return false;
 }
}
