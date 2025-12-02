import { useState, useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { Modal } from '../../../shared/ui/molecules/Modal';
import { Calendar } from '../../../shared/ui/molecules/Calendar';
import { format } from 'date-fns';
import { getAvailability, updateAppointment } from '../services/appointmentService';

export function ModifyAppointmentModal({ isOpen, onClose, appointment, onSuccess }) {
    const { control, handleSubmit, watch, setValue, reset, formState: { isValid } } = useForm({
        mode: 'onChange',
        defaultValues: {
            date: null,
            time: null
        }
    });

    const [timeSlots, setTimeSlots] = useState([]);
    const [loadingSlots, setLoadingSlots] = useState(false);

    const selectedDate = watch('date');
    const selectedTime = watch('time');

    useEffect(() => {
        if (isOpen && appointment) {
            reset({
                date: null,
                time: null
            });
            setTimeSlots([]);
        }
    }, [isOpen, appointment, reset]);

    useEffect(() => {
        if (selectedDate && appointment) {
            const fetchAvailability = async () => {
                setLoadingSlots(true);
                try {
                    const slots = await getAvailability(appointment.doctorId, selectedDate);
                    setTimeSlots(slots);
                    setValue('time', null);
                } catch (error) {
                    console.error("Error al obtener la disponibilidad", error);
                } finally {
                    setLoadingSlots(false);
                }
            };
            fetchAvailability();
        } else {
            setTimeSlots([]);
        }
    }, [selectedDate, appointment, setValue]);

    if (!appointment) return null;

    const onSubmit = async (data) => {
        try {
            const updateData = {
                doctorId: appointment.doctor.id,
                patientId: appointment.patient.id,
                date: data.date,
                time: data.time,
                status: appointment.status,
                motive: "Modificado desde web"
            };

            await updateAppointment(appointment.id, updateData);
            onSuccess();
            onClose();
        } catch (error) {
            console.error("Error updating appointment:", error);
            alert(error.response?.data || "Error al modificar el turno");
        }
    };

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title="Modificar Turno"
            maxWidth="max-w-3xl"
            footer={
                <>
                    <button
                        onClick={onClose}
                        className="px-4 py-2 text-gray-600 font-medium hover:bg-gray-100 rounded-lg transition-colors"
                    >
                        Cancelar
                    </button>
                    <button
                        onClick={handleSubmit(onSubmit)}
                        disabled={!isValid || !selectedDate || !selectedTime}
                        className="px-4 py-2 bg-matsa-blue text-white font-bold rounded-lg hover:bg-blue-700 transition-colors shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        Confirmar Modificación
                    </button>
                </>
            }
        >
            <div className="space-y-4">
                {/* Info del paciente */}
                <div className="bg-blue-50 p-3 rounded-xl border border-blue-100 text-sm">
                    <h4 className="font-bold text-matsa-blue mb-1 border-b border-blue-200 pb-1">Datos del Turno</h4>
                    <div className="grid grid-cols-2 gap-x-4 gap-y-1">
                        <p><span className="font-semibold">Paciente:</span> {appointment.patient.firstName} {appointment.patient.lastName}</p>
                        <p><span className="font-semibold">DNI:</span> {appointment.patient.documentNumber}</p>
                        <p><span className="font-semibold">Estudio:</span> {appointment.studyType.name}</p>
                        <p><span className="font-semibold">Médico:</span> {appointment.doctor.firstName} {appointment.doctor.lastName}</p>
                        <p><span className="font-semibold">Hora actual:</span> {format(new Date(appointment.startDateTime), 'HH:mm')} hs</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <h4 className="font-bold text-gray-700 mb-2 text-center text-sm">Seleccione un nuevo día</h4>
                        <div className="flex justify-center items-center h-[340px]">
                            <Controller
                                name="date"
                                control={control}
                                rules={{ required: true }}
                                render={({ field: { onChange, value } }) => (
                                    <Calendar onDateSelect={onChange} selectedDate={value} />
                                )}
                            />
                        </div>
                    </div>

                    <div>
                        <h4 className="font-bold text-gray-700 mb-2 text-center text-sm">Seleccione una nueva hora</h4>
                        <div className="border border-gray-200 rounded-xl p-3 h-[340px] overflow-y-auto">
                            {!selectedDate ? (
                                <div className="h-full flex items-center justify-center text-gray-400 text-sm">
                                    Seleccione un día primero
                                </div>
                            ) : loadingSlots ? (
                                <div className="h-full flex items-center justify-center text-gray-400 text-sm">
                                    Cargando horarios...
                                </div>
                            ) : (
                                <div className="grid grid-cols-2 gap-2">
                                    <Controller
                                        name="time"
                                        control={control}
                                        rules={{ required: true }}
                                        render={({ field: { onChange, value } }) => (
                                            <>
                                                {timeSlots.map((slot, index) => (
                                                    <button
                                                        key={index}
                                                        type="button"
                                                        disabled={!slot.available}
                                                        onClick={() => onChange(slot.time)}
                                                        className={`
                                                            py-2 px-2 rounded-lg text-sm font-medium transition-all
                                                            ${!slot.available
                                                                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                                                : value === slot.time
                                                                    ? 'bg-matsa-blue text-white shadow-md transform scale-105'
                                                                    : 'bg-white border border-gray-200 text-gray-700 hover:border-matsa-blue hover:text-matsa-blue'
                                                            }
                                                        `}
                                                    >
                                                        {slot.time}
                                                    </button>
                                                ))}
                                            </>
                                        )}
                                    />
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </Modal>
    );
}
