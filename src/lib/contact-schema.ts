import { z } from 'zod';
export const subjects = ['Negativa de cobertura de plano de saúde','Reajuste de plano de saúde','Problemas com reembolso médico','Cobrança indevida','Problemas com energia ou água','Negativação indevida','Conta de Instagram suspensa ou bloqueada','Atraso na expedição de diploma','Outro assunto relacionado às áreas atendidas'] as const;
export const contactSchema = z.object({
 requestId:z.string().uuid(), name:z.string().trim().min(2,'Informe seu nome completo.').max(100),
 whatsapp:z.string().transform(v=>v.replace(/\D/g,'')).pipe(z.string().regex(/^\d{10,11}$/,'Informe um WhatsApp com DDD válido.')),
 email:z.string().trim().email('Informe um e-mail válido.').max(255), subject:z.enum(subjects,{errorMap:()=>({message:'Selecione o assunto.'})}),
 message:z.string().trim().max(1500,'Use até 1.500 caracteres.'), consent:z.literal(true,{errorMap:()=>({message:'É necessário aceitar a Política de Privacidade.'})}),
 utm:z.record(z.enum(['utm_source','utm_medium','utm_campaign','utm_term','utm_content']),z.string().max(200)).default({}),
 website:z.string().max(0).default(''),
});
export function maskWhatsapp(value:string) { const n=value.replace(/\D/g,'').slice(0,11); return n.length<=2?n:n.length<=7?`(${n.slice(0,2)}) ${n.slice(2)}`:`(${n.slice(0,2)}) ${n.slice(2,n.length-4)}-${n.slice(-4)}`; }
