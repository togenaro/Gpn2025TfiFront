import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { Button } from '../../../shared/ui/atoms/Button';

export function AppointmentSummary({ selectedStudyType, selectedDate, selectedTime, selectedDoctor, loading }) {
    return (
        <div className="flex flex-col justify-end h-[300px] lg:h-[60%] order-6">
            <div className="bg-matsa-blue text-white text-sm font-bold text-center py-2 rounded-t-[16px]">
                Datos del turno
            </div>
            <div className="bg-matsa-blue text-white p-4 rounded-b-[16px] text-center relative overflow-hidden flex-1 flex flex-col justify-center shadow-md">
                <div className="absolute inset-0 bg-white opacity-10 pointer-events-none"></div>

                <div className="relative z-10 space-y-3">
                    <div className="text-lg font-medium truncate px-2">
                        {selectedStudyType ? selectedStudyType.name : 'Seleccione un estudio'}
                    </div>

                    <div className="bg-white text-gray-800 rounded-[14px] py-2 px-6 shadow-lg inline-block w-full max-w-[300px]">
                        <div className="text-sm py-0.5">
                            Dia: <span className="font-bold">
                                {selectedDate ? format(new Date(selectedDate + 'T00:00:00'), 'EEEE dd/MM/yyyy', { locale: es }) : '---'}
                            </span>
                        </div>
                        <div className="text-sm py-0.5">
                            Hora: <span className="font-bold">
                                {selectedTime ? selectedTime.substring(0, 5) + ' hs' : '---'}
                            </span>
                        </div>
                        <div className="text-sm py-0.5">
                            Especialista: <span className="font-bold">
                                {selectedDoctor ? `Dr. ${selectedDoctor.lastName}` : '---'}
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex justify-between mt-3 px-2 gap-3">
                <Button
                    type="button"
                    variant="danger"
                    onClick={() => window.location.reload()}
                    className="flex-1 rounded-full py-2 text-xs font-bold shadow-md uppercase tracking-wide bg-red-600 text-white hover:bg-red-700"
                >
                    Cancelar
                </Button>
                <Button
                    type="submit"
                    disabled={loading}
                    className="flex-1 rounded-full py-2 text-xs font-bold shadow-md disabled:opacity-50 uppercase tracking-wide"
                >
                    {loading ? 'Procesando...' : 'Confirmar'}
                </Button>
            </div>
        </div>
    );
}
