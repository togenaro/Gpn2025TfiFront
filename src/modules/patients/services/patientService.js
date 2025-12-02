import api from '../../../shared/api/axiosInstance';

export const getPatient = async (id) => {
    const response = await api.get(`/Paciente/${id}`);
    const data = response.data;
    return {
        id: data.id,
        firstName: data.nombre,
        lastName: data.apellido,
        documentNumber: data.dni,
        insuranceName: data.obraSocial,
        email: data.email,
        phone: data.telefono
    };
};

export const getAllPatients = async () => {
    const response = await api.get('/Paciente');
    return response.data.map(d => ({
        id: d.id,
        firstName: d.nombre,
        lastName: d.apellido,
        documentNumber: d.dni,
        insuranceName: d.obraSocial,
        email: d.email,
        phone: d.telefono
    }));
};
