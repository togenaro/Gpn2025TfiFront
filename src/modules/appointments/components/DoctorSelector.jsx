import { Controller } from 'react-hook-form';

export function DoctorSelector({ control, doctors, selectedStudyTypeId, errors }) {
    return (
        <div className="border border-matsa-gray-border rounded-[16px] p-4 bg-white shadow-sm h-[280px] lg:h-[40%] flex flex-col order-3">
            <div className="text-center text-sm font-bold text-gray-700 mb-3 border-b border-gray-200 pb-2 flex-shrink-0">
                Seleccione el especialista deseado
            </div>

            <div className="flex-1 overflow-y-auto flex items-center justify-center">
                <Controller
                    name="doctorId"
                    control={control}
                    rules={{ required: true }}
                    render={({ field: { onChange, value } }) => (
                        !selectedStudyTypeId ? (
                            <div className="text-center text-gray-400 text-sm">Primero seleccione un estudio</div>
                        ) : (
                            <div className="flex justify-center gap-6 flex-wrap items-center content-center w-full h-full">
                                {doctors.map((doc) => (
                                    <div
                                        key={doc.id}
                                        onClick={() => onChange(doc.id)}
                                        className="flex flex-col items-center cursor-pointer group"
                                    >
                                        <div className={`
                                            w-20 h-20 rounded-full overflow-hidden border-2 mb-2 transition-all shadow-sm
                                            ${value == doc.id ? "border-matsa-blue ring-4 ring-blue-50 scale-105" : "border-gray-200 group-hover:border-blue-300 group-hover:shadow-md"}
                                        `}>
                                            {doc.photoUrl ? (
                                                <img src={doc.photoUrl} alt="" className="w-full h-full object-cover" />
                                            ) : (
                                                <div className="w-full h-full bg-gray-100 flex items-center justify-center text-gray-400">
                                                    <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" /></svg>
                                                </div>
                                            )}
                                        </div>
                                        <div className={`
                                            px-3 py-1 rounded-full text-xs font-bold border transition-all
                                            ${value == doc.id
                                                ? "bg-matsa-blue text-white border-matsa-blue shadow-md"
                                                : "bg-white text-gray-700 border-gray-300 group-hover:border-blue-300 group-hover:text-matsa-blue"}
                                        `}>
                                            Dr. {doc.firstName} {doc.lastName}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )
                    )}
                />
            </div>
            {errors.doctorId && <span className="text-red-500 text-xs text-center mt-1">Seleccione un especialista</span>}
        </div>
    );
}
