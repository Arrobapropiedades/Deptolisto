import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { ChevronDown, CheckCircle2, MapPin, Clock, Shield, Sparkles, Phone, Mail, MessageCircle } from 'lucide-react';
import GalleryBeforeAfter from '@/components/GalleryBeforeAfter';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'quote' | 'booking'>('quote');
  const [departmentType, setDepartmentType] = useState<string>('');
  const [roomCount, setRoomCount] = useState<string>('');
  const [serviceType, setServiceType] = useState<string>('');
  const [includePhotos, setIncludePhotos] = useState(false);
  const [includeStaging, setIncludeStaging] = useState(false);
  const [quote, setQuote] = useState<number | null>(null);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    date: '',
    time: '',
    clientType: '',
    notes: ''
  });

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

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aquí se enviaría el formulario a un backend
    console.log('Formulario enviado:', formData);
    alert('¡Gracias! Nos contactaremos pronto para confirmar tu reserva.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      address: '',
      date: '',
      time: '',
      clientType: '',
      notes: ''
    });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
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

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#1B365D] to-[#2A4A7C] text-white py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 font-poppins">Tu departamento impecable y listo para su próximo capítulo</h2>
            <p className="text-lg md:text-xl mb-8 text-gray-100">Especialistas en limpieza profunda para fin de arriendo y pre-venta. Recupera tu garantía y maximiza el valor de tu propiedad sin estrés.</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-[#FF671F] hover:bg-[#E55A0F] text-white">Agendar Limpieza Hoy</Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-[#1B365D]">Ver Precios</Button>
            </div>
            <p className="text-sm text-gray-200 mt-6">✓ Confianza de +50 corredores de propiedades</p>
          </div>
        </div>
      </section>

      {/* Sección de Dolores */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl font-bold text-center text-[#1B365D] mb-4 font-poppins">¿Entregar o vender un departamento te quita el sueño?</h3>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">Resolvemos los problemas más comunes en transacciones inmobiliarias</p>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Shield,
                title: '¿Miedo a perder la fianza?',
                desc: 'Eliminamos el riesgo de retenciones por falta de aseo.'
              },
              {
                icon: Clock,
                title: '¿Poco tiempo para limpiar?',
                desc: 'Nos encargamos de todo mientras tú te enfocas en tu mudanza.'
              },
              {
                icon: Sparkles,
                title: '¿Calidad inconsistente?',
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
                desc: 'Desinfección y aseo detallado de cada rincón con productos profesionales.'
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
                          <SelectItem value="premium">Limpieza Premium</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <Checkbox checked={includePhotos} onCheckedChange={(checked) => setIncludePhotos(checked === true)} />
                      <span className="text-gray-700">+ Reporte Fotográfico Digital ($15.000)</span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer">
                      <Checkbox checked={includeStaging} onCheckedChange={(checked) => setIncludeStaging(checked === true)} />
                      <span className="text-gray-700">+ Home Staging Básico ($20.000)</span>
                    </label>
                  </div>

                  <Button
                    onClick={calculateQuote}
                    className="w-full bg-[#FF671F] hover:bg-[#E55A0F] text-white py-6 text-lg"
                  >
                    Calcular Precio
                  </Button>

                  {quote && (
                    <div className="bg-[#1B365D] text-white p-6 rounded-lg text-center">
                      <p className="text-gray-200 mb-2">Precio estimado:</p>
                      <p className="text-4xl font-bold font-poppins">${quote.toLocaleString('es-CL')}</p>
                      <p className="text-sm text-gray-300 mt-3">*Precio sin IVA. Válido por 7 días</p>
                    </div>
                  )}
                </div>
              </Card>
            )}

            {/* Formulario de Reserva */}
            {activeTab === 'booking' && (
              <Card className="p-8 border-0 shadow-lg">
                <form onSubmit={handleFormSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <Label className="text-[#1B365D] font-semibold mb-2 block">Nombre Completo *</Label>
                      <Input
                        name="name"
                        value={formData.name}
                        onChange={handleFormChange}
                        placeholder="Tu nombre"
                        required
                        className="border-gray-300"
                      />
                    </div>
                    <div>
                      <Label className="text-[#1B365D] font-semibold mb-2 block">Email *</Label>
                      <Input
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleFormChange}
                        placeholder="tu@email.com"
                        required
                        className="border-gray-300"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <Label className="text-[#1B365D] font-semibold mb-2 block">Teléfono *</Label>
                      <Input
                        name="phone"
                        value={formData.phone}
                        onChange={handleFormChange}
                        placeholder="+56 9 XXXX XXXX"
                        required
                        className="border-gray-300"
                      />
                    </div>
                    <div>
                      <Label className="text-[#1B365D] font-semibold mb-2 block">Tipo de Cliente *</Label>
                      <Select value={formData.clientType} onValueChange={(value) => setFormData({...formData, clientType: value})}>
                        <SelectTrigger className="border-gray-300">
                          <SelectValue placeholder="Selecciona..." />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="owner">Propietario</SelectItem>
                          <SelectItem value="broker">Corredor de Propiedades</SelectItem>
                          <SelectItem value="tenant">Arrendatario</SelectItem>
                          <SelectItem value="admin">Administrador</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <Label className="text-[#1B365D] font-semibold mb-2 block">Dirección del Departamento *</Label>
                    <Input
                      name="address"
                      value={formData.address}
                      onChange={handleFormChange}
                      placeholder="Calle, número, comuna"
                      required
                      className="border-gray-300"
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <Label className="text-[#1B365D] font-semibold mb-2 block">Fecha Deseada *</Label>
                      <Input
                        name="date"
                        type="date"
                        value={formData.date}
                        onChange={handleFormChange}
                        required
                        className="border-gray-300"
                      />
                    </div>
                    <div>
                      <Label className="text-[#1B365D] font-semibold mb-2 block">Hora Preferida *</Label>
                      <Input
                        name="time"
                        type="time"
                        value={formData.time}
                        onChange={handleFormChange}
                        required
                        className="border-gray-300"
                      />
                    </div>
                  </div>

                  <div>
                    <Label className="text-[#1B365D] font-semibold mb-2 block">Notas Adicionales</Label>
                    <textarea
                      name="notes"
                      value={formData.notes}
                      onChange={handleFormChange}
                      placeholder="Cuéntanos más sobre tu necesidad..."
                      className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#FF671F]"
                      rows={4}
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-[#FF671F] hover:bg-[#E55A0F] text-white py-6 text-lg"
                  >
                    Confirmar Reserva
                  </Button>
                </form>
              </Card>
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

      {/* Testimonios */}
      <section id="garantia" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl font-bold text-center text-[#1B365D] mb-12 font-poppins">Lo que dicen nuestros clientes</h3>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              {
                quote: 'Depto Listo es mi contacto de confianza. Siempre puntuales y el reporte fotográfico me ahorra horas de inspección.',
                author: 'María Fernanda G.',
                role: 'Corredora de Propiedades'
              },
              {
                quote: 'Recuperé mi garantía completa. El servicio fue impecable y muy profesional. ¡Recomendado!',
                author: 'Carlos M.',
                role: 'Arrendatario'
              }
            ].map((item, i) => (
              <Card key={i} className="p-8 border-0 shadow-md">
                <p className="text-gray-700 mb-4 italic">"{item.quote}"</p>
                <p className="font-bold text-[#1B365D]">{item.author}</p>
                <p className="text-sm text-[#FF671F]">{item.role}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1B365D] text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h4 className="font-bold mb-4 font-poppins">Depto Listo</h4>
              <p className="text-gray-300 text-sm">Limpieza profesional para el sector inmobiliario.</p>
            </div>
            <div>
              <h4 className="font-bold mb-4 font-poppins">Contacto</h4>
              <div className="space-y-2 text-sm">
                <p className="flex items-center gap-2"><Phone className="w-4 h-4" /> +56 9 XXXX XXXX</p>
                <p className="flex items-center gap-2"><Mail className="w-4 h-4" /> info@deptolisto.cl</p>
                <p className="flex items-center gap-2"><MessageCircle className="w-4 h-4" /> WhatsApp</p>
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-4 font-poppins">Síguenos</h4>
              <div className="flex gap-4">
                <a href="#" className="hover:text-[#FF671F] transition">Instagram</a>
                <a href="#" className="hover:text-[#FF671F] transition">LinkedIn</a>
                <a href="#" className="hover:text-[#FF671F] transition">Facebook</a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 text-center text-sm text-gray-300">
            <p>© 2026 Depto Listo. Todos los derechos reservados.</p>
            <p className="mt-2">Dejamos tu depto <span className="text-[#FF671F] font-bold">listo</span>, tú solo entrega las llaves.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
