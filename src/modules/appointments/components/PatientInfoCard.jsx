export function PatientInfoCard({ patient }) {
    return (
        <div className="contents lg:flex lg:flex-col lg:gap-4 lg:relative lg:z-20 lg:h-full">
            <div className="border border-matsa-gray-border rounded-[16px] overflow-hidden bg-white h-full flex flex-col shadow-sm order-1 relative z-20">
                <div className="bg-gray-100 text-gray-700 text-sm font-bold text-center py-3 border-b border-matsa-gray-border">
                    Tus datos
                </div>
                <div className="flex-1 flex flex-col h-full">
                    <div className="flex-1 flex items-center justify-between border-b border-gray-100">
                        <div className="font-semibold text-gray-600 px-4">Nombres</div>
                        <div className="px-4 flex-1 text-right font-bold text-gray-800">
                            {patient?.firstName || '---'}
                        </div>
                    </div>
                    <div className="flex-1 flex items-center justify-between border-b border-gray-100">
                        <div className="font-semibold text-gray-600 px-4">Apellidos</div>
                        <div className="px-4 flex-1 text-right font-bold text-gray-800">
                            {patient?.lastName || '---'}
                        </div>
                    </div>
                    <div className="flex-1 flex items-center border-b border-gray-100">
                        <div className="font-semibold text-gray-600 px-4">DNI</div>
                        <div className="px-4 flex-1 text-right font-bold text-gray-800">
                            {patient?.document || '---'}
                        </div>
                    </div>
                    <div className="flex-1 flex items-center justify-between border-b border-gray-100">
                        <div className="font-semibold text-gray-600 px-4">Obra Social</div>
                        <div className="px-4 flex-1 text-right font-bold text-gray-800">
                            {patient?.insurance || '---'}
                        </div>
                    </div>
                    <div className="flex-1 flex items-center justify-between border-b border-gray-100">
                        <div className="font-semibold text-gray-600 px-4">Email</div>
                        <div className="px-4 flex-1 text-right font-bold text-gray-800 truncate max-w-[180px]">
                            {patient?.email || '---'}
                        </div>
                    </div>
                    <div className="flex-1 flex items-center justify-between">
                        <div className="font-semibold text-gray-600 px-4">Teléfono</div>
                        <div className="px-4 flex-1 text-right font-bold text-gray-800">
                            {patient?.phone || '---'}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
