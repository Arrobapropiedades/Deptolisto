import { CheckCircle2, Shield, RotateCcw, DollarSign } from 'lucide-react';
import { Card } from '@/components/ui/card';

export default function GuaranteeSection() {
  return (
    <section className="py-16 bg-gradient-to-r from-[#1B365D] to-[#2A4A7C] text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Shield className="w-10 h-10 text-[#FF671F]" />
            <h2 className="text-3xl md:text-4xl font-bold font-poppins">Garantía 100% Satisfecho</h2>
          </div>
          <p className="text-lg text-gray-200">Si no estás completamente satisfecho, te lo arreglamos gratis o devolvemos tu dinero</p>
        </div>

        <div className="grid md:grid-cols-4 gap-6 mb-12">
          {[
            {
              icon: CheckCircle2,
              title: 'Inspección',
              desc: 'Revisamos cada rincón'
            },
            {
              icon: RotateCcw,
              title: 'No Conforme?',
              desc: 'Volvemos sin costo'
            },
            {
              icon: DollarSign,
              title: 'Dinero de Vuelta',
              desc: 'O reembolso 100%'
            },
            {
              icon: Shield,
              title: 'Protegido',
              desc: 'Garantía de 30 días'
            }
          ].map((item, i) => (
            <Card key={i} className="bg-white/10 border-white/20 p-6 text-center hover:bg-white/20 transition">
              <item.icon className="w-12 h-12 text-[#FF671F] mx-auto mb-4" />
              <h3 className="font-bold mb-2 font-poppins">{item.title}</h3>
              <p className="text-sm text-gray-200">{item.desc}</p>
            </Card>
          ))}
        </div>

        <div className="bg-white/10 border-2 border-[#FF671F] rounded-lg p-8 max-w-2xl mx-auto">
          <h3 className="text-2xl font-bold mb-4 font-poppins">Cómo Funciona Nuestra Garantía</h3>
          <ol className="space-y-4">
            <li className="flex gap-4">
              <span className="font-bold text-[#FF671F] text-lg flex-shrink-0">1.</span>
              <span>Realizamos la limpieza profesional de tu departamento</span>
            </li>
            <li className="flex gap-4">
              <span className="font-bold text-[#FF671F] text-lg flex-shrink-0">2.</span>
              <span>Te enviamos reporte fotográfico digital completo</span>
            </li>
            <li className="flex gap-4">
              <span className="font-bold text-[#FF671F] text-lg flex-shrink-0">3.</span>
              <span>Si no estás 100% satisfecho, nos contactas dentro de 48h</span>
            </li>
            <li className="flex gap-4">
              <span className="font-bold text-[#FF671F] text-lg flex-shrink-0">4.</span>
              <span>Volvemos a limpiar gratis o devolvemos tu dinero</span>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
