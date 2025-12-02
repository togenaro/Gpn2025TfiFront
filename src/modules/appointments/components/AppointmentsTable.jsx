import { format } from 'date-fns';
import { Button } from '../../../shared/ui/atoms/Button';

export function AppointmentsTable({ appointments, loading, onModify, onDelete }) {
    return (
        <div className="border border-gray-200 rounded-lg overflow-hidden overflow-x-auto">
            <table className="w-full text-left text-sm">
                <thead className="bg-matsa-blue text-white">
                    <tr className="text-center">
                        <th className="p-2 font-semibold">Nombre</th>
                        <th className="p-2 font-semibold">Apellido</th>
                        <th className="p-2 font-semibold">DNI</th>
                        <th className="p-2 font-semibold">Estudio</th>
                        <th className="p-2 font-semibold">Especialista</th>
                        <th className="p-2 font-semibold">Horario</th>
                        <th className="p-2 font-semibold">Fecha</th>
                        <th className="p-2 font-semibold">Obra Social</th>
                        <th className="p-2 font-semibold">Correo electrónico</th>
                        <th className="p-2 font-semibold">Número de Teléfono</th>
                        <th className="p-2 font-semibold">Acciones</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-blue-30">
                    {loading ? (
                        <tr><td colSpan="11" className="p-4 text-center text-gray-500">Cargando...</td></tr>
                    ) : appointments.length === 0 ? (
                        <tr><td colSpan="11" className="p-4 text-center text-gray-500">No se encontraron turnos</td></tr>
                    ) : (
                        appointments.map((app) => (
                            <tr key={app.id} className="hover:bg-gray-50">
                                <td className="p-3 font-bold">{app.patient?.firstName}</td>
                                <td className="p-3 font-bold">{app.patient?.lastName}</td>
                                <td className="p-3 font-bold">{app.patient?.documentNumber}</td>
                                <td className="p-3 font-bold">{app.studyType?.name}</td>
                                <td className="p-3 font-bold">Dr. {app.doctor?.firstName} {app.doctor?.lastName}</td>
                                <td className="p-3 font-bold">{format(new Date(app.startDateTime), 'HH:mm')}</td>
                                <td className="p-3 font-bold">
                                    {format(new Date(app.startDateTime), 'dd/MM/yyyy')}
                                </td>
                                <td className="p-3 font-bold">{app.patient?.insuranceName}</td>
                                <td className="p-3 font-bold">{app.patient?.email}</td>
                                <td className="p-3 font-bold">{app.patient?.phone}</td>
                                <td className="p-3 font-medium">
                                    <div className="flex gap-2 justify-center">
                                        <Button
                                            onClick={() => onModify(app)}
                                            variant="primary"
                                            className="bg-blue-50 text-matsa-blue hover:bg-blue-100 hover:text-blue-900 px-3 py-1 rounded-md text-sm font-normal shadow-none border-none focus:ring-0"
                                        >
                                            Modificar
                                        </Button>
                                        <Button
                                            onClick={() => onDelete(app)}
                                            variant="danger"
                                            className="bg-red-50 text-red-600 hover:bg-red-100 hover:text-red-900 px-3 py-1 rounded-md text-sm font-normal shadow-none border-none focus:ring-0"
                                        >
                                            Eliminar
                                        </Button>
                                    </div>
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
}
