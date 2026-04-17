import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { ChevronDown } from 'lucide-react';

interface FAQItem {
  category: string;
  question: string;
  answer: string;
  icon?: string;
}

export default function FAQSection() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const faqItems: FAQItem[] = [
    // GARANTÍA
    {
      category: 'Garantía',
      question: '¿Qué pasa si no quedo satisfecho con el servicio?',
      answer: 'Ofrecemos una garantía de 30 días. Si no estás 100% satisfecho dentro de 48 horas después del servicio, volvemos sin costo adicional para corregir lo que necesites. Si aún así no estás conforme, devolvemos tu dinero íntegramente. Tu satisfacción es nuestra prioridad.'
    },
    {
      category: 'Garantía',
      question: '¿La garantía cubre todos los tipos de daño o suciedad?',
      answer: 'Sí, nuestra garantía cubre cualquier área que no haya sido limpiada según nuestros estándares profesionales. Esto incluye manchas, polvo, moho, óxido y acumulación de suciedad. Lo único que no cubrimos son daños estructurales previos o reparaciones que requieran materiales especiales (pintura, reparación de azulejos, etc.).'
    },
    {
      category: 'Garantía',
      question: '¿Cómo hago válida la garantía?',
      answer: 'Es muy simple: (1) Contacta a nuestro equipo dentro de 48 horas con fotos o descripción del área, (2) Revisamos y confirmamos que está fuera de nuestros estándares, (3) Agendamos una revisita sin costo o procesamos el reembolso. No hay trámites complicados ni excusas.'
    },
    {
      category: 'Garantía',
      question: '¿Puedo recuperar mi fianza/depósito con tu servicio?',
      answer: 'Sí, ese es nuestro objetivo principal. Realizamos una limpieza profunda que cumple con los estándares más exigentes de propietarios e inmobiliarias. Incluimos un reporte fotográfico digital que documenta el estado final, lo que te da respaldo legal en caso de disputa sobre el depósito.'
    },
    {
      category: 'Garantía',
      question: '¿Qué sucede si el propietario aún retiene parte de mi fianza después de tu limpieza?',
      answer: 'Ese es un caso raro, pero si ocurre, te proporcionamos documentación completa (fotos, reporte profesional) para que puedas disputar la retención legalmente. Además, ofrecemos asesoría sobre cómo proceder. Nuestro reporte fotográfico es admisible en mediación.'
    },

    // TIEMPO
    {
      category: 'Tiempo',
      question: '¿Cuánto tiempo tarda la limpieza?',
      answer: 'Depende del tamaño y estado del departamento: Studio/1 dorm: 3-4 horas | 2 dorm: 4-5 horas | 3+ dorm: 5-7 horas. Esto incluye limpieza profunda, desinfección y home staging básico. Podemos acelerar el proceso si es urgente, aunque puede afectar ligeramente la calidad.'
    },
    {
      category: 'Tiempo',
      question: '¿Puedo agendar una limpieza para mañana?',
      answer: 'Tenemos disponibilidad limitada, pero sí. Si contactas antes de las 2 PM, podemos agendar para el día siguiente en la mayoría de los casos. Para urgencias extremas (hoy mismo), contáctanos directamente por WhatsApp y evaluaremos si es posible. Hay un costo adicional por servicio de emergencia.'
    },
    {
      category: 'Tiempo',
      question: '¿Qué pasa si la limpieza toma más tiempo del estimado?',
      answer: 'Nuestras estimaciones incluyen un buffer de 30 minutos. Si el departamento está en peor estado de lo esperado, te contactamos para informarte. No hay costo adicional por tiempo extra si la suciedad era mayor a la descrita inicialmente. Transparencia total.'
    },
    {
      category: 'Tiempo',
      question: '¿Puedo estar presente durante la limpieza?',
      answer: 'Sí, puedes estar presente. Muchos clientes lo prefieren. Sin embargo, recomendamos que nos dejes trabajar sin interrupciones para garantizar eficiencia y calidad. Si necesitas estar presente, avísanos con anticipación.'
    },
    {
      category: 'Tiempo',
      question: '¿Cuándo recibiré el reporte fotográfico?',
      answer: 'Dentro de 24 horas después de completar el servicio. Te lo enviamos por email con todas las fotos organizadas por área (cocina, baños, sala, dormitorios, etc.). Puedes descargarlas y usarlas como evidencia para tu propietario o inmobiliaria.'
    },

    // CALIDAD
    {
      category: 'Calidad',
      question: '¿Qué diferencia a Depto Listo de otras empresas de limpieza?',
      answer: 'Tres cosas: (1) Especialización: Solo limpieza inmobiliaria, no general. Conocemos exactamente qué buscan propietarios e inmobiliarias. (2) Estándares profesionales: Usamos productos certificados y técnicas de limpieza profunda que otros no aplican. (3) Documentación: Reporte fotográfico digital que te protege legalmente.'
    },
    {
      category: 'Calidad',
      question: '¿Qué productos utilizan? ¿Son seguros?',
      answer: 'Usamos productos de limpieza profesionales certificados, ecológicos y seguros. Todos son aprobados por organismos de salud. No usamos químicos tóxicos ni dañinos para el ambiente. Si tienes alergias o sensibilidades específicas, avísanos y adaptamos nuestros productos.'
    },
    {
      category: 'Calidad',
      question: '¿Limpian áreas que otros servicios ignoran?',
      answer: 'Sí, ese es nuestro diferencial. Limpiamos: rieles de ventanas, campanas de cocina, interior de refrigerador, armarios, detrás de muebles, rincones, molduras, vidrios (interior y exterior), y más. No dejamos nada sin limpiar.'
    },
    {
      category: 'Calidad',
      question: '¿Cómo garantizan la consistencia en la calidad?',
      answer: 'Cada equipo sigue un checklist detallado y es supervisado regularmente. Además, hacemos inspecciones de calidad antes de entregar. Si algo no cumple nuestros estándares, lo corregimos inmediatamente. Nuestro equipo está entrenado y certificado.'
    },
    {
      category: 'Calidad',
      question: '¿Qué pasa con manchas difíciles o moho?',
      answer: 'Aplicamos técnicas especializadas para manchas persistentes. Para moho, usamos tratamientos antimicóticos profesionales. Si una mancha es imposible de remover (daño permanente del material), te lo informamos con honestidad y documentamos en el reporte. No prometemos milagros, pero sí el máximo esfuerzo.'
    },
    {
      category: 'Calidad',
      question: '¿Hacen home staging? ¿Qué incluye?',
      answer: 'Sí. El home staging básico incluye: aromatización profesional, organización estética, iluminación óptima, y pequeños detalles que hacen el espacio más atractivo. El premium incluye además: redecoración de espacios, ajustes de muebles, y styling fotográfico. Ambos aumentan el valor percibido del departamento.'
    },

    // GENERAL
    {
      category: 'General',
      question: '¿Cómo puedo obtener un presupuesto?',
      answer: 'Usa nuestro cotizador en línea (toma 2 minutos) o contáctanos directamente por WhatsApp/email. Para un presupuesto más preciso, podemos hacer una inspección virtual por video. No hay costo por cotización.'
    },
    {
      category: 'General',
      question: '¿Qué métodos de pago aceptan?',
      answer: 'Aceptamos: transferencia bancaria, tarjeta de crédito/débito, y efectivo. Ofrecemos descuento del 5% por pago anticipado. Para empresas, ofrecemos facturación y términos de pago especiales.'
    },
    {
      category: 'General',
      question: '¿Trabajan en fines de semana o festivos?',
      answer: 'Sí, trabajamos sábados y domingos con disponibilidad limitada. Festivos también, pero con costo adicional del 25%. Contáctanos con anticipación para confirmar disponibilidad.'
    },
    {
      category: 'General',
      question: '¿Puedo cancelar o reprogramar mi reserva?',
      answer: 'Sí. Cancelaciones con 48 horas de anticipación: reembolso completo. Entre 24-48 horas: 50% de reembolso. Menos de 24 horas: sin reembolso. Reprogramaciones son gratis si se hacen con al menos 48 horas de anticipación.'
    },

    {
      category: 'Servicios',
      question: '¿La limpieza incluye limpieza de alfombras?',
      answer: 'No, la limpieza profunda estándar no incluye limpieza de alfombras. Esto es un servicio adicional especializado. Si tu departamento tiene alfombras y deseas que las limpiemos, contáctanos para un presupuesto separado. Ofrecemos limpieza profesional con máquinas de vapor de alta potencia.'
    },
    {
      category: 'Servicios',
      question: '¿Qué otros servicios adicionales ofrecen?',
      answer: 'Además de la limpieza profunda, ofrecemos: (1) Limpieza de alfombras con vapor profesional, (2) Reporte fotográfico digital mejorado, (3) Home staging premium, (4) Desinfección antimicrobiana especializada, (5) Limpieza de vidrios exterior, (6) Tratamiento de moho y humedad. Cada uno tiene costo adicional.'
    },
    {
      category: 'Servicios',
      question: '¿Cuánto cuesta la limpieza de alfombras?',
      answer: 'La limpieza de alfombras se cobra por metro cuadrado: $8.000 por m² con máquina de vapor profesional. Incluye desodorización y secado rápido. Para presupuestos exactos, necesitamos conocer el área total de alfombra. Mínimo $40.000 por servicio.'
    },

    {
      category: 'Horarios',
      question: '¿Cuál es tu horario de atención?',
      answer: 'Nuestro horario de servicio es de 8:00 AM a 4:00 PM, de lunes a viernes. Sábados y domingos trabajamos con disponibilidad limitada. Festivos también, con costo adicional del 25%. Contáctanos con anticipación para confirmar disponibilidad fuera del horario regular.'
    },
    {
      category: 'Horarios',
      question: '¿Puedo agendar un servicio para hoy o mañana?',
      answer: 'No. Requerimos un mínimo de 16 horas de antelación para agendar cualquier servicio. Esto nos permite preparar el equipo, coordinar al personal y garantizar calidad. Si tienes una urgencia extrema, contáctanos directamente por WhatsApp y evaluaremos opciones especiales con costo adicional.'
    },
    {
      category: 'Horarios',
      question: '¿Puedo agendar fuera del horario 8 AM - 4 PM?',
      answer: 'Generalmente no. Nuestro horario estándar es 8:00 AM a 4:00 PM. Sin embargo, para casos especiales (mudanzas urgentes, transacciones inmobiliarias con plazos ajustados), podemos evaluar servicios fuera de horario con costo adicional del 50%. Contáctanos directamente para solicitar.'
    }
  ];

  const categories = ['Garantía', 'Tiempo', 'Calidad', 'General', 'Servicios', 'Horarios'];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1B365D] mb-4 font-poppins">Preguntas Frecuentes</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">Resolvemos tus dudas sobre garantía, tiempo, calidad y más. Si no encuentras tu respuesta, contáctanos directamente.</p>
        </div>

        {/* Tabs por Categoría */}
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-wrap gap-2 mb-8 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                className="px-6 py-2 rounded-full font-semibold transition border-2"
                style={{
                  borderColor: '#FF671F',
                  backgroundColor: '#FF671F',
                  color: 'white'
                }}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Accordion */}
          <div className="space-y-4">
            {faqItems.map((item, index) => (
              <Card
                key={index}
                className="border-0 shadow-md hover:shadow-lg transition overflow-hidden"
              >
                <button
                  onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
                  className="w-full px-6 py-4 flex items-start justify-between bg-white hover:bg-gray-50 transition"
                >
                  <div className="text-left flex-1">
                    <div className="inline-block px-3 py-1 bg-[#FF671F] text-white text-xs font-bold rounded-full mb-2">
                      {item.category}
                    </div>
                    <h3 className="text-lg font-semibold text-[#1B365D] text-left">{item.question}</h3>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-[#FF671F] flex-shrink-0 ml-4 transition-transform ${
                      expandedIndex === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {expandedIndex === index && (
                  <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
                    <p className="text-gray-700 leading-relaxed">{item.answer}</p>
                  </div>
                )}
              </Card>
            ))}
          </div>

          {/* CTA Final */}
          <div className="mt-12 bg-gradient-to-r from-[#1B365D] to-[#2A4A7C] text-white p-8 rounded-lg text-center">
            <h3 className="text-2xl font-bold mb-3 font-poppins">¿Aún tienes preguntas?</h3>
            <p className="mb-6 text-gray-200">Nuestro equipo está disponible para resolver cualquier duda. Contáctanos sin compromiso.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-3 bg-[#FF671F] hover:bg-[#E55A0F] text-white font-bold rounded-lg transition">
                📱 WhatsApp
              </button>
              <button className="px-8 py-3 border-2 border-white text-white hover:bg-white hover:text-[#1B365D] font-bold rounded-lg transition">
                📧 Email
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
