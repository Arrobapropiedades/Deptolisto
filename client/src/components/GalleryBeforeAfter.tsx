import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface GalleryItem {
  before: string;
  after: string;
  title: string;
  description: string;
}

interface GalleryBeforeAfterProps {
  items: GalleryItem[];
}

export default function GalleryBeforeAfter({ items }: GalleryBeforeAfterProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50);

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + items.length) % items.length);
    setSliderPosition(50);
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % items.length);
    setSliderPosition(50);
  };

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSliderPosition(Number(e.target.value));
  };

  const currentItem = items[currentIndex];

  return (
    <div className="w-full">
      <div className="relative w-full overflow-hidden rounded-lg shadow-xl">
        {/* Contenedor de la imagen */}
        <div className="relative w-full bg-gray-200" style={{ paddingBottom: '56.25%' }}>
          {/* Imagen DESPUÉS (fondo) */}
          <img
            src={currentItem.after}
            alt={`${currentItem.title} - Después`}
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Imagen ANTES (superpuesta) */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ width: `${sliderPosition}%` }}
          >
            <img
              src={currentItem.before}
              alt={`${currentItem.title} - Antes`}
              className="absolute inset-0 w-full h-full object-cover"
              style={{ width: `${100 / (sliderPosition / 100)}%` }}
            />
          </div>

          {/* Slider Handle */}
          <input
            type="range"
            min="0"
            max="100"
            value={sliderPosition}
            onChange={handleSliderChange}
            className="absolute inset-0 w-full h-full opacity-0 cursor-col-resize z-30"
            style={{ cursor: 'col-resize' }}
          />

          {/* Línea visual del slider */}
          <div
            className="absolute top-0 bottom-0 w-1 bg-[#FF671F] z-20 pointer-events-none"
            style={{ left: `${sliderPosition}%` }}
          >
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-[#FF671F] rounded-full p-3 shadow-lg">
              <div className="flex gap-1">
                <ChevronLeft className="w-5 h-5 text-white" />
                <ChevronRight className="w-5 h-5 text-white" />
              </div>
            </div>
          </div>

          {/* Etiquetas ANTES y DESPUÉS */}
          <div className="absolute top-4 left-4 bg-black/50 text-white px-3 py-1 rounded text-sm font-semibold">
            ANTES
          </div>
          <div className="absolute top-4 right-4 bg-[#FF671F] text-white px-3 py-1 rounded text-sm font-semibold">
            DESPUÉS
          </div>
        </div>
      </div>

      {/* Información de la galería */}
      <div className="mt-6 text-center">
        <h3 className="text-2xl font-bold text-[#1B365D] mb-2 font-poppins">{currentItem.title}</h3>
        <p className="text-gray-600 mb-6">{currentItem.description}</p>

        {/* Controles de navegación */}
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={goToPrevious}
            className="p-2 rounded-full bg-[#1B365D] text-white hover:bg-[#FF671F] transition"
            aria-label="Anterior"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Indicadores de página */}
          <div className="flex gap-2">
            {items.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setCurrentIndex(index);
                  setSliderPosition(50);
                }}
                className={`w-2 h-2 rounded-full transition ${
                  index === currentIndex ? 'bg-[#FF671F] w-8' : 'bg-gray-300'
                }`}
                aria-label={`Ir a galería ${index + 1}`}
              />
            ))}
          </div>

          <button
            onClick={goToNext}
            className="p-2 rounded-full bg-[#1B365D] text-white hover:bg-[#FF671F] transition"
            aria-label="Siguiente"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* Contador */}
        <p className="text-sm text-gray-500 mt-4">
          {currentIndex + 1} / {items.length}
        </p>
      </div>
    </div>
  );
}
