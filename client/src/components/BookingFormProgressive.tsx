import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card } from '@/components/ui/card';
import { ChevronRight } from 'lucide-react';

export default function BookingFormProgressive() {
  const [step, setStep] = useState(1);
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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleStep1Submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.phone) {
      setStep(2);
    }
  };

  const handleStep2Submit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Formulario completado:', formData);
    alert('¡Gracias! Nos contactaremos pronto para confirmar tu reserva.');
    // Reset form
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
    setStep(1);
  };

  return (
    <Card className="p-8 border-0 shadow-lg">
      {step === 1 ? (
        <form onSubmit={handleStep1Submit} className="space-y-6">
          <div>
            <p className="text-sm text-gray-500 mb-4 font-semibold">Paso 1 de 2</p>
            <h3 className="text-2xl font-bold text-[#1B365D] mb-6 font-poppins">Cuéntanos sobre ti</h3>
          </div>

          <div>
            <Label className="text-[#1B365D] font-semibold mb-2 block">Nombre Completo *</Label>
            <Input
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Tu nombre"
              required
              className="border-gray-300 py-3"
            />
          </div>

          <div>
            <Label className="text-[#1B365D] font-semibold mb-2 block">Email *</Label>
            <Input
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="tu@email.com"
              required
              className="border-gray-300 py-3"
            />
          </div>

          <div>
            <Label className="text-[#1B365D] font-semibold mb-2 block">Teléfono *</Label>
            <Input
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+56 9 XXXX XXXX"
              required
              className="border-gray-300 py-3"
            />
          </div>

          <Button
            type="submit"
            className="w-full bg-[#FF671F] hover:bg-[#E55A0F] text-white py-6 text-lg font-bold flex items-center justify-center gap-2"
          >
            Continuar <ChevronRight className="w-5 h-5" />
          </Button>

          <p className="text-xs text-gray-500 text-center">
            ✓ Tus datos están seguros. No compartimos información.
          </p>
        </form>
      ) : (
        <form onSubmit={handleStep2Submit} className="space-y-6">
          <div>
            <p className="text-sm text-gray-500 mb-4 font-semibold">Paso 2 de 2</p>
            <h3 className="text-2xl font-bold text-[#1B365D] mb-6 font-poppins">Detalles de tu reserva</h3>
          </div>

          <div>
            <Label className="text-[#1B365D] font-semibold mb-2 block">Tipo de Cliente *</Label>
            <Select value={formData.clientType} onValueChange={(value) => handleSelectChange('clientType', value)}>
              <SelectTrigger className="border-gray-300 py-3">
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

          <div>
            <Label className="text-[#1B365D] font-semibold mb-2 block">Dirección del Departamento *</Label>
            <Input
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Calle, número, comuna"
              required
              className="border-gray-300 py-3"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label className="text-[#1B365D] font-semibold mb-2 block">Fecha Deseada *</Label>
              <Input
                name="date"
                type="date"
                value={formData.date}
                onChange={handleChange}
                required
                className="border-gray-300 py-3"
              />
            </div>
            <div>
              <Label className="text-[#1B365D] font-semibold mb-2 block">Hora Preferida *</Label>
              <Input
                name="time"
                type="time"
                value={formData.time}
                onChange={handleChange}
                required
                className="border-gray-300 py-3"
              />
            </div>
          </div>

          <div>
            <Label className="text-[#1B365D] font-semibold mb-2 block">Notas Adicionales</Label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              placeholder="Cuéntanos más sobre tu necesidad..."
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#FF671F]"
              rows={3}
            />
          </div>

          <div className="flex gap-4">
            <Button
              type="button"
              onClick={() => setStep(1)}
              variant="outline"
              className="flex-1 py-6 text-lg"
            >
              Atrás
            </Button>
            <Button
              type="submit"
              className="flex-1 bg-[#FF671F] hover:bg-[#E55A0F] text-white py-6 text-lg font-bold"
            >
              Confirmar Reserva
            </Button>
          </div>
        </form>
      )}
    </Card>
  );
}
