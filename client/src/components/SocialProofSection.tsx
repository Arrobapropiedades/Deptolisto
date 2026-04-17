import { Star } from 'lucide-react';

export default function SocialProofSection() {
  const testimonials = [
    {
      name: 'María Fernanda G.',
      role: 'Corredora de Propiedades',
      text: 'Mi contacto de confianza. Siempre puntuales y profesionales.',
      rating: 5
    },
    {
      name: 'Carlos M.',
      role: 'Propietario',
      text: 'Recuperé mi garantía completa. ¡Impecable!',
      rating: 5
    },
    {
      name: 'Juan P.',
      role: 'Administrador',
      text: 'Transformaron el depto en 4 horas. Excelente servicio.',
      rating: 5
    }
  ];

  return (
    <section className="bg-white py-8 border-b border-gray-200">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Contador */}
          <div className="text-center md:text-left flex-shrink-0">
            <p className="text-4xl font-bold text-[#1B365D] font-poppins">+247</p>
            <p className="text-gray-600 font-medium">Departamentos transformados</p>
          </div>

          {/* Testimonios */}
          <div className="flex-1 space-y-3">
            {testimonials.map((testimonial, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="flex gap-1 flex-shrink-0 mt-1">
                  {[...Array(testimonial.rating)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-[#FF671F] text-[#FF671F]" />
                  ))}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-700 font-medium">"{testimonial.text}"</p>
                  <p className="text-xs text-gray-500 mt-1">— {testimonial.name}, {testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
