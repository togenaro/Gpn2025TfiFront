import { useState, useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { getStudyTypes } from '../../catalog/services/studyTypeService';
import { getDoctorsByStudyType } from '../../doctors/services/doctorService';
import { getAvailability, bookAppointment } from '../services/appointmentService';
import { getPatient } from '../../patients/services/patientService';
import { Calendar } from '../../../shared/ui/molecules/Calendar';
import { Button } from '../../../shared/ui/atoms/Button';

import { PatientInfoCard } from './PatientInfoCard';
import { DoctorSelector } from './DoctorSelector';
import { AppointmentSummary } from './AppointmentSummary';
import { StudyTypeSelector } from './StudyTypeSelector';
import { TimeSlotSelector } from './TimeSlotSelector';

export function BookingForm() {
    const { register, handleSubmit, control, setValue, watch, formState: { errors } } = useForm();

    const [studyTypes, setStudyTypes] = useState([]);
    const [doctors, setDoctors] = useState([]);
    const [timeSlots, setTimeSlots] = useState([]);

    const [loading, setLoading] = useState(false);
    const [studiesLoading, setStudiesLoading] = useState(true);
    const [studiesError, setStudiesError] = useState(null);
    const [success, setSuccess] = useState(false);
    const [isStudyListOpen, setIsStudyListOpen] = useState(false);

    const selectedStudyTypeId = watch('studyTypeId');
    const selectedDoctorId = watch('doctorId');
    const selectedDate = watch('date');
    const selectedTime = watch('time');

    const patientData = watch([
        'patientFirstName',
        'patientLastName',
        'patientDocument',
        'patientInsurance',
        'patientEmail',
        'patientPhone'
    ]);

    const [
        patientFirstName,
        patientLastName,
        patientDocument,
        patientInsurance,
        patientEmail,
        patientPhone
    ] = patientData;

    const selectedStudyType = studyTypes.find(s => s.id == selectedStudyTypeId);
    const selectedDoctor = doctors.find(d => d.id == selectedDoctorId);

    useEffect(() => {
        getStudyTypes()
            .then(setStudyTypes)
            .catch(err => {
                console.error(err);
                setStudiesError(err.message || "Error al cargar estudios");
            })
            .finally(() => setStudiesLoading(false));

        const user = JSON.parse(localStorage.getItem('user'));
        const patientId = user ? user.patientId : null;

        getPatient(patientId).then(patient => {
            if (patient) {
                setValue('patientFirstName', patient.firstName);
                setValue('patientLastName', patient.lastName);
                setValue('patientInsurance', patient.insuranceName);
                setValue('patientDocument', patient.documentNumber);
                setValue('patientEmail', patient.email);
                setValue('patientPhone', patient.phone);
            }
        }).catch(err => console.error("Failed to fetch patient", err));
    }, [setValue]);

    useEffect(() => {
        if (selectedStudyTypeId) {
            getDoctorsByStudyType(selectedStudyTypeId).then(setDoctors);
            setValue('doctorId', '');
            setValue('date', '');
            setValue('time', '');
            setTimeSlots([]);
        } else {
            setDoctors([]);
        }
    }, [selectedStudyTypeId, setValue]);

    useEffect(() => {
        if (selectedDoctorId && selectedDate) {
            getAvailability(selectedDoctorId, selectedDate).then(setTimeSlots);
            setValue('time', '');
        } else {
            setTimeSlots([]);
        }
    }, [selectedDoctorId, selectedDate, setValue]);

    const onSubmit = async (data) => {
        setLoading(true);
        try {
            const formattedData = {
                ...data,
                studyTypeId: data.studyTypeId,
                doctorId: data.doctorId,
                date: data.date,
                time: data.time.length === 5 ? `${data.time}:00` : data.time // Ensure HH:mm:ss
            };

            await bookAppointment(formattedData);
            setSuccess(true);
        } catch (error) {
            console.error(error);
            alert('Error al reservar el turno: ' + (error.response?.data || error.message));
        } finally {
            setLoading(false);
        }
    };

    if (success) {
        return (
            <div className="text-center p-12">
                <h2 className="text-2xl font-bold text-matsa-success mb-4">¡Turno Reservado con Éxito!</h2>
                <p className="text-gray-600 mb-6">Te esperamos en la clínica.</p>
                <Button
                    onClick={() => window.location.reload()}
                    className="px-6 py-2 rounded-full"
                >
                    Reservar otro turno
                </Button>
            </div>
        );
    }

    const onError = (errors, e) => console.log("Form Errors:", errors);

    return (
        <form onSubmit={handleSubmit(onSubmit, onError)} className="space-y-4">

            <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr_340px] gap-4 items-stretch">

                {/* COL 1: DATOS DEL PACIENTE */}
                <PatientInfoCard
                    patient={{
                        firstName: patientFirstName,
                        lastName: patientLastName,
                        document: patientDocument,
                        insurance: patientInsurance,
                        email: patientEmail,
                        phone: patientPhone
                    }}
                />

                {/* COL 2: ESPECIALISTAS & RESUMEN */}
                <div className="contents lg:flex lg:flex-col lg:gap-4 lg:h-full">
                    <DoctorSelector
                        control={control}
                        doctors={doctors}
                        selectedStudyTypeId={selectedStudyTypeId}
                        errors={errors}
                    />

                    <AppointmentSummary
                        selectedStudyType={selectedStudyType}
                        selectedDate={selectedDate}
                        selectedTime={selectedTime}
                        selectedDoctor={selectedDoctor}
                        loading={loading}
                    />
                </div>

                {/* COL 3: TIPOS DE ESTUDIOS, CALENDARIO & HORARIOS */}
                <div className="contents lg:flex lg:flex-col lg:gap-4">
                    <StudyTypeSelector
                        control={control}
                        studyTypes={studyTypes}
                        isStudyListOpen={isStudyListOpen}
                        setIsStudyListOpen={setIsStudyListOpen}
                        studiesLoading={studiesLoading}
                        studiesError={studiesError}
                        selectedStudyType={selectedStudyType}
                        errors={errors}
                    />

                    {/* CALENDARIO (Order 4) */}
                    <div className="flex justify-center order-4">
                        <Controller
                            name="date"
                            control={control}
                            rules={{ required: true }}
                            render={({ field: { onChange, value } }) => (
                                <Calendar
                                    selectedDate={value}
                                    onDateSelect={onChange}
                                />
                            )}
                        />
                    </div>
                    {errors.date && <div className="text-center order-4"><span className="text-red-500 text-xs">Seleccione una fecha</span></div>}

                    <TimeSlotSelector
                        control={control}
                        selectedDate={selectedDate}
                        timeSlots={timeSlots}
                        errors={errors}
                    />
                </div>

            </div>

        </form>
    );
}
