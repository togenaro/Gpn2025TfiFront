import { Modal } from '../../../shared/ui/molecules/Modal';
import { deleteAppointment } from '../services/appointmentService';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

export function DeleteAppointmentModal({ isOpen, onClose, appointment, onSuccess }) {
    if (!appointment) return null;

    const handleDelete = async () => {
        try {
            await deleteAppointment(appointment.id);
            onSuccess();
            onClose();
        } catch (error) {
            console.error("Error deleting appointment:", error);
            alert("Error al eliminar el turno");
        }
    };

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title="Eliminar Turno"
            footer={
                <>
                    <button
                        onClick={onClose}
                        className="px-4 py-2 text-gray-600 font-medium hover:bg-gray-100 rounded-lg transition-colors"
                    >
                        Cancelar
                    </button>
                    <button
                        onClick={handleDelete}
                        className="px-4 py-2 bg-red-500 text-white font-bold rounded-lg hover:bg-red-600 transition-colors shadow-md"
                    >
                        Confirmar Eliminación
                    </button>
                </>
            }
        >
            <div className="text-center">
                <p className="text-gray-600 mb-4">¿Está seguro que desea eliminar el siguiente turno?</p>

                <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 text-left space-y-2">
                    <p><span className="font-bold text-gray-700">Paciente:</span> {appointment.patient.firstName} {appointment.patient.lastName}</p>
                    <p><span className="font-bold text-gray-700">Estudio:</span> {appointment.studyType.name}</p>
                    <p><span className="font-bold text-gray-700">Médico:</span> {appointment.doctor.firstName} {appointment.doctor.lastName}</p>
                    <p><span className="font-bold text-gray-700">Fecha:</span> {format(new Date(appointment.startDateTime), "EEEE d 'de' MMMM", { locale: es })}</p>
                    <p><span className="font-bold text-gray-700">Hora:</span> {format(new Date(appointment.startDateTime), "HH:mm")} hs</p>
                </div>
            </div>
        </Modal>
    );
}
