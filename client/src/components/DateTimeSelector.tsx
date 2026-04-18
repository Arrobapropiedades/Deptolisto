import { useState, useMemo } from 'react';
import { ChevronLeft, ChevronRight, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface DateTimeSelectorProps {
  onDateTimeSelect: (date: string, time: string) => void;
  selectedDate?: string;
  selectedTime?: string;
}

export default function DateTimeSelector({ onDateTimeSelect, selectedDate, selectedTime }: DateTimeSelectorProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDateLocal, setSelectedDateLocal] = useState(selectedDate || '');

  // Calcular fecha mínima (16 horas de antelación)
  const getMinDateTime = () => {
    const now = new Date();
    const minDateTime = new Date(now.getTime() + 16 * 60 * 60 * 1000);
    return minDateTime;
  };

  // Generar bloques de horario disponibles (8 AM - 4 PM, cada 1 hora)
  const getAvailableTimeSlots = (dateStr: string): string[] => {
    const slots: string[] = [];
    const minDateTime = getMinDateTime();
    const selectedDateObj = new Date(`${dateStr}T08:00`);

    // Si es hoy o mañana, verificar si está dentro de la ventana de 16 horas
    const isWithinWindow = selectedDateObj >= minDateTime;

    if (!isWithinWindow && dateStr === new Date().toISOString().split('T')[0]) {
      return slots; // No hay slots disponibles para hoy
    }

    for (let hour = 8; hour < 16; hour++) {
      const timeStr = `${String(hour).padStart(2, '0')}:00`;
      const slotDateTime = new Date(`${dateStr}T${timeStr}`);

      // Verificar si el slot está dentro de la ventana de 16 horas
      if (slotDateTime >= minDateTime) {
        slots.push(timeStr);
      }
    }

    return slots;
  };

  // Generar días del calendario
  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }
    return days;
  };

  const minDateTime = getMinDateTime();
  const days = getDaysInMonth(currentMonth);
  const availableTimeSlots = useMemo(() => getAvailableTimeSlots(selectedDateLocal), [selectedDateLocal]);

  const handleDateSelect = (day: number | null) => {
    if (!day) return;

    const year = currentMonth.getFullYear();
    const month = String(currentMonth.getMonth() + 1).padStart(2, '0');
    const dayStr = String(day).padStart(2, '0');
    const dateStr = `${year}-${month}-${dayStr}`;

    const selectedDateObj = new Date(`${dateStr}T08:00`);
    if (selectedDateObj < minDateTime) {
      return; // No permitir fechas antes de 16 horas
    }

    setSelectedDateLocal(dateStr);
  };

  const handleTimeSelect = (time: string) => {
    onDateTimeSelect(selectedDateLocal, time);
  };

  const handlePrevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };

  const isDateDisabled = (day: number | null) => {
    if (!day) return true;

    const year = currentMonth.getFullYear();
    const month = String(currentMonth.getMonth() + 1).padStart(2, '0');
    const dayStr = String(day).padStart(2, '0');
    const dateStr = `${year}-${month}-${dayStr}`;

    const selectedDateObj = new Date(`${dateStr}T08:00`);
    return selectedDateObj < minDateTime;
  };

  const monthNames = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
  const dayNames = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

  return (
    <div className="space-y-6">
      {/* Calendario */}
      <Card className="p-6 border-0 shadow-md">
        <div className="space-y-4">
          {/* Header del Calendario */}
          <div className="flex items-center justify-between mb-6">
            <button
              onClick={handlePrevMonth}
              className="p-2 hover:bg-gray-100 rounded-lg transition"
            >
              <ChevronLeft className="w-5 h-5 text-[#1B365D]" />
            </button>
            <h3 className="text-lg font-bold text-[#1B365D] font-poppins">
              {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
            </h3>
            <button
              onClick={handleNextMonth}
              className="p-2 hover:bg-gray-100 rounded-lg transition"
            >
              <ChevronRight className="w-5 h-5 text-[#1B365D]" />
            </button>
          </div>

          {/* Días de la semana */}
          <div className="grid grid-cols-7 gap-2 mb-2">
            {dayNames.map(day => (
              <div key={day} className="text-center text-sm font-semibold text-gray-600 py-2">
                {day}
              </div>
            ))}
          </div>

          {/* Días del mes */}
          <div className="grid grid-cols-7 gap-2">
            {days.map((day, index) => {
              const disabled = isDateDisabled(day);
              const year = currentMonth.getFullYear();
              const month = String(currentMonth.getMonth() + 1).padStart(2, '0');
              const dayStr = day ? String(day).padStart(2, '0') : '';
              const dateStr = day ? `${year}-${month}-${dayStr}` : '';
              const isSelected = dateStr === selectedDateLocal;

              return (
                <button
                  key={index}
                  onClick={() => handleDateSelect(day)}
                  disabled={disabled}
                  className={`p-3 rounded-lg font-semibold transition text-sm ${
                    !day
                      ? 'invisible'
                      : disabled
                      ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      : isSelected
                      ? 'bg-[#FF671F] text-white shadow-lg'
                      : 'bg-white border-2 border-gray-200 text-[#1B365D] hover:border-[#FF671F] hover:bg-orange-50'
                  }`}
                >
                  {day}
                </button>
              );
            })}
          </div>

          <p className="text-xs text-gray-500 text-center mt-4">
            ⏰ Requiere mínimo 16 horas de antelación. Horario: 8:00 AM - 4:00 PM
          </p>
        </div>
      </Card>

      {/* Bloques de Horario */}
      {selectedDateLocal && (
        <Card className="p-6 border-0 shadow-md">
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <Clock className="w-5 h-5 text-[#FF671F]" />
              <h3 className="text-lg font-bold text-[#1B365D] font-poppins">
                Selecciona tu hora
              </h3>
            </div>

            {availableTimeSlots.length > 0 ? (
              <div className="grid grid-cols-4 md:grid-cols-6 gap-2">
                {availableTimeSlots.map(time => (
                  <button
                    key={time}
                    onClick={() => handleTimeSelect(time)}
                    className={`p-3 rounded-lg font-semibold transition text-sm ${
                      selectedTime === time
                        ? 'bg-[#FF671F] text-white shadow-lg'
                        : 'bg-white border-2 border-gray-200 text-[#1B365D] hover:border-[#FF671F] hover:bg-orange-50'
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            ) : (
              <p className="text-center text-gray-500 py-6">
                No hay horarios disponibles para esta fecha. Por favor selecciona otra fecha.
              </p>
            )}

            {selectedTime && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-4">
                <p className="text-sm text-blue-700">
                  ✓ <strong>Reserva confirmada:</strong> {selectedDateLocal} a las {selectedTime}
                </p>
              </div>
            )}
          </div>
        </Card>
      )}
    </div>
  );
}
