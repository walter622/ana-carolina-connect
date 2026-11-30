import { Quote } from 'lucide-react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';

// Replace these entries only with owner-approved testimonials; add entries here to extend the carousel.
const testimonials = [
  {
    id: 'naiara-izidoro',
    text: 'Minha experiência com o atendimento foi excelente! Sou muito grata por todo o acompanhamento, dedicação, atenção e profissionalismo. Sempre me senti acolhida, respeitada e segura, principalmente pela clareza das explicações e pela disponibilidade em esclarecer minhas dúvidas. Admiro muito seu comprometimento e a forma humana e responsável com que conduz seu trabalho. Agradeço imensamente por todo o suporte e cuidado ao longo dessa jornada. É uma profissional que transmite confiança e que recomendo de coração!',
    name: 'Naiara Izidoro',
  },
  {
    id: 'cibele-dourado-giuntini',
    text: 'Com toda a certeza indico o trabalho da Dra. Ana Carolina Nogueira, pois ela me ajudou da forma mais tranquila possível em um momento que estive em maior sensibilidade, pois tive problemas com meu plano de saúde enquanto grávida. Estavam me impondo carências para o parto, para exames e consultas de pré natal, já que ao invés de portabilidade, a corretora cancelou meu plano nos enganando..a dra Ana Carolina lidou com tudo de uma forma rápida, minuciosa e eficiente, para quando chegasse o momento do parto não nos preocupássemos com nada.. e assim foi, deu tudo certo. Sempre muito cautelosa, atenciosa e paciente! Obrigada por tudo, dra!',
    name: 'Cibele Dourado Giuntini',
  },
  {
    id: 'caroline-n-pereira',
    text: 'Atendimento, agilidade, preocupação, profissionalismo, encontrei tudo em uma única profissional, melhor experiência que tive!',
    name: 'Caroline N Pereira',
  },
];

export function Testimonials() {
  return (
    <section id="depoimentos" className="section section-alt">
      <div className="container">
        <div className="section-heading center">
          <h2>O que dizem os clientes</h2>
        </div>
        <Carousel opts={{ align: 'start', loop: true }} aria-label="Depoimentos de clientes">
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={testimonial.id} className="md:basis-1/3" aria-label={`Depoimento ${index + 1} de ${testimonials.length}`}>
                <article className="testimonial-card">
                  <Quote className="testimonial-quote" size={28} strokeWidth={1.2} aria-hidden="true" />
                  <p className="testimonial-text">{testimonial.text}</p>
                  <p className="testimonial-name">{testimonial.name}</p>
                </article>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="testimonial-navigation">
            <CarouselPrevious className="testimonial-arrow text-primary" aria-label="Depoimento anterior" title="Depoimento anterior" />
            <CarouselNext className="testimonial-arrow text-primary" aria-label="Próximo depoimento" title="Próximo depoimento" />
          </div>
        </Carousel>
      </div>
    </section>
  );
}
