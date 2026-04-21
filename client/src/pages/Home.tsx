import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ChevronDown, CheckCircle2, MapPin, Clock, Shield, Sparkles, Phone, Mail, MessageCircle } from 'lucide-react';
import GalleryBeforeAfter from '@/components/GalleryBeforeAfter';

import BookingFormProgressive from '@/components/BookingFormProgressive';
import GuaranteeSection from '@/components/GuaranteeSection';
import FAQSection from '@/components/FAQSection';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'quote' | 'booking'>('quote');
  const [bedrooms, setBedrooms] = useState<string>('');
  const [bathrooms, setBathrooms] = useState<string>('');
  const [squareMeters, setSquareMeters] = useState<string>('');
  const [quote, setQuote] = useState<number | null>(null);
  const [quoteError, setQuoteError] = useState<string>('');

  const priceStructure: Record<string, { price: number; maxM2: number }> = {
    '0-1': { price: 35000, maxM2: 30 },
    '1-1': { price: 40000, maxM2: 40 },
    '2-1': { price: 50000, maxM2: 50 },
    '2-2': { price: 65000, maxM2: 60 },
    '3-1': { price: 60000, maxM2: 60 },
    '3-2': { price: 75000, maxM2: 70 },
    '4-2': { price: 85000, maxM2: 80 },
    '4-3': { price: 100000, maxM2: 90 }
  };

  const calculateQuote = () => {
    setQuoteError('');
    
    if (!bedrooms || !bathrooms || !squareMeters) {
      setQuoteError('Por favor completa todos los campos');
      return;
    }

    const key = `${bedrooms}-${bathrooms}`;
    const config = priceStructure[key];

    if (!config) {
      setQuoteError('Combinación de habitaciones y baños no disponible');
      return;
    }

    const m2 = parseFloat(squareMeters);
    if (isNaN(m2) || m2 <= 0) {
      setQuoteError('Ingresa un valor válido de m²');
      return;
    }

    let total = config.price;

    if (m2 > config.maxM2) {
      const extraM2 = m2 - config.maxM2;
      total += extraM2 * 1000;
    }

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
            <a href="#servicios" className="text-[#1B365D] hover:text-[#1B365D] transition opacity-70 hover:opacity-100">Servicios</a>
            <a href="#como-funciona" className="text-[#1B365D] hover:text-[#1B365D] transition opacity-70 hover:opacity-100">Cómo Funciona</a>
            <a href="#garantia" className="text-[#1B365D] hover:text-[#1B365D] transition opacity-70 hover:opacity-100">Garantía</a>
            <a href="#cotizador" className="text-[#1B365D] hover:text-[#1B365D] transition opacity-70 hover:opacity-100">Cotizador</a>
          </nav>
          <Button className="bg-[#FF671F] hover:bg-[#E55A0F] text-white">Contactar</Button>
        </div>
      </header>

      {/* Urgency Banner */}
      <div className="bg-[#FF671F] text-white py-3 px-4 flex items-center justify-center gap-2 animate-pulse-custom">
        <Clock className="w-5 h-5" />
        <span className="font-semibold">Oferta Especial: 20% descuento en tu primer servicio - Válido hasta el 30 de Abril</span>
      </div>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#1B365D] to-[#2A4A7C] text-white py-20 md:py-32 mt-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 font-poppins">Tu departamento impecable y listo para su próximo capítulo</h2>
            <p className="text-lg md:text-xl mb-8 text-gray-100">Especialistas en limpieza profunda para pre-venta, maximiza el valor de tu propiedad. O para fin de arriendo y recupera tu garantía sin estrés.</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-[#FF671F] hover:bg-[#E55A0F] text-white py-8 px-8 text-lg font-bold animate-pulse-custom shadow-2xl hover:shadow-3xl transition-all">
                🎯 Agendar Ahora - 20% Descuento
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 py-8 px-8 text-lg font-bold">
                💬 WhatsApp
              </Button>
            </div>
            <p className="text-sm text-gray-300 mt-4">✓ Solo 3 cupos disponibles esta semana</p>
          </div>
        </div>
      </section>

      {/* Dolores y Soluciones */}
      <section id="servicios" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl font-bold text-center text-[#1B365D] mb-4 font-poppins">Resolvemos tus preocupaciones</h3>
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
                <item.icon className="w-12 h-12 text-[#1B365D] mb-4" />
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
                <CheckCircle2 className="w-6 h-6 text-[#1B365D] flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-[#1B365D] mb-2 font-poppins">{item.title}</h4>
                  <p className="text-gray-600 text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sección de Proceso */}
      <section id="como-funciona" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl font-bold text-center text-[#1B365D] mb-4 font-poppins">Nuestro Proceso en 5 Pasos</h3>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">Un método probado que garantiza resultados impecables</p>
          
          <div className="grid md:grid-cols-5 gap-4 max-w-6xl mx-auto">
            {[
              {
                img: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663566457597/HRKdy6jm48kMWUwbAEnvcS/proceso-inspeccion-disFpPrh2J4azpuvJeQLM8.webp',
                title: 'Inspección Inicial',
                desc: 'Evaluamos el estado del departamento'
              },
              {
                img: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663566457597/HRKdy6jm48kMWUwbAEnvcS/proceso-limpieza-cocina-icjFPr4nTypvTyRkgpUfej.webp',
                title: 'Limpieza de Cocina',
                desc: 'Desinfección profunda de electrodomésticos'
              },
              {
                img: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663566457597/HRKdy6jm48kMWUwbAEnvcS/proceso-limpieza-bano-WQpHZEwJ5KsRJtRV38TFJc.webp',
                title: 'Limpieza de Baño',
                desc: 'Sanitización completa de fixtures'
              },
              {
                img: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663566457597/HRKdy6jm48kMWUwbAEnvcS/proceso-limpieza-pisos-ZzzDZZ6MvKoWNGCDmUXzfM.webp',
                title: 'Limpieza General',
                desc: 'Pisos, muebles y espacios comunes'
              },
              {
                img: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663566457597/HRKdy6jm48kMWUwbAEnvcS/proceso-inspeccion-final-3yGe7SsGStm4UzabLXMjPT.webp',
                title: 'Inspección Final',
                desc: 'Verificación de calidad impecable'
              }
            ].map((step, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className="w-full mb-4 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition">
                  <img src={step.img} alt={step.title} className="w-full h-32 object-cover" />
                </div>
                <div className="text-center">
                  <div className="w-8 h-8 bg-[#1B365D] text-white rounded-full flex items-center justify-center mx-auto mb-2 font-bold">{i + 1}</div>
                  <h4 className="font-bold text-[#1B365D] mb-1 text-sm font-poppins">{step.title}</h4>
                  <p className="text-gray-600 text-xs">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cotizador y Formulario */}
      <section id="cotizador" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl font-bold text-center text-[#1B365D] mb-4 font-poppins">Calcula tu presupuesto</h3>
          <p className="text-center text-gray-600 mb-12">Obtén un precio exacto en segundos</p>
          
          <div className="max-w-2xl mx-auto">
            <div className="flex gap-4 mb-8 border-b border-gray-300">
              <button
                onClick={() => setActiveTab('quote')}
                className={`pb-4 font-semibold transition ${activeTab === 'quote' ? 'text-[#1B365D] border-b-2 border-[#1B365D]' : 'text-gray-600'}`}
              >
                Cotizador
              </button>
              <button
                onClick={() => setActiveTab('booking')}
                className={`pb-4 font-semibold transition ${activeTab === 'booking' ? 'text-[#1B365D] border-b-2 border-[#1B365D]' : 'text-gray-600'}`}
              >
                Agendar Servicio
              </button>
            </div>

            {/* Cotizador */}
            {activeTab === 'quote' && (
              <Card className="p-8 border-0 shadow-lg">
                <div className="space-y-6">
                  <div className="grid md:grid-cols-3 gap-6">
                    <div>
                      <Label className="text-[#1B365D] font-semibold mb-2 block">Habitaciones</Label>
                      <Select value={bedrooms} onValueChange={setBedrooms}>
                        <SelectTrigger className="border-gray-300">
                          <SelectValue placeholder="Selecciona..." />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="0">Studio/Monoambiente</SelectItem>
                          <SelectItem value="1">1 Habitación</SelectItem>
                          <SelectItem value="2">2 Habitaciones</SelectItem>
                          <SelectItem value="3">3 Habitaciones</SelectItem>
                          <SelectItem value="4">4 Habitaciones</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label className="text-[#1B365D] font-semibold mb-2 block">Baños</Label>
                      <Select value={bathrooms} onValueChange={setBathrooms}>
                        <SelectTrigger className="border-gray-300">
                          <SelectValue placeholder="Selecciona..." />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">1 Baño</SelectItem>
                          <SelectItem value="2">2 Baños</SelectItem>
                          <SelectItem value="3">3 Baños</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label className="text-[#1B365D] font-semibold mb-2 block">M² Totales</Label>
                      <Input
                        type="number"
                        placeholder="Ej: 45"
                        value={squareMeters}
                        onChange={(e) => setSquareMeters(e.target.value)}
                        className="border-gray-300"
                      />
                    </div>
                  </div>

                  {quoteError && (
                    <div className="bg-red-50 border border-red-200 text-red-700 p-3 rounded">
                      {quoteError}
                    </div>
                  )}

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
                      <p className="text-xs text-gray-300 mt-2">*Incluye 20% de descuento especial</p>
                      <Button onClick={() => setActiveTab('booking')} className="w-full mt-4 bg-[#FF671F] hover:bg-[#E55A0F]">Agendar Ahora</Button>
                    </div>
                  )}
                </div>
              </Card>
            )}

            {/* Formulario Progresivo */}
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
                  description: 'Una sala oscura y desorganizada ahora brilla con luz natural, mostrando el potencial del espacio.'
                },
                {
                  before: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663566457597/HRKdy6jm48kMWUwbAEnvcS/antes-bano-sucio-LJGHfkmnoPqRsTuVwXyZ.png',
                  after: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663566457597/HRKdy6jm48kMWUwbAEnvcS/despues-bano-impecable-AbCdEfGhIjKlMnOpQrStUv.png',
                  title: 'Baño Impecable',
                  description: 'Baño sucio y descuidado transformado en un espacio limpio, higiénico y profesional.'
                }
              ]}
            />
          </div>
        </div>
      </section>

      {/* Garantía */}
      <section id="garantia">
        <GuaranteeSection />
      </section>

      {/* FAQ */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <FAQSection />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1B365D] text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-bold mb-4">Depto Listo</h4>
              <p className="text-gray-300 text-sm">Especialistas en limpieza profunda para pre-venta y fin de arriendo.</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Contacto</h4>
              <div className="space-y-2 text-sm text-gray-300">
                <p className="flex items-center gap-2"><Phone className="w-4 h-4" /> +56 9 XXXX XXXX</p>
                <p className="flex items-center gap-2"><Mail className="w-4 h-4" /> info@deptolisto.cl</p>
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-4">Horarios</h4>
              <p className="text-sm text-gray-300">Lunes a Viernes: 8:00 AM - 4:00 PM</p>
              <p className="text-sm text-gray-300">Sábados: Previa coordinación</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Síguenos</h4>
              <div className="flex gap-4">
                <a href="#" className="text-gray-300 hover:text-white"><MessageCircle className="w-5 h-5" /></a>
                <a href="#" className="text-gray-300 hover:text-white"><Mail className="w-5 h-5" /></a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2026 Depto Listo. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
