import api from '../../../shared/api/axiosInstance';

export const STUDY_TYPES = [
    { id: 'EcoDopplerColor', name: 'Eco Doppler Color' },
    { id: 'Ecografia5D', name: 'Ecografía 5D' },
    { id: 'EcografiaGeneral', name: 'Ecografía General' },
    { id: 'MamografiaDigital', name: 'Mamografía Digital' },
    { id: 'MedicinaNuclear', name: 'Medicina Nuclear' },
    { id: 'RadiologiaDigital', name: 'Radiología Digital' },
    { id: 'ResonanciaMagnetica', name: 'Resonancia Magnética' },
    { id: 'TomografiaMulticorte', name: 'Tomografía Multicorte' }
];

export const getStudyTypes = async () => {

    return STUDY_TYPES;
};
