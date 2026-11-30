import { useRef, useState } from 'react';
import { useServerFn } from '@tanstack/react-start';
import { Link, useNavigate } from '@tanstack/react-router';
import { ArrowUpRight, CheckCircle2, Loader2, LockKeyhole } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { contactSchema, maskWhatsapp, subjects } from '@/lib/contact-schema';
import { submitContact } from '@/lib/contact.functions';
import { markLeadConversion } from '@/lib/conversion';
import { trackEvent } from '@/lib/site-config';

export function ContactForm() {
 const [phone, setPhone] = useState('');
 const [pending, setPending] = useState(false);
 const [success, setSuccess] = useState(false);
 const [error, setError] = useState('');
 const sending = useRef(false);
 const started = useRef(false);
 const requestId = useRef('');
 const navigate = useNavigate();
 const send = useServerFn(submitContact);

 async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
  event.preventDefault();
  if (sending.current || success) return;
  const form = new FormData(event.currentTarget);
  if (!requestId.current) requestId.current = crypto.randomUUID();
  const utm = Object.fromEntries([...new URLSearchParams(window.location.search)].filter(([key]) => ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'].includes(key)));
  const result = contactSchema.safeParse({ requestId: requestId.current, name: form.get('name'), whatsapp: phone, email: form.get('email'), subject: form.get('subject'), message: form.get('message'), consent: form.get('consent') === 'on', website: form.get('website') || '', utm });
  if (!result.success) {
   setError(result.error.issues[0]?.message ?? 'Confira os campos.');
   return;
  }

  sending.current = true;
  setPending(true);
  setError('');
  try {
   await send({ data: result.data });
  } catch {
   setError('Não foi possível enviar sua solicitação. Por favor, tente novamente.');
   return;
  } finally {
   sending.current = false;
   setPending(false);
  }

  setSuccess(true);
  markLeadConversion(requestId.current);
  trackEvent('form_submit_success');
  await navigate({ to: '/obrigado', resetScroll: true });
 }

 if (success) return <div className="contact-form"><div className="success" role="status"><CheckCircle2 className="shrink-0 text-primary" /><div><h3 className="text-2xl">Solicitação recebida.</h3><p className="mt-3 text-sm text-muted-foreground">Suas informações foram registradas para o encaminhamento do atendimento.</p></div></div><p className="fine mt-5">O envio não estabelece relação advogado-cliente nem representa garantia de aceitação ou resultado da demanda.</p></div>;

 return <form className="contact-form" onSubmit={onSubmit} onFocus={() => { if (!started.current) { started.current = true; trackEvent('form_start'); } }}>
  <div className="form-field"><label htmlFor="name">Nome completo *</label><input id="name" name="name" autoComplete="name" placeholder="Seu nome completo" maxLength={100} required /></div>
  <div className="form-grid"><div className="form-field"><label htmlFor="whatsapp">WhatsApp *</label><input id="whatsapp" name="whatsapp" autoComplete="tel-national" inputMode="tel" placeholder="(11) 99999-9999" value={phone} onChange={event => setPhone(maskWhatsapp(event.target.value))} required /></div><div className="form-field"><label htmlFor="email">E-mail *</label><input id="email" name="email" autoComplete="email" type="email" placeholder="seu@email.com" maxLength={255} required /></div></div>
  <div className="form-field"><label htmlFor="subject">Qual assunto deseja tratar? *</label><select id="subject" name="subject" defaultValue="" required><option value="" disabled>Selecione o assunto</option>{subjects.map(subject => <option key={subject}>{subject}</option>)}</select></div>
  <div className="form-field"><label htmlFor="message">Descreva brevemente sua situação</label><textarea id="message" name="message" placeholder="Conte, em poucas palavras, o que aconteceu." maxLength={1500} /><p className="fine">Não inclua informações médicas sensíveis ou documentos pessoais neste primeiro contato.</p></div>
  <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
  <label className="consent"><input type="checkbox" name="consent" required /><span>Li a <Link to="/politica-de-privacidade">Política de Privacidade</Link> e concordo com o tratamento dos meus dados para atendimento à solicitação de contato.</span></label>
  {error && <p role="alert" className="form-error">{error}</p>}
  <Button variant="editorial" className="w-full" type="submit" disabled={pending}>{pending ? <><Loader2 className="animate-spin" />Enviando solicitação…</> : <>Enviar solicitação de contato<ArrowUpRight /></>}</Button>
  <p className="fine mt-4 flex items-center justify-center gap-2"><LockKeyhole size={12} />Seus dados são tratados com cuidado e confidencialidade.</p>
  <p className="fine mt-4">O envio do formulário não estabelece relação advogado-cliente nem representa garantia de aceitação ou resultado da demanda.</p>
 </form>;
}
