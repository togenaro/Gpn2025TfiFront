import api from '../../../shared/api/axiosInstance';

export const getDoctorsByStudyType = async (studyTypeId) => {

    const response = await api.get('/Especialista');
    const allDoctors = response.data;


    return allDoctors
        .filter(d => d.especialidad === studyTypeId)
        .map(d => ({
            id: d.id,
            firstName: d.nombre,
            lastName: d.apellido,
            specialty: d.especialidad,
            photoUrl: null
        }));
};

export const getAllDoctors = async () => {
    const response = await api.get('/Especialista');
    return response.data.map(d => ({
        id: d.id,
        firstName: d.nombre,
        lastName: d.apellido,
        specialty: d.especialidad
    }));
};
