import { Controller } from 'react-hook-form';
import { ChevronDownIcon, ChevronUpIcon } from '@heroicons/react/24/solid';

export function StudyTypeSelector({ control, studyTypes, isStudyListOpen, setIsStudyListOpen, studiesLoading, studiesError, selectedStudyType, errors }) {
    return (
        <div className="border border-matsa-gray-border rounded-[16px] bg-white relative z-50 shadow-sm order-2">
            <Controller
                name="studyTypeId"
                control={control}
                rules={{ required: true }}
                render={({ field: { onChange, value } }) => (
                    <>
                        <button
                            type="button"
                            onClick={() => setIsStudyListOpen(!isStudyListOpen)}
                            className={`
                                w-full bg-gray-100 text-gray-700 text-sm font-bold text-center py-3 flex justify-between items-center px-4 transition-all
                                ${isStudyListOpen ? "rounded-t-[16px] border-b border-matsa-gray-border" : "rounded-[16px]"}
                            `}
                        >
                            <span className="flex-1 text-center truncate">
                                {selectedStudyType ? selectedStudyType.name : "Seleccione el tipo de estudio"}
                            </span>
                            {isStudyListOpen ? <ChevronUpIcon className="w-4 h-4 text-gray-500" /> : <ChevronDownIcon className="w-4 h-4 text-gray-500" />}
                        </button>

                        {isStudyListOpen && (
                            <div className="absolute top-full left-0 w-full bg-white border border-matsa-gray-border border-t-0 rounded-b-[16px] max-h-[250px] overflow-y-auto shadow-xl z-50">
                                {studiesLoading && <div className="p-3 text-center text-gray-500 text-xs">Cargando...</div>}
                                {studiesError && <div className="p-3 text-center text-red-500 text-xs">{studiesError}</div>}
                                {!studiesLoading && !studiesError && studyTypes.length === 0 && (
                                    <div className="p-3 text-center text-gray-500 text-xs">No hay estudios disponibles</div>
                                )}
                                {studyTypes.map((type) => (
                                    <div
                                        key={type.id}
                                        onClick={() => {
                                            onChange(type.id);
                                            setIsStudyListOpen(false);
                                        }}
                                        className={`
                                            px-4 py-2.5 text-sm border-b border-gray-100 cursor-pointer hover:bg-blue-50 transition-colors
                                            ${value == type.id ? "bg-matsa-blue text-white font-semibold hover:bg-matsa-blue" : ""}
                                        `}
                                    >
                                        {type.name}
                                    </div>
                                ))}
                            </div>
                        )}
                    </>
                )}
            />
            {errors.studyTypeId && <span className="text-red-500 text-xs text-center block p-1">Seleccione un estudio</span>}
        </div>
    );
}
