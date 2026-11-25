import { Star } from 'lucide-react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';

// Replace these entries with owner-approved testimonials; add entries here to extend the carousel.
const testimonials = [
  { id: 'client-1', text: 'Depoimento do cliente', name: 'Nome do cliente' },
  { id: 'client-2', text: 'Depoimento do cliente', name: 'Nome do cliente' },
  { id: 'client-3', text: 'Depoimento do cliente', name: 'Nome do cliente' },
];

export function Testimonials() {
  return (
    <section id="depoimentos" className="section section-alt">
      <div className="container">
        <div className="section-heading center">
          <span className="eyebrow">DEPOIMENTOS</span>
          <h2>O que dizem os clientes</h2>
        </div>
        <Carousel opts={{ align: 'start', loop: true }} aria-label="Depoimentos de clientes">
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={testimonial.id} className="md:basis-1/3" aria-label={`Depoimento ${index + 1} de ${testimonials.length}`}>
                <article className="testimonial-card">
                  <div className="testimonial-stars" aria-label="5 estrelas">
                    {Array.from({ length: 5 }, (_, star) => <Star key={star} size={18} fill="currentColor" strokeWidth={1.4} />)}
                  </div>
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