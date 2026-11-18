import { createServerFn } from '@tanstack/react-start';
import { contactSchema } from './contact-schema';
export const submitContact = createServerFn({method:'POST'})
 .inputValidator((input:unknown)=>contactSchema.parse(input))
 .handler(async ({data})=>{
  const {supabaseAdmin}=await import('@/integrations/supabase/client.server');
  const {error}=await supabaseAdmin.from('contact_submissions').upsert({request_id:data.requestId,name:data.name,whatsapp:data.whatsapp,email:data.email,subject:data.subject,message:data.message,consent:data.consent,utm:data.utm},{onConflict:'request_id',ignoreDuplicates:true});
  if(error) throw new Error('Não foi possível enviar sua solicitação. Tente novamente.');
  return {success:true};
 });
