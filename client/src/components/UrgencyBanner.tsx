import { X, Clock } from 'lucide-react';
import { useState } from 'react';

export default function UrgencyBanner() {
  const [closed, setClosed] = useState(false);

  if (closed) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-40 bg-[#FF671F] text-white py-3 px-4 flex items-center justify-between shadow-lg animate-pulse-custom">
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <Clock className="w-5 h-5 flex-shrink-0" />
        <div className="text-sm md:text-base font-semibold truncate md:truncate-none">
          ⏰ <span className="font-bold">Oferta Especial:</span> 20% descuento en tu primer servicio - Válido hasta el 30 de Abril
        </div>
      </div>
      <button
        onClick={() => setClosed(true)}
        className="flex-shrink-0 p-1 hover:bg-[#E55A0F] rounded transition ml-2"
        aria-label="Cerrar banner"
      >
        <X className="w-5 h-5" />
      </button>
    </div>
  );
}
