import api from '../../../shared/api/axiosInstance';
import { STUDY_TYPES } from '../../catalog/services/studyTypeService';

export const getAvailability = async (doctorId, date) => {

    const slots = [];
    const startHour = 9;
    const endHour = 17;

    for (let hour = startHour; hour < endHour; hour++) {
        for (let min = 0; min < 60; min += 30) {
            const timeStr = `${hour.toString().padStart(2, '0')}:${min.toString().padStart(2, '0')}`;

            slots.push({
                time: timeStr,
                available: true
            });
        }
    }

    return slots;
};

export const bookAppointment = async (appointmentData) => {

    // Obtener el usuario desde el localStorage
    const user = JSON.parse(localStorage.getItem('user'));
    const patientId = user ? user.patientId : null;

    // Combinar fecha
    const fechaHora = `${appointmentData.date}T${appointmentData.time}`;

    // Crear el DTO para el turno
    const turnoDto = {
        PacienteId: patientId,
        EspecialistaId: appointmentData.doctorId,
        FechaHora: fechaHora,
        Motivo: "Consulta reservada desde web",
        Estado: "Pendiente"
    };

    // Realizar la petición POST al back
    const response = await api.post('/Turno', turnoDto);
    return response.data;
};



export const getAllAppointments = async () => {
    const [turnosRes, doctorsRes, patientsRes] = await Promise.all([
        api.get('/Turno'),
        api.get('/Especialista'),
        api.get('/Paciente')
    ]);

    const turnos = turnosRes.data;
    const doctors = doctorsRes.data;
    const patients = patientsRes.data;

    return turnos.map(t => {
        const doctor = doctors.find(d => d.id === t.especialistaId);
        const patient = patients.find(p => p.id === t.pacienteId);
        const studyType = doctor ? STUDY_TYPES.find(s => s.id === doctor.especialidad) : null;

        return {
            id: t.id,
            startDateTime: t.fechaHora,
            status: t.estado,
            patient: patient ? {
                id: patient.id,
                firstName: patient.nombre,
                lastName: patient.apellido,
                documentNumber: patient.dni,
                insuranceName: patient.obraSocial,
                email: patient.email,
                phone: patient.telefono
            } : null,
            doctor: doctor ? {
                id: doctor.id,
                firstName: doctor.nombre,
                lastName: doctor.apellido,
                specialty: doctor.especialidad
            } : null,
            studyType: studyType ? {
                name: studyType.name
            } : (doctor ? { name: doctor.especialidad } : null)
        };
    });
};

export const deleteAppointment = async (id) => {
    await api.delete(`/Turno/${id}`);
};

export const updateAppointment = async (id, appointmentData) => {

    const fechaHora = `${appointmentData.date}T${appointmentData.time}`;

    const turnoDto = {
        Id: id,
        PacienteId: appointmentData.patientId,
        EspecialistaId: appointmentData.doctorId,
        FechaHora: fechaHora,
        Motivo: appointmentData.motive || "Modificado desde web",
        Estado: appointmentData.status || "Pendiente"
    };

    await api.put(`/Turno/${id}`, turnoDto);
};
