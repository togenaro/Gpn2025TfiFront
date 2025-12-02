import { useState, useEffect } from 'react';
import { getAllAppointments } from '../services/appointmentService';
import { ModifyAppointmentModal } from '../components/ModifyAppointmentModal';
import { DeleteAppointmentModal } from '../components/DeleteAppointmentModal';
import { AppointmentsTable } from '../components/AppointmentsTable';
import { Input } from '../../../shared/ui/atoms/Input';

export function AdminAppointmentsPage() {
    const [appointments, setAppointments] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(true);
    const [modifyingAppointment, setModifyingAppointment] = useState(null);
    const [deletingAppointment, setDeletingAppointment] = useState(null);

    const fetchAppointments = async () => {
        try {
            const data = await getAllAppointments();
            setAppointments(data);
        } catch (error) {
            console.error("Error al cargar los turnos:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAppointments();
    }, []);

    const filteredAppointments = appointments.filter(app => {
        const term = searchTerm.toLowerCase();
        return (
            app.patient?.firstName?.toLowerCase().includes(term) ||
            app.patient?.lastName?.toLowerCase().includes(term) ||
            app.patient?.documentNumber?.includes(term)
        );
    });

    return (
        <div className="p-4">
            {/* Search Bar */}
            <div className="flex gap-4 mb-6">
                <Input
                    type="text"
                    placeholder="Buscar por DNI, Nombre o Apellido"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-64 rounded-full"
                />
            </div>

            {/* Table */}
            <AppointmentsTable
                appointments={filteredAppointments}
                loading={loading}
                onModify={setModifyingAppointment}
                onDelete={setDeletingAppointment}
            />

            <ModifyAppointmentModal
                isOpen={!!modifyingAppointment}
                onClose={() => setModifyingAppointment(null)}
                appointment={modifyingAppointment}
                onSuccess={fetchAppointments}
            />

            <DeleteAppointmentModal
                isOpen={!!deletingAppointment}
                onClose={() => setDeletingAppointment(null)}
                appointment={deletingAppointment}
                onSuccess={fetchAppointments}
            />
        </div>
    );
}
