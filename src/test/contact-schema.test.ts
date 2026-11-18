import {describe,it,expect} from 'vitest';
import {contactSchema,subjects} from '@/lib/contact-schema';
const valid={requestId:'00000000-0000-4000-8000-000000000001',name:'Pessoa Teste',whatsapp:'(11) 99999-9999',email:'teste@example.com',subject:subjects[0],message:'',consent:true,utm:{utm_source:'google'}};
describe('Contact input rules',()=>{
 it('requires LGPD consent instead of accepting an unchecked checkbox',()=>{expect(contactSchema.safeParse({...valid,consent:false}).success).toBe(false);});
 it('requires name',()=>{expect(contactSchema.safeParse({...valid,name:''}).success).toBe(false);});
 it('requires a Brazilian phone with DDD',()=>{expect(contactSchema.safeParse({...valid,whatsapp:'99999-9999'}).success).toBe(false);expect(contactSchema.parse(valid).whatsapp).toBe('11999999999');});
 it('requires a valid email',()=>{expect(contactSchema.safeParse({...valid,email:'invalid'}).success).toBe(false);});
 it('requires a listed subject',()=>{expect(contactSchema.safeParse({...valid,subject:''}).success).toBe(false);expect(subjects).toContain('Conta de Instagram suspensa ou bloqueada');expect(subjects).toContain('Atraso na expedição de diploma');});
 it('preserves supplied UTM parameters',()=>{expect(contactSchema.parse(valid).utm).toEqual({utm_source:'google'});});
 it('rejects overlong descriptions and bot fields',()=>{expect(contactSchema.safeParse({...valid,message:'x'.repeat(1501)}).success).toBe(false);expect(contactSchema.safeParse({...valid,website:'spam'}).success).toBe(false);});
});
