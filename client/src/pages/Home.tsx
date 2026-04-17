import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { ChevronDown, CheckCircle2, MapPin, Clock, Shield, Sparkles, Phone, Mail, MessageCircle } from 'lucide-react';
import GalleryBeforeAfter from '@/components/GalleryBeforeAfter';
import SocialProofSection from '@/components/SocialProofSection';
import BookingFormProgressive from '@/components/BookingFormProgressive';
import GuaranteeSection from '@/components/GuaranteeSection';
import FAQSection from '@/components/FAQSection';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'quote' | 'booking'>('quote');
  const [departmentType, setDepartmentType] = useState<string>('');
  const [roomCount, setRoomCount] = useState<string>('');
  const [serviceType, setServiceType] = useState<string>('');
  const [includePhotos, setIncludePhotos] = useState(false);
  const [includeStaging, setIncludeStaging] = useState(false);
  const [quote, setQuote] = useState<number | null>(null);

  const calculateQuote = () => {
    if (!departmentType || !roomCount || !serviceType) return;
    
    const basePrices: Record<string, number> = {
      studio: 45000,
      '1bed': 55000,
      '2bed': 65000,
      '3bed': 80000,
      '4bed': 100000
    };

    const serviceMultiplier: Record<string, number> = {
      standard: 1,
      deep: 1.5,
      premium: 2
    };

    let basePrice = basePrices[departmentType] || 0;
    let total = basePrice * (serviceMultiplier[serviceType] || 1);

    if (includePhotos) total += 15000;
    if (includeStaging) total += 20000;

    setQuote(total);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-16 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-[#1B365D] rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">D</span>
            </div>
            <h1 className="text-2xl font-bold text-[#1B365D]">Depto Listo</h1>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#servicios" className="text-[#1B365D] hover:text-[#FF671F] transition">Servicios</a>
            <a href="#como-funciona" className="text-[#1B365D] hover:text-[#FF671F] transition">Cómo Funciona</a>
            <a href="#garantia" className="text-[#1B365D] hover:text-[#FF671F] transition">Garantía</a>
            <a href="#cotizador" className="text-[#1B365D] hover:text-[#FF671F] transition">Cotizador</a>
          </nav>
          <Button className="bg-[#FF671F] hover:bg-[#E55A0F] text-white">Contactar</Button>
        </div>
      </header>

      {/* Hero Section - MEJORA #2: CTA Mejorado */}
      <section className="bg-gradient-to-br from-[#1B365D] to-[#2A4A7C] text-white py-20 md:py-32 mt-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 font-poppins">Tu departamento impecable y listo para su próximo capítulo</h2>
            <p className="text-lg md:text-xl mb-8 text-gray-100">Especialistas en limpieza profunda para pre-venta, maximiza el valor de tu propiedad. O para fin de arriendo y recupera tu garantía sin estrés.</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-[#FF671F] hover:bg-[#E55A0F] text-white py-8 px-8 text-lg font-bold animate-pulse-custom shadow-2xl hover:shadow-3xl transition-all">
                🎯 Agendar Ahora - 20% Descuento
              </Button>
              <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-[#1B365D] py-8 px-8 text-lg font-bold">
                📱 WhatsApp
              </Button>
            </div>
            <p className="text-sm text-gray-200 mt-6">✓ Solo 3 cupos disponibles esta semana</p>
          </div>
        </div>
      </section>

      {/* CTA Flotante en móvil - MEJORA #2 */}
      <div className="fixed bottom-4 left-4 right-4 z-30 md:hidden">
        <Button className="w-full bg-[#FF671F] hover:bg-[#E55A0F] text-white py-6 text-lg font-bold shadow-2xl">
          Agendar Ahora - 20% Descuento
        </Button>
      </div>

      {/* Prueba Social Inmediata - MEJORA #3 */}
      <SocialProofSection />

      {/* Sección de Dolores */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl font-bold text-center text-[#1B365D] mb-4 font-poppins">¿Entregar o vender un departamento te quita el sueño?</h3>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">Resolvemos los problemas más comunes en transacciones inmobiliarias</p>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Shield,
                title: '¿Miedo a perder la garantía?',
                desc: 'Eliminamos el riesgo de descuentos en la garantía por falta de aseo.'
              },
              {
                icon: Clock,
                title: '¿Poco tiempo para limpiar?',
                desc: 'Nos encargamos de todo mientras tú te enfocas en tu mudanza o venta.'
              },
              {
                icon: Sparkles,
                title: '¿Calidad deseada?',
                desc: 'Limpiamos lo que otros olvidan (rieles, campanas, rincones).'
              }
            ].map((item, i) => (
              <Card key={i} className="p-8 border-0 shadow-md hover:shadow-lg transition">
                <item.icon className="w-12 h-12 text-[#FF671F] mb-4" />
                <h4 className="text-xl font-bold text-[#1B365D] mb-3 font-poppins">{item.title}</h4>
                <p className="text-gray-600">{item.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Nuestra Solución */}
      <section id="como-funciona" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl font-bold text-center text-[#1B365D] mb-4 font-poppins">Más que una limpieza, una preparación estratégica</h3>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">El método Depto Listo incluye</p>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              {
                title: 'Limpieza Profunda Certificada',
                desc: 'Desinfección y aseo detallado de cada rincón con productos de calidad.'
              },
              {
                title: 'Reporte Fotográfico Digital',
                desc: 'Pruebas del "Antes y Después" para tu tranquilidad y respaldo documental.'
              },
              {
                title: 'Garantía de Cero Disputas',
                desc: 'Si no estás conforme, volvemos sin costo adicional para corregirlo.'
              },
              {
                title: 'Home Staging Básico',
                desc: 'Detalles que enamoran: aromatización profesional y orden estético.'
              }
            ].map((item, i) => (
              <div key={i} className="flex gap-4">
                <CheckCircle2 className="w-6 h-6 text-[#FF671F] flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-[#1B365D] mb-2 font-poppins">{item.title}</h4>
                  <p className="text-gray-600 text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cotizador y Formulario */}
      <section id="cotizador" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl font-bold text-center text-[#1B365D] mb-12 font-poppins">Cotiza tu servicio o reserva ahora</h3>
          
          <div className="max-w-4xl mx-auto">
            {/* Tabs */}
            <div className="flex gap-4 mb-8 border-b border-gray-200">
              <button
                onClick={() => setActiveTab('quote')}
                className={`pb-4 px-6 font-semibold transition ${
                  activeTab === 'quote'
                    ? 'text-[#FF671F] border-b-2 border-[#FF671F]'
                    : 'text-gray-600 hover:text-[#1B365D]'
                }`}
              >
                Cotizador de Precios
              </button>
              <button
                onClick={() => setActiveTab('booking')}
                className={`pb-4 px-6 font-semibold transition ${
                  activeTab === 'booking'
                    ? 'text-[#FF671F] border-b-2 border-[#FF671F]'
                    : 'text-gray-600 hover:text-[#1B365D]'
                }`}
              >
                Reservar Servicio
              </button>
            </div>

            {/* Cotizador */}
            {activeTab === 'quote' && (
              <Card className="p-8 border-0 shadow-lg">
                <div className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <Label className="text-[#1B365D] font-semibold mb-2 block">Tipo de Departamento</Label>
                      <Select value={departmentType} onValueChange={setDepartmentType}>
                        <SelectTrigger className="border-gray-300">
                          <SelectValue placeholder="Selecciona..." />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="studio">Studio</SelectItem>
                          <SelectItem value="1bed">1 Dormitorio</SelectItem>
                          <SelectItem value="2bed">2 Dormitorios</SelectItem>
                          <SelectItem value="3bed">3 Dormitorios</SelectItem>
                          <SelectItem value="4bed">4+ Dormitorios</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label className="text-[#1B365D] font-semibold mb-2 block">Tipo de Servicio</Label>
                      <Select value={serviceType} onValueChange={setServiceType}>
                        <SelectTrigger className="border-gray-300">
                          <SelectValue placeholder="Selecciona..." />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="standard">Limpieza Estándar</SelectItem>
                          <SelectItem value="deep">Limpieza Profunda</SelectItem>
                          <SelectItem value="premium">Limpieza Premium + Staging</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="photos"
                        checked={includePhotos}
                        onCheckedChange={(checked) => setIncludePhotos(checked as boolean)}
                      />
                      <Label htmlFor="photos" className="cursor-pointer">+ Reporte Fotográfico Digital ($15.000)</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="staging"
                        checked={includeStaging}
                        onCheckedChange={(checked) => setIncludeStaging(checked as boolean)}
                      />
                      <Label htmlFor="staging" className="cursor-pointer">+ Home Staging Básico ($20.000)</Label>
                    </div>
                  </div>

                  <Button
                    onClick={calculateQuote}
                    className="w-full bg-[#FF671F] hover:bg-[#E55A0F] text-white py-6 text-lg font-bold"
                  >
                    Calcular Precio
                  </Button>

                  {quote && (
                    <div className="bg-[#1B365D] text-white p-6 rounded-lg text-center">
                      <p className="text-sm text-gray-200 mb-2">Precio Total Estimado:</p>
                      <p className="text-4xl font-bold font-poppins">${quote.toLocaleString('es-CL')}</p>
                      <Button className="w-full mt-4 bg-[#FF671F] hover:bg-[#E55A0F]">Agendar Ahora</Button>
                    </div>
                  )}
                </div>
              </Card>
            )}

            {/* Formulario Progresivo - MEJORA #4 */}
            {activeTab === 'booking' && (
              <BookingFormProgressive />
            )}
          </div>
        </div>
      </section>

      {/* Galería Antes y Después */}
      <section id="galeria" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl font-bold text-center text-[#1B365D] mb-4 font-poppins">Galería de Transformaciones</h3>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">Mira cómo transformamos departamentos descuidados en espacios impecables y listos para vender o arrendar</p>
          
          <div className="max-w-4xl mx-auto">
            <GalleryBeforeAfter
              items={[
                {
                  before: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663566457597/HRKdy6jm48kMWUwbAEnvcS/antes-cocina-desordenada-SjbXw6hx7Zsy6CNroN2wSN.png',
                  after: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663566457597/HRKdy6jm48kMWUwbAEnvcS/despues-cocina-impecable-iuKmmMSDjoysrzPChygTgi.webp',
                  title: 'Cocina Transformada',
                  description: 'De una cocina desordenada y manchada a un espacio impecable y reluciente, perfecto para presentar.'
                },
                {
                  before: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663566457597/HRKdy6jm48kMWUwbAEnvcS/antes-sala-desordenada-QicKEziGESVJa4UZcjEkEs.png',
                  after: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663566457597/HRKdy6jm48kMWUwbAEnvcS/despues-sala-luminosa-4wv8A5ipiUHfFyR4pFiELB.webp',
                  title: 'Sala Luminosa',
                  description: 'Una sala oscura y desatendida se convierte en un espacio acogedor, luminoso y moderno.'
                },
                {
                  before: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663566457597/HRKdy6jm48kMWUwbAEnvcS/antes-bano-sucio-kr7DFjR7YTFUH6yHitKPVb.png',
                  after: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663566457597/HRKdy6jm48kMWUwbAEnvcS/despues-bano-impecable-fYzLdyF6xpnGaKnkVSs28K.webp',
                  title: 'Baño Impecable',
                  description: 'Un baño descuidado y con moho se transforma en un espacio higiénico, fresco y profesional.'
                }
              ]}
            />
          </div>
        </div>
      </section>

      {/* Garantía Visible - MEJORA #5 */}
      <GuaranteeSection />

      {/* Testimonios */}
      <section id="garantia" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl font-bold text-center text-[#1B365D] mb-12 font-poppins">Lo que dicen nuestros clientes</h3>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              {
                name: 'María Fernanda G.',
                role: 'Corredora de Propiedades',
                text: 'Mi contacto de confianza. Siempre puntuales y profesionales. Mis clientes quedan encantados.',
                rating: 5
              },
              {
                name: 'Carlos M.',
                role: 'Propietario',
                text: 'Recuperé mi garantía completa. El trabajo fue impecable y rápido.',
                rating: 5
              }
            ].map((testimonial, i) => (
              <Card key={i} className="p-6 border-0 shadow-md">
                <div className="flex gap-1 mb-3">
                  {[...Array(testimonial.rating)].map((_, j) => (
                    <span key={j} className="text-[#FF671F]">★</span>
                  ))}
                </div>
                <p className="text-gray-700 mb-4">"{testimonial.text}"</p>
                <div>
                  <p className="font-bold text-[#1B365D]">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <FAQSection />

      {/* Footer */}
      <footer className="bg-[#1B365D] text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-bold mb-4">Depto Listo</h4>
              <p className="text-sm text-gray-300">Limpieza profesional para transacciones inmobiliarias.</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Servicios</h4>
              <ul className="text-sm text-gray-300 space-y-2">
                <li><a href="#" className="hover:text-[#FF671F]">Limpieza Estándar</a></li>
                <li><a href="#" className="hover:text-[#FF671F]">Limpieza Profunda</a></li>
                <li><a href="#" className="hover:text-[#FF671F]">Home Staging</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Contacto</h4>
              <ul className="text-sm text-gray-300 space-y-2">
                <li className="flex items-center gap-2"><Phone className="w-4 h-4" /> +56 9 XXXX XXXX</li>
                <li className="flex items-center gap-2"><Mail className="w-4 h-4" /> info@deptolisto.cl</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Síguenos</h4>
              <ul className="text-sm text-gray-300 space-y-2">
                <li><a href="#" className="hover:text-[#FF671F]">Instagram</a></li>
                <li><a href="#" className="hover:text-[#FF671F]">Facebook</a></li>
                <li><a href="#" className="hover:text-[#FF671F]">WhatsApp</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 text-center text-sm text-gray-300">
            <p>&copy; 2025 Depto Listo. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
