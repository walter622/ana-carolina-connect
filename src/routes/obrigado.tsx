import { useEffect } from 'react';
import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowLeft, ArrowUpRight, Check, CheckCircle2, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ConsentNotice, Footer, Header } from '@/components/site-shell';
import { consumeLeadConversion } from '@/lib/conversion';
import { getWhatsAppUrl, siteConfig, trackEvent } from '@/lib/site-config';

const title = 'Obrigada pelo contato | Dra. Ana Carolina Nogueira';
const description = 'Sua solicitação de contato foi recebida. Confira os próximos passos e, se preferir, fale diretamente pelo WhatsApp.';
const whatsappMessage = 'Olá, Dra. Ana Carolina! Acabei de preencher o formulário no site e gostaria de falar sobre meu atendimento.';

export const Route = createFileRoute('/obrigado')({
 head: () => ({
  meta: [
   { title },
   { name: 'description', content: description },
   { property: 'og:title', content: title },
   { property: 'og:description', content: description },
   { property: 'og:type', content: 'website' },
   { name: 'twitter:card', content: 'summary_large_image' },
   { name: 'robots', content: 'noindex, nofollow' },
   ...(siteConfig.canonicalOrigin ? [{ property: 'og:url', content: `${siteConfig.canonicalOrigin}/obrigado` }] : []),
  ],
  links: siteConfig.canonicalOrigin ? [{ rel: 'canonical', href: `${siteConfig.canonicalOrigin}/obrigado` }] : [],
 }),
 component: ThankYouPage,
});

const nextSteps = [
 ['Análise inicial', 'A Dra. Ana Carolina irá conhecer as informações que você enviou.'],
 ['Retorno do atendimento', 'O contato será feito pelos dados informados no formulário.'],
 ['Conversa pelo WhatsApp', 'Se preferir, você pode iniciar a conversa agora pelo botão abaixo.'],
];

function ThankYouPage() {
 useEffect(() => {
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  const scrollFrame = window.requestAnimationFrame(() => window.scrollTo({ top: 0, left: 0, behavior: 'instant' }));
  const recordConversion = () => {
   if (window.localStorage.getItem('analytics-consent') === 'accepted' && consumeLeadConversion()) trackEvent('lead_conversion');
  };
  recordConversion();
  window.addEventListener('analytics-consent-change', recordConversion);
  return () => {
   window.cancelAnimationFrame(scrollFrame);
   window.removeEventListener('analytics-consent-change', recordConversion);
  };
 }, []);

 const whatsappUrl = getWhatsAppUrl(whatsappMessage);

 return <div><Header /><main className="thank-you-main"><section className="thank-you-section"><div className="container"><div className="thank-you-card">
  <div className="thank-you-check" aria-hidden="true"><CheckCircle2 /></div>
  <h1>Obrigada pelo seu contato.</h1>
  <p className="thank-you-lead">Sua solicitação foi recebida. Agora, estes são os próximos passos do atendimento.</p>
  <div className="next-steps" aria-label="Próximos passos">{nextSteps.map(([stepTitle, text], index) => <article className="next-step" key={stepTitle}><span className="next-step-number"><Check aria-hidden="true" />{String(index + 1).padStart(2, '0')}</span><div><h2>{stepTitle}</h2><p>{text}</p></div></article>)}</div>
  {whatsappUrl && <Button variant="editorial" size="lg" className="thank-you-whatsapp" asChild><a href={whatsappUrl} target="_blank" rel="noreferrer" onClick={() => trackEvent('whatsapp_click')}><MessageCircle />Conversar pelo WhatsApp<ArrowUpRight /></a></Button>}
  <Link to="/" className="thank-you-back"><ArrowLeft />Voltar para a página inicial</Link>
  <p className="fine thank-you-disclaimer">O envio do formulário não estabelece relação advogado-cliente nem representa garantia de aceitação ou resultado da demanda.</p>
 </div></div></section></main><Footer /><ConsentNotice /></div>;
}
