import { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';

interface WhatsAppWidgetProps {
  phoneNumber?: string;
  message?: string;
}

export default function WhatsAppWidget({ 
  phoneNumber = '56912345678',
  message = 'Hola, me gustaría conocer más sobre los servicios de limpieza de Depto Listo'
}: WhatsAppWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleWhatsAppClick = () => {
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleToggle = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      {/* Chat Bubble */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 bg-white rounded-2xl shadow-2xl p-6 w-80 z-40 animate-in slide-in-from-bottom-4 duration-300">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-[#1B365D] to-[#FF671F] rounded-full flex items-center justify-center">
                <MessageCircle className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#1B365D]">Depto Listo</h3>
                <p className="text-xs text-green-600 font-semibold">En línea</p>
              </div>
            </div>
            <button
              onClick={handleToggle}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="bg-gray-50 rounded-lg p-4 mb-4">
            <p className="text-sm text-gray-700">
              👋 ¡Hola! Somos el equipo de <strong>Depto Listo</strong>. ¿Cómo podemos ayudarte hoy?
            </p>
          </div>

          <div className="space-y-3">
            <button
              onClick={handleWhatsAppClick}
              className="w-full bg-[#25D366] hover:bg-[#20BA58] text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
            >
              <MessageCircle className="w-5 h-5" />
              Chatear por WhatsApp
            </button>
            <button
              onClick={handleToggle}
              className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-2 px-4 rounded-lg transition-colors"
            >
              Cerrar
            </button>
          </div>

          <p className="text-xs text-gray-500 text-center mt-4">
            Responderemos en menos de 1 hora
          </p>
        </div>
      )}

      {/* Floating Button */}
      <button
        onClick={handleToggle}
        className={`fixed bottom-6 right-6 w-16 h-16 rounded-full shadow-lg hover:shadow-2xl transition-all duration-300 z-40 flex items-center justify-center font-bold text-white text-lg ${
          isOpen
            ? 'bg-gray-400 hover:bg-gray-500'
            : 'bg-[#25D366] hover:bg-[#20BA58] animate-pulse-custom'
        }`}
        aria-label="Abrir chat de WhatsApp"
      >
        {isOpen ? (
          <X className="w-8 h-8" />
        ) : (
          <MessageCircle className="w-8 h-8" />
        )}
      </button>

      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-30"
          onClick={handleToggle}
        />
      )}
    </>
  );
}
