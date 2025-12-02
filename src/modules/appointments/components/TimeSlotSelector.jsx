import { Controller } from 'react-hook-form';

export function TimeSlotSelector({ control, selectedDate, timeSlots, errors }) {
    return (
        <div className="border border-matsa-gray-border rounded-[16px] p-3 bg-white h-[160px] flex flex-col shadow-sm order-5">
            <div className="text-center text-sm font-bold text-gray-700 mb-2 border-b border-gray-200 pb-2 flex-shrink-0">
                Seleccione la hora deseada
            </div>

            <div className="flex-1 overflow-y-auto pr-1">
                <Controller
                    name="time"
                    control={control}
                    rules={{ required: true }}
                    render={({ field: { onChange, value } }) => (
                        !selectedDate ? (
                            <div className="text-center text-gray-400 text-xs py-2 h-full flex items-center justify-center">Seleccione fecha</div>
                        ) : timeSlots.length > 0 ? (
                            <div className="grid grid-cols-2 gap-2 mb-1">
                                {timeSlots.map((slot) => (
                                    <button
                                        key={slot.time}
                                        type="button"
                                        disabled={!slot.available}
                                        onClick={() => onChange(slot.time)}
                                        className={`
                                            rounded-full border py-1.5 text-xs font-medium transition-all shadow-sm
                                            ${!slot.available ? "bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed" : ""}
                                            ${slot.available ? "bg-gray-50 text-gray-600 border-gray-200 hover:border-blue-300 hover:bg-white" : ""}
                                            ${value === slot.time ? "!bg-matsa-blue !text-white !border-matsa-blue shadow-md" : ""}
                                        `}
                                    >
                                        {slot.time.substring(0, 5)}
                                    </button>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center text-xs text-gray-500 py-2 h-full flex items-center justify-center">No hay horarios disponibles.</div>
                        )
                    )}
                />
            </div>
            {errors.time && <span className="text-red-500 text-xs text-center mt-1">Seleccione un horario</span>}
        </div>
    );
}
